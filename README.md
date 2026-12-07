# GASP: website prototype

High-fidelity homepage concept for the **Greek Association of Sustainability Professionals** (temporary name). It's a visual prototype to settle the creative direction before the site is built in WordPress.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # static build in dist/ (relative paths, opens from any folder)
```

## Stack

React 18, Vite, Tailwind CSS v4 and Lucide icons. Fonts are Manrope (display) and Inter (text) from Google Fonts.

## Structure

- `src/index.css`: design tokens (palette and type) in Tailwind's `@theme`
- `src/data/content.js`: all copy and placeholder content, ready to map onto WordPress custom post types and ACF fields
- `src/i18n.jsx`: EL/EN interface strings and headings
- `src/components/`: one file per homepage section, plus shared UI in `ui.jsx`

## Notes

- Membership categories, events, articles, partners and contact details are placeholders and are labelled as such in the UI.
- The forms (membership interest, newsletter) are front-end only. Nothing is submitted.
- Photography is from Unsplash (Unsplash License), stored in `public/images/`.

## GitHub Pages

`npm run build:pages` writes the static site to `docs/`. Pages serves it from this branch's `/docs` folder at https://iris2403.github.io/hasp/.
