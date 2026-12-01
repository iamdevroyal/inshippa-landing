# Inshippa Landing Page

Official public marketing website for **Inshippa** (*Your Gateway to Global Trade*).

## Stack

- **Vue 3** (`<script setup lang="ts">`)
- **Vue Router** (`vue-router` — 18 dedicated marketing, product, resource, and legal routes)
- **TypeScript**
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons** (`lucide-vue-next`)

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Architecture

- `src/styles/` — Design system tokens (`tokens.css`), typography roles (`typography.css`), global styles (`global.css`), and shared component primitives (`components.css`).
- `src/data/` — Structured product content and section definitions grounded in Inshippa product documentation.
- `src/components/` — Modular navigation, hero, cards, product section components, modals, accessibility controls, and footer.
- `public/` — Approved Inshippa SVG logos, globe icon favicon, and hero globe video assets (`.mp4`, `.webm`, and poster images).
