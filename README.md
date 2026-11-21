# Sahil Teltumde — Portfolio

A personal portfolio built with React, TypeScript, Vite, and Material UI, showcasing my background, technical skills, projects, and contact information.

## Live Demo

https://sahil-1727.github.io/portfolio/

## Tech Stack

- React
- Vite
- Material UI
- TypeScript
- GitHub Pages
- GitHub Actions

## Development

Install dependencies with `npm ci`, then run `npm run dev`.

- `npm run lint` — checks JavaScript and TypeScript code
- `npm run typecheck` — checks types without emitting JavaScript
- `npm run build` — runs type checking and creates the production build
- `npm run preview` — serves the production build locally

## Contact Form Setup

This portfolio uses [Web3Forms](https://web3forms.com/) for the contact form. The browser submits JSON and shows success only after the API confirms it.

If you fork this site, get your own access key from Web3Forms and update the `access_key` input in `src/components/ContactCard.tsx`.

## Deployment

The project deploys automatically to GitHub Pages via GitHub Actions on every push to `main`. The build creates a page and metadata for each portfolio section, plus `sitemap.xml`, so section URLs work when opened directly.

The canonical URL origin defaults to `https://sahil-1727.github.io`. Set `SITE_ORIGIN` during the build if the site moves to a custom domain.

Keep the `base` in `vite.config.ts` aligned with the GitHub Pages path. The generated section URLs and asset paths use that value.
