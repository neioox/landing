# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal landing page (single page) built on the Once UI Next.js starter. The git repo is this
`landing/` folder; the parent directory only holds IDE files.

## Commands

```bash
npm run dev     # dev server on http://localhost:3000
npm run build   # static export into out/
npm run lint    # next lint (next/core-web-vitals)
```

There is no test suite. Verify changes with `npm run build` (also type-checks) and `npm run lint`.

## Deployment constraints

- `next.config.mjs` sets `output: "export"` with unoptimized images: the site is fully static
  and served from GitHub Pages under `neioox.github.io/landing` (`baseURL` in
  `src/once-ui/resources/config.js`). No API routes, server actions, or anything needing a Node
  server at runtime.
- `.github/workflows/nextjs.yml` builds and deploys on every push to `main`;
  `actions/configure-pages` injects the `basePath` at build time, so don't hardcode one.
- Anything time-dependent (age, "time in job", repo lists) must be computed in the browser in a
  `'use client'` component, never at build time, or it goes stale until the next deploy.
  See `src/lib/time.ts` and `src/hooks/useNow.ts`.

## Architecture

- `src/app/layout.tsx` – Once UI shell: global Once UI styles + `src/styles/landing.scss`,
  `<html>` data attributes from `style` in `src/once-ui/resources/config.js` and metadata/OG/JSON-LD
  from the same config. No `Background` (the dot grid and glow were removed on purpose).
- `src/app/page.tsx` – the whole page: `SkipLink`, `Nav`, then `<main id="main">` holding the
  hero and one `<section id=...>` per module in `src/modules/`, then `Footer`. Loads Lexend as `--font-display`
  and JetBrains Mono as `--font-mono`.
- **Content lives in data files, not components.**
  - `src/data/site.ts` – all personal content (name, role, hero tagline, birthday, about text, journey steps,
    links, contact form endpoint). Empty link strings hide their buttons.
    `**words**` in the tagline and About text are highlighted in bold white (`src/components/Marked.tsx`).
  - `src/data/sections.ts` – section ids/labels for the nav. Adding or
    renaming a section means updating this **and** the matching `<section id>` in `page.tsx`.
  - Tech stack chips are two arrays inside `src/modules/ProgrammingLangs.tsx`: `LANGS_AND_DATA`
    (row 1: languages, databases) and `TOOLS` (row 2: frameworks, platforms, tools). Logos that
    react-icons lacks live as inline SVGs in `src/components/BrandIcons.tsx`.
- **Two languages, English and German.** Every visible text exists in both:
  personal content in `site.ts` as `{ en, de }` pairs (`Localized` type), UI labels in
  `src/i18n/strings.ts` (`STRINGS.en` / `STRINGS.de`; `de` is typed against `en`, so a missing
  key fails the build). Components read them via `useLang()` from `src/i18n/LangProvider.tsx`,
  so anything that shows text is a `'use client'` component. The static HTML is English; the
  language is picked in the browser (`?lang=de|en`, then the saved choice in localStorage, then
  the browser language) and switched with the EN/DE toggle in the nav. Date/duration formatting
  in `src/lib/time.ts` takes the language too.
- `src/modules/Projects.tsx` shows the hand-picked projects from `src/data/projects.ts`: `projects`
  are the 3 bento cards (description, tags, logo, `size`, `visual`, private flag), `moreProjects`
  the plain list below. It adds live language/stars/last push from the GitHub API
  (`site.githubUser`) in the browser. `visual` is a mockup from `src/components/ProjectMocks.tsx`
  or an imported screenshot. Project logo images live in
  `src/assets/projects/` and are imported (not put in `public/`) so they get the basePath.
  The Hero avatar is `github.com/<githubUser>.png`.
- `src/modules/Contact.tsx` posts to `site.contactEndpoint` (e.g. Formspree) or falls back to a
  `mailto:` using `site.links.email`.
- Motion helpers: `src/hooks/useMotion.ts` (`useReducedMotion`, `useActiveSection`). There are
  no scroll reveals, typewriter or text scramble any more: content renders right away. The only
  cursor light is the one on the project cards (`moveSpotlight` in `Projects.tsx`). The drifting tech rows live in `ProgrammingLangs.tsx` (`MarqueeRow`).
  The scroll progress ring (top right, desktop only, can be switched off) is
  `src/components/ScrollProgress.tsx`.
- `src/once-ui/` is the vendored Once UI design system (components, tokens, styles). The landing
  page itself mostly uses plain markup with `lp-`-prefixed classes from
  `src/styles/landing.scss`; Once UI is used for the layout shell and theme.
- Path alias: `@/*` → `src/*`.

## Styling and design

`DESIGN.md` is the design spec (colors, type, components, motion, do/don't) and must be updated
when `src/styles/landing.scss` variables or the Once UI theme in `config.js` change. Key rules:

- One accent: solid pink (`$accent` `#ff4d8d`) for icons, links, heading underlines, the progress arc
  and focus rings. The pink → purple gradient (`$grad`, to `$accent-2` `#9b5cff`) is used sparingly:
  only the hero name, the avatar ring, the main button, the nav selection and the project card
  border light (list in `DESIGN.md`). Big numbers and highlighted words are white. Text on pink or
  the gradient is white (`$on-accent`, on purpose).
  The hero has one soft purple/pink glow behind the avatar and a fine film grain. No other glows,
  neon, glass (blurred translucent) cards or background grids; no red/blue/cyan/amber accents
  (brand colors on tech stack icons excepted).
- Motion where something changes (nav highlight, hovers incl. the light following the mouse on project card borders, scroll progress), plus 2 slow idle animations: the
  gradient flowing through the name in the hero and the drifting, draggable tech stack rows.
  One load-in animation: the hero title and tagline roll up into view once (`.roller` /
  `.roller__text`). No other idle animations, no appear-on-scroll effects.
- Lexend for headings, body and buttons (`@include ui;`), JetBrains Mono for data, tags and
  small labels (`@include mono;`). No ASCII art.
- Every icon comes from Phosphor (`react-icons/pi`), except the tech stack chips: they show the
  real brand logos (`react-icons/si`, Java from `react-icons/fa`, Cosmos DB and Ollama from
  `BrandIcons.tsx`).
- All motion must respect `prefers-reduced-motion`; pointer effects only on fine pointers.
- Breakpoints for SCSS come from `src/once-ui/styles/breakpoints.scss`, injected globally via
  PostCSS (`postcss-custom-media`).
