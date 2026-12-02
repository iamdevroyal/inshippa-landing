# Inshippa Frontend SEO Standard

Reusable technical SEO, static prerendering, metadata, structured data, and Cloudflare edge deployment standard for all public-facing Inshippa Vue.js web properties.

This standard ensures future Inshippa frontends can adopt consistent search and AI discoverability practices without depending on the marketing site's UI components.

---

## 1. Recommended Vue Rendering Approach

- **Default for public marketing, documentation, and informational properties:** Build-time **Static Site Generation (SSG)** using Vite client + SSR compilation (`vite build` + `vite build --ssr src/entry-server.ts`) and `vue/server-renderer` (`renderToString`), followed by hydration with `createSSRApp` (`app.mount('#app', true)`).
- **Mandatory requirement:** Crawlers requesting any public URL directly must receive full semantic HTML (`<main>`, `<h1>`, body copy, links), `<title>`, meta description, canonical `<link>`, Open Graph/Twitter tags, and JSON-LD structured data in the initial HTTP response **before JavaScript runs**.
- **Client-side navigation parity:** Use Vue Router with `createMemoryHistory()` on the server and `createWebHistory()` in the browser, updating `document.title` and managed `<head>` tags on `router.afterEach` without removing or duplicating tags on initial hydration.
- **SSR safety rule:** Guard browser globals (`window`, `document`, `matchMedia`, `IntersectionObserver`, `localStorage`) inside `onMounted` or `typeof window !== 'undefined'` checks.

---

## 2. Centralised Metadata Architecture

Keep SEO logic in a framework-level `src/seo/` module independent of visual UI components:

- `src/seo/types.ts` — Strongly typed `RouteSeoMeta`, `ResolvedSeoData`, `BreadcrumbItem`, and `FaqSchemaItem`.
- `src/seo/config.ts` — Single source of truth for `SEO_SITE_CONFIG` (`siteName`, `origin`, `defaultLocale`, `htmlLang`, `defaultTitle`, `defaultDescription`, `defaultOgImage`, `twitterCard`).
- `src/seo/head.ts` — Deterministic helpers:
  - `normalizeCanonicalPath(path)`
  - `buildCanonicalUrl(path)`
  - `resolveRouteSeo(path, meta)`
  - `renderSeoHeadHtml(seo)` (server HTML string injection between `<!--app-head-start-->` and `<!--app-head-end-->`)
  - `applySeoToDom(seo)` (idempotent browser DOM sync marked with `data-seo-managed="true"`)

---

## 3. Route-Level SEO Configuration

- Define all public routes in `src/router/routes.ts` as an explicit exported array (`publicRoutes`), separate from catch-all 404 routes.
- Attach `meta.seo` (`RouteSeoMeta`) to every route containing:
  - `title` (unique, clear, non-duplicated value proposition)
  - `description` (accurate plain-language summary aligned to visible page content)
  - `schemaType` (`WebPage`, `AboutPage`, `ContactPage`, `CollectionPage`, or `FAQPage`)
  - `breadcrumbs` (hierarchical `BreadcrumbItem[]` reflecting site IA)
  - `faqs` (only when matching visible page FAQ Q&A copy)
  - `priority`, `changefreq`, and explicit `noindex` / `omitFromSitemap` flags for non-indexable pages (`404.html`, transactional/gated states).

---

## 4. Structured Data Conventions

Emit Schema.org JSON-LD scripts server-side and keep them synchronised on route changes:

- **Global identity (home / root entry):** `Organization` + `WebSite` referencing canonical `SEO_SITE_CONFIG.origin` and official social profiles (`sameAs`).
- **Every indexable page:** Page entity (`WebPage`, `AboutPage`, `ContactPage`, or `CollectionPage`) + `BreadcrumbList` when `breadcrumbs` are configured.
- **FAQ sections:** `FAQPage` emitted only when question-and-answer content is visibly rendered on that route.
- **Accuracy constraint:** Never embed unverified claims, aggregate ratings, fake reviews, unconfirmed partner endorsements, or off-page statistics into JSON-LD.

---

## 5. Canonical URL Policy

- Enforce a single canonical apex or chosen production hostname in `SEO_SITE_CONFIG.origin` (for Inshippa landing: `https://inshippa.com`).
- Strip trailing slashes on all non-root routes (`/platform/deal-arena`, never `/platform/deal-arena/`), while keeping `/` on root (`https://inshippa.com/`).
- Strip tracking/query noise (`utm_*`, `?ref=`, etc.) when computing canonical `<link rel="canonical">` and `og:url`.
- Align `wrangler.jsonc` (`html_handling: "drop-trailing-slash"`), `sitemap.xml` `<loc>` entries, and internal `<RouterLink>` targets to the exact same canonical format.
- Enforce `www` -> apex and `http://` -> `https://` in **one HTTP 301 redirect hop** at the Cloudflare edge (`worker/index.ts`).

---

## 6. Robots and Sitemap Conventions

- Generate `dist/sitemap.xml` dynamically during prerender from `publicRoutes`, excluding any route with `noindex: true` or `omitFromSitemap: true`.
- Generate `dist/robots.txt` allowing `/` and pointing to `${SEO_SITE_CONFIG.origin}/sitemap.xml`.
- Maintain a concise, factual `dist/llms.txt` summarising core capabilities and primary public URLs using approved copy only.
- Serve a dedicated branded `dist/404.html` containing `<meta name="robots" content="noindex, nofollow" />`.

---

## 7. Cloudflare Workers / Pages Configuration

