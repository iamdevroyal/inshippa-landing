# Inshippa Landing Page

Official public marketing website for **Inshippa** (*Your Gateway to Global Trade*).

## Stack

- **Vue 3** (`<script setup lang="ts">`) with build-time SSG prerendering & `createSSRApp` hydration
- **Vue Router** (`vue-router` — dedicated marketing, product, onboarding, auth, resource, and legal routes + `404.html`)
- **Cloudflare Workers with Static Assets** (`wrangler.jsonc`, `worker/index.ts`, `_headers`, `_redirects`)
- **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons** (`lucide-vue-next`)

## Development

```bash
npm install
npm run dev
```

## Production Build & SEO Verification

```bash
npm run build:verify
npm run preview
```

This builds the client bundle and SSR entry, prerenders all public routes plus `dist/404.html`, generates `dist/sitemap.xml`, `dist/robots.txt`, and `dist/llms.txt`, and runs automated non-JS HTML & metadata checks via `scripts/verify-seo.mjs`. See [docs/INSHIPPA_FRONTEND_SEO_STANDARD.md](./docs/INSHIPPA_FRONTEND_SEO_STANDARD.md) for the reusable Inshippa Vue + Cloudflare SEO standard.

## Architecture

- `src/seo/` — Centralised SEO config, route head renderer, DOM tag sync, and JSON-LD builders (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`).
- `worker/` & `wrangler.jsonc` — Cloudflare Workers Static Assets edge config for `www` -> apex (`inshippa.com`) 301 canonicalisation, `*.workers.dev` preview `X-Robots-Tag: noindex, nofollow`, security headers, and `404-page` handling.
- `scripts/` — SSG prerendering (`prerender.mjs`) and automated SEO audit (`verify-seo.mjs`).
- `src/styles/` — Design system tokens (`tokens.css`), typography roles (`typography.css`), global styles (`global.css`), and shared component primitives (`components.css`).
- `src/data/` — Structured product content and section definitions grounded in Inshippa product documentation.
- `src/components/` — Modular navigation, hero, cards, product section components, modals, accessibility controls, and footer.
- `public/` — Approved Inshippa SVG logos, globe icon favicon, and hero globe video assets (`.mp4`, `.webm`, and poster images).
