# Inshippa Landing Page Design System

Grounded in the live Neema reference extraction (`reference-extraction/`) and Inshippa's approved brand assets (`context/`).

## 1. Visual Architecture

- **Outer Frame:** `#ffffff` white background with `8px` (`0.5rem`) mobile horizontal gutters and `20px` (`1.25rem`) desktop gutters.
- **Section Rhythm:** Large `24px` (`--radius-3xl`) rounded dark-teal showcase sections (`#032329` / `#0a3f48`) alternating with clean white sections (`How Inshippa Works`, `Personal & Business`, `Trust & Transparency`), closing with a bold CTA block and a full-bleed `#032329` footer.
- **Sticky Navigation:** Top header (`position: absolute` inside the hero frame) paired with a sticky rounded `#0a3f48` navigation bar that pins cleanly when scrolling past the hero.

## 2. Colour Tokens

| Token | Value | Role |
|---|---|---|
| `--bg-primary` | `#032329` | Deep teal hero edge, footer, dark surfaces |
| `--bg-secondary` | `#0a3f48` | Dark teal header pill, radial hero core, headings on light |
| `--surface-elevated` | `#1f5862` | Mid teal panel / active UI controls |
| `--accent-primary` | `#81f271` | Primary CTA pills, capability highlights, accessibility button |
| `--surface-light` | `#e5fcd3` | Pale mint trust cards & stepped bento card |
| `--text-secondary` | `#b1debe` | Hero subtitle & capability card highlights |
| `--border-glass` | `rgba(135, 174, 181, 0.72)` | Frosted hero card borders |

## 3. Typography Substitutions & Hierarchy

- **Display (`monigue` substitution):** `Anton` (`400`, uppercase, `0.92` line-height; `48px` mobile / `76px` tablet / `90px` desktop).
- **UI & Body (`ploni` substitution):** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`).
- **Brand Wordmark & Accents:** `Comfortaa` (used in the outlined SVG wordmark and optional brand pills).

## 4. Breakpoints

- `48rem` (`768px`): Primary mobile-to-multi-column transition (aligned with Neema).
- `64rem` (`1024px`) & `80rem` (`1280px`): Desktop navigation, header padding, and display scale refinement so `768px` tablet viewports avoid CTA line-wrapping.