For new static/SSG Vue apps hosted on Cloudflare, prefer **Cloudflare Workers with Static Assets** (`wrangler.jsonc`):

```jsonc
{
  "name": "<app-name>",
  "main": "./worker/index.ts",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "html_handling": "drop-trailing-slash",
    "not_found_handling": "404-page",
    "run_worker_first": ["/*", "!/assets/*", "!/videos/*", "!/images/*", "!/favicon/*"]
  }
}
```

- Set `not_found_handling: "404-page"` — **never** `"single-page-application"` for SEO-critical public websites, so unknown URLs return genuine HTTP **404** status instead of soft-200 home HTML.
- Exclude immutable static assets from `run_worker_first` to avoid unnecessary Worker invocations on JS/CSS/media.
- Maintain explicit legacy path mappings in `public/_redirects` as `301` permanent redirects.

---

## 8. Preview Deployment Indexing Policy

- Every non-production hostname (`*.workers.dev`, `*.pages.dev`, staging/preview subdomains) **must** stay unindexed:
  - Return `X-Robots-Tag: noindex, nofollow` on every preview response in `worker/index.ts`.
  - Dynamically override `/robots.txt` on non-production hostnames to serve:
    ```text
    User-agent: *
    Disallow: /
    ```
  - Strip or omit `X-Robots-Tag` on valid production 200 responses so production pages never accidentally inherit preview `noindex`.

---

## 9. HTTP Header Standards

Apply baseline security headers across HTML and static assets (`public/_headers` + `worker/index.ts`):

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Never weaken Cloudflare WAF, Bot Management, or authentication controls on private/API routes; use Cloudflare's verified crawler mechanisms rather than raw `User-Agent` allowlisting.

---

## 10. Cache-Control Standards

| Resource Type | Policy |
| :--- | :--- |
| Hashed Vite bundles (`/assets/*`) | `public, max-age=31536000, immutable` |
| Static brand images & video posters (`/images/*`, `/favicon/*`, `/videos/*`) | `public, max-age=86400, stale-while-revalidate=604800` |
| Prerendered HTML documents (`*.html`) | `public, max-age=0, must-revalidate` |
| Discovery files (`/robots.txt`, `/sitemap.xml`, `/llms.txt`) | `public, max-age=3600, must-revalidate` |
| Preview `/robots.txt` override | `no-store` |

---

## 11. Performance Requirements

- Keep CSS lightweight and self-host or preload primary fonts cleanly without render-blocking chains.
- Provide explicit poster images (`poster`) and non-blocking preload hints where appropriate for hero media; avoid oversized unoptimised raster images where SVG or compressed media suffices.
- Prevent layout shifts (CLS) with reserved dimensions (`width`/`height` or aspect-ratio wrappers) and keep initial hydration non-destructive so no flash of unstyled or duplicate content occurs.

---

## 12. Automated SEO Validation

Every frontend repository must expose `npm run verify:seo` (`scripts/verify-seo.mjs`) and run `npm run build:verify` in CI (`.github/workflows/seo-ci.yml`), failing the build when any check fails:

1. Missing prerendered HTML for any route in `publicRoutes`.
2. Unreplaced template placeholders (`<!--app-html-->`, `<!--app-head-start-->`).
3. Missing or duplicate `<title>`, `meta[name="description"]`, or `<link rel="canonical">`.
4. Non-canonical trailing slashes, mismatched canonical hostnames, or duplicate canonicals across routes.
5. Accidental `noindex` on indexable routes, or missing `noindex, nofollow` on `404.html`.
6. Missing or invalid JSON-LD structured data, Open Graph, or Twitter metadata.
7. Empty `<main>` or missing/duplicate `<h1>` before JavaScript execution.
8. Missing or inconsistent `sitemap.xml`, `robots.txt`, `llms.txt`, `_headers`, `_redirects`, favicon, or OG image.
9. Missing `wrangler.jsonc` / `worker/index.ts` preview `noindex` protections.

---

## 13. Accessibility & Semantic HTML Requirements

- Exactly one `<h1>` per page view, ordered `<h2–h3>` hierarchy without skipped heading levels.
- One `<header>`, one `<main>` landmark wrapping primary content, `<nav>` for navigation menus, and `<footer>` for footer content.
- Descriptive link text (`<RouterLink>` / `<a href>` with clear labels), explicit accessible labels for icon controls, visible keyboard focus states, `lang="en"` on `<html>`, and meaningful `alt` attributes (or `aria-hidden="true"` on purely decorative SVGs).

---

## Adopting in a New Inshippa Frontend

To bootstrap another Vite + Vue 3 + Cloudflare frontend without copying marketing-site UI:

1. Copy only the framework-agnostic SEO layer:
   - `src/seo/` (`types.ts`, `config.ts`, `head.ts`)
   - `src/entry-server.ts`
   - `scripts/prerender.mjs` & `scripts/verify-seo.mjs`
   - `wrangler.jsonc`, `worker/index.ts`, `public/_headers`, `public/_redirects`
   - `.github/workflows/seo-ci.yml`
2. Configure `SEO_SITE_CONFIG` in `src/seo/config.ts` and `DEFAULT_PRODUCTION_HOST` in `worker/index.ts`.
3. Declare application routes in `src/router/routes.ts` (`publicRoutes` + catch-all 404 route) and attach `meta.seo` to each route.
4. Keep `createSSRApp` + `router.isReady().then(() => app.mount('#app', true))` in `src/main.ts` and run `npm run build:verify`.
