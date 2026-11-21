import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import ts from "typescript";

const projectRoot = resolve(import.meta.dirname, "..");
const distRoot = resolve(projectRoot, "dist");
const siteOrigin = process.env.SITE_ORIGIN ?? "https://sahil-1727.github.io";
const panels = ["home", "about", "skills", "projects", "certifications", "contact"];

async function loadDataModule(path) {
  const source = await readFile(resolve(projectRoot, path), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const [{ default: profile }, { pageMetadata }] = await Promise.all([
  loadDataModule("src/content/profile.ts"),
  loadDataModule("src/content/seo.ts"),
]);

const builtHtml = await readFile(resolve(distRoot, "index.html"), "utf8");
const assetUrl = builtHtml.match(/<script[^>]+src="([^"]*\/assets\/[^"]+)"/)?.[1];
if (!assetUrl) throw new Error("Could not determine the built asset path.");
const basePath = assetUrl.slice(0, assetUrl.indexOf("assets/"));
const baseUrl = new URL(basePath, siteOrigin);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function panelUrl(panel) {
  return new URL(panel === "home" ? "" : `${panel}/`, baseUrl).href;
}

function fallbackContent(panel) {
  const nav = `<nav aria-label="Portfolio sections">${panels.map((item) =>
    `<a href="${escapeHtml(panelUrl(item))}">${escapeHtml(item === "home" ? "Home" : item[0].toUpperCase() + item.slice(1))}</a>`
  ).join(" · ")}</nav>`;
  let content = "";

  switch (panel) {
    case "home":
      content = `<h1>${escapeHtml(profile.hero.greeting)}</h1><p>${escapeHtml(profile.hero.summary)}</p>`;
      break;
    case "about":
      content = `<h1>About ${escapeHtml(profile.name)}</h1><p>${escapeHtml(profile.about.role)} · ${escapeHtml(profile.about.location)}</p>` +
        `<h2>Experience</h2>${profile.about.experience.map((item) => `<article><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.period)}</p><ul>${item.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}</ul></article>`).join("")}` +
        `<h2>Education</h2>${profile.about.education.map((item) => `<article><h3>${escapeHtml(item.degree)}</h3><p>${escapeHtml(item.institution)} · ${escapeHtml(item.period)}</p></article>`).join("")}`;
      break;
    case "skills":
      content = `<h1>Technical Skills</h1>${profile.skillGroups.map((group) => `<section><h2>${escapeHtml(group.title)}</h2><p>${group.skills.map(escapeHtml).join(", ")}</p></section>`).join("")}`;
      break;
    case "projects":
      content = `<h1>Projects</h1>${profile.projects.map((project) => `<article><h2>${escapeHtml(project.title)}</h2><p>${escapeHtml(project.description)}</p><p>${project.tech.map(escapeHtml).join(", ")}</p><a href="${escapeHtml(project.link)}">View on GitHub</a></article>`).join("")}`;
      break;
    case "certifications":
      content = `<h1>Certifications</h1><ul>${profile.about.certifications.map((certificate) => `<li>${escapeHtml(certificate.title)} — ${escapeHtml(certificate.issuer)} (${escapeHtml(certificate.issued)})</li>`).join("")}</ul>`;
      break;
    case "contact":
      content = `<h1>Contact ${escapeHtml(profile.name)}</h1><p>${escapeHtml(profile.contact.introduction)}</p><p><a href="mailto:${escapeHtml(profile.contact.email)}">${escapeHtml(profile.contact.email)}</a></p>`;
      break;
  }

  return `<noscript><main>${nav}${content}</main></noscript>`;
}

for (const panel of panels) {
  const { title, description } = pageMetadata[panel];
  const url = panelUrl(panel);
  const metadata = [
    `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
  ].join("\n    ");
  const html = builtHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace("</head>", `    ${metadata}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    ${fallbackContent(panel)}`);
  const outputPath = resolve(distRoot, panel === "home" ? "index.html" : `${panel}/index.html`);
  await mkdir(resolve(outputPath, ".."), { recursive: true });
  await writeFile(outputPath, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${panels.map((panel) => `  <url><loc>${escapeHtml(panelUrl(panel))}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(resolve(distRoot, "sitemap.xml"), sitemap);
