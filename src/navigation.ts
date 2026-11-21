import type { PanelId } from "./types/navigation";

const panels: readonly PanelId[] = [
  "home",
  "about",
  "skills",
  "projects",
  "certifications",
  "contact",
];

export function panelPath(panel: PanelId) {
  return `${import.meta.env.BASE_URL}${panel === "home" ? "" : `${panel}/`}`;
}

export function panelFromPath(pathname: string): PanelId {
  const basePath = import.meta.env.BASE_URL;
  if (!pathname.startsWith(basePath)) return "home";

  const segment = pathname.slice(basePath.length).replace(/^\/+|\/+$/g, "");
  return panels.find((panel) => panel !== "home" && panel === segment) ?? "home";
}
