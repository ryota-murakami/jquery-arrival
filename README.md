# Query Arrival (`jquery-arrival`)

A bilingual (**English default `/` + Japanese `/ja/`**) technical guide to the jQuery ecosystem and practical Web UI engineering — built with **Astro 7 + Vite 8 (Vite+) + Bun + Pagefind**.

## Highlights

- **Sora-inspired dark landing page** (`/`, `/ja/`) with reduced-motion-aware interactive canvas, instant search, three discovery paths (What to build / UI Part / Library Name), 6 recipes, and 26-category ecosystem map.
- **Nextra-inspired documentation layout** (sticky left sidebar, centered reading column, right TOC, mobile drawer, light/dark/system theme toggle, Pagefind full-text index across EN + JA).
- **79 verified library records across 26 categories** (`src/data/libraries-core.ts` & `src/data/libraries-catalog.ts`) with strict license classification (unverified licenses never appear under permissive OSS), verified jQuery relation (`required` / `optional` / `independent`), and lineage clarity (e.g. Bulma CSS-only, Bootstrap 4 vs 5, Dogfalo Materialize 1.0 vs `@materializecss/materialize`).
- **25 real interactive demos** (19 standalone + 6 practical recipes) executed inside isolated same-origin iframes (`/demo-frame/[id]`) using pinned local vendor assets (`public/vendor/`). Displayed code tabs (HTML / CSS / JS) and executed demo code come from a single source (`src/demos/`).
- **Flagship Recipes**:
  - **Recipe A — X-style Advanced Search** (`/recipes/advanced-search/`): 55 deterministic mock posts (`ja`/`en`/`ko`), dark modal basic form + shared Search AST + `jQuery QueryBuilder` nested AND/OR + `Select2` + `Date Range Picker` + `DataTables` + URL/localStorage restore.
  - **Recipe B — Google Sheets-style Sales Plan Spreadsheet** (`/recipes/spreadsheet-app/`): `Jspreadsheet CE` (MIT, no license key) + `Chart.js` live chart + `PapaParse` safe CSV round-trip (formula-injection neutralization) + Undo/Redo + `localStorage` JSON persistence.
  - **4 Additional Recipes**: Order Admin (`/recipes/order-admin/`), Booking Calendar (`/recipes/booking-calendar/`), EC Product Detail (`/recipes/ec-product/`), Cookie Consent (`/recipes/cookie-consent/`).

## Stack & Commands

- **Runtime / Package Manager**: Bun (`bun install`, `bun run ...`)
- **Framework**: Astro 7 (`astro.config.mjs`, `defaultLocale: "en"`, `locales: ["en", "ja"]`)
- **Tooling**: Vite+ (`vp check`, `vp test run`) + Pagefind + Playwright

```bash
# Install dependencies & sync pinned local vendor assets
bun install
bun run sync:vendor

# Development server (background mode supported)
bun run dev

# Static build + Pagefind search index
bun run build

# Lint & typecheck (Vite+)
bun run check

# Unit tests (Vitest via Vite+)
bun run test

# End-to-end tests (Playwright against static preview)
bun run test:e2e
```

## Extending Content

1. **Add a library**: Append a typed `LibraryEntry` to `src/data/libraries-core.ts` (for 10-section deep dives) or `src/data/libraries-catalog.ts`. It automatically populates `/libraries/`, `/ja/libraries/`, detail pages, search, and category filters.
2. **Add a live demo**: Add a `DemoBundle` in `src/demos/` and register it in `src/demos/registry.ts`. If it needs new vendor files, pin the npm package in `package.json` and add its file copy entry to `scripts/sync-vendor.mjs`.
3. **Add a recipe**: Add a `RecipeSummary` in `src/data/recipes.ts` and point `demoId` to your new `DemoBundle`.

## Scope & Security Boundaries

- **Iframe isolation**: Same-origin iframes (`/demo-frame/[id]`) isolate CSS/JS dependencies (Bootstrap, Bulma, Materialize, jQuery UI) from the docs shell; they are **not** a security sandbox for untrusted arbitrary code.
- **No `eval` / `new Function`**: Spreadsheet formulas use Jspreadsheet CE's built-in formula engine, and CSV import neutralizes leading `=`, `+`, `-`, `@` characters.
- **Local-only demos**: Advanced Search (55 local posts), Spreadsheet (local JSON/CSV), Booking Calendar (local conflict check), and Cookie Consent (dummy event log) run entirely in the browser without external API/analytics transmission.
