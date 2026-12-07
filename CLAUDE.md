# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the documentation site for Arlo Agro, a farm management platform. Built with Astro Starlight and deployed to Netlify.

## Commands

```bash
yarn dev        # Start dev server at localhost:4321
yarn build      # Build production site to ./dist/
yarn preview    # Preview production build locally
```

## Architecture

- **Framework**: Astro 5.x with Starlight documentation theme
- **Theme**: starlight-theme-rapide
- **Deployment**: Netlify adapter configured
- **Localization**: Bilingual (Spanish default, English available)

## Content Structure

Documentation lives in `src/content/docs/` organized by locale:
- `src/content/docs/` - Spanish content (root locale, default)
- `src/content/docs/en/` - English content

Each locale mirrors the same structure with matching slugs. The sidebar is configured in `astro.config.mjs`: Getting Started, Guides (cross-module walkthroughs), one section per module (Sanitation, Field Tasks, Supplies, Applications, Machinery, Harvest, Bagging, Statements, Costs, Custom Forms, Alerts, AI Assistant) and Tools (bulk uploads, exports).

The Arlo app (`artemis` repo) links to doc slugs from `app/helpers/docs_url_helper.rb` and vendors these pages for the Assistant's docs search (`bin/rails product_docs:sync`). When you remove or rename a page, add a redirect in `astro.config.mjs` `redirects` and update that mapping.

## Key Files

- `astro.config.mjs` - Starlight configuration, sidebar structure, locales
- `src/content/config.ts` - Content collection schema using Starlight's docsLoader
- `src/assets/` - Logo files (logo.svg, logo-dark.svg)

## Writing Documentation

- Use `.md` for simple pages, `.mdx` when importing Starlight components
- Frontmatter requires `title` and `description`
- Starlight components available: `Card`, `CardGrid`, `LinkCard` (import from `@astrojs/starlight/components`)
- Images go in `src/assets/`, reference with relative paths. Only add a screenshot of the current UI.
- Every new page, and every new section that walks through a screen, ships with a screenshot of that screen in the same commit: the Spanish UI for the Spanish page and the English UI for the English page. Don't leave screenshots for later; on 2026-12-01 eight Applications pages were pushed without any and the user asked for them with "Always remember to add screenshots to the docs".
- Take screenshots only from fictional data (the Demo Farm «Finca El Mirador», or a throwaway farm with invented names), never from customer farms: the local `artemis_development` database is a copy of production. Capture at 1440 px wide with `agent-browser`, convert to WebP (`cwebp -q 80`) and save as `src/assets/images/<section>/<name>-{es,en}.webp`, the same size and naming as the existing images.
- Static assets (favicon) go in `public/`
- Videos: a video series (the Sanitation course) lives on one page with its lessons in order, each a `##` heading, one sentence, the embed and a «Por escrito:» / "In writing:" link to its task page. Don't embed series episodes on the task pages, don't start a video mid-way to match a section, and never put a video right under a screenshot; point to the course page with one link instead. A module's single walkthrough video goes first on that module's introduction page. Embed with `<iframe class="video">` from `youtube-nocookie.com` (styled in `src/styles/custom.css`), keeping the page `.md`; on English pages add `hl=en&cc_lang_pref=en&cc_load_policy=1` and say the video is in Spanish with English subtitles. On 2026-12-07 fifteen pages each with an embed, several starting mid-video, were rejected: "zero narrative arc, the links are all over the place", and a screenshot with a video below it "looks stupid".

## Writing style

Pages follow Linear/PostHog/Notion help-center style:

- Open with 1–2 sentences on what the feature is and when to use it. No selling, no history.
- Task headings are goals in the imperative («Registrar una salida» / "Record an exit"); steps are numbered, one action each, starting from the sidebar path (`**Captura de datos → Salida de insumos**`).
- Quote UI labels exactly, in bold, in the page's language (Spanish labels on Spanish pages). Copy them from the app's `config/locales/views/**/{es,en}.yml`.
- Task pages 150–450 words, overviews ≤ 300, guides ≤ 700. No ASCII diagrams, decision frameworks, invented KPIs or features the app doesn't have.
- End every page with `## Relacionado` / `## Related` (2–4 links). Spanish and English pages carry the same headings, steps and links.
- Spanish terms: remisiones (not estados de cuenta), ruta (not ronda), cosechar (not cortar), «el cohorte» and «dar de baja», «Plan de insumos», «Apps de IA conectadas».
