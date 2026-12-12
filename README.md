# Niclas · personal landing page

My personal landing page: a single, bilingual (English / German) page about me, my journey,
the tech I work with and the things I've built.

**Live:** [neioox.github.io/landing](https://neioox.github.io/landing)

## The page

- **Hero** – my GitHub profile picture in a pink → purple ring, my name (in the same gradient)
  and role, and two buttons.
- **About me** – a short bio and quick facts. My age is worked out in the visitor's browser, so
  it never goes stale.
- **Journey** – a timeline from teaching myself Java for Minecraft to working as a software
  engineer, with a live "for how long" on the current step.
- **Stack** – two slowly drifting, draggable rows of technology chips.
- **Projects** – hand-picked projects with live language, stars and last update from the
  GitHub API.
- **Contact** – a contact form (via Formspree) plus links.

Around it: a floating nav that highlights the current section and an EN/DE switch. Content
shows right away; the little motion there is respects `prefers-reduced-motion`.

## Design

Dark and plain, with one solid pink accent `#ff4d8d`. The pink → purple gradient is kept for
the avatar ring, my name, the main button and the nav selection. Lexend for text, JetBrains Mono
for data and tags, and one icon set
([Phosphor](https://phosphoricons.com)).
The full spec (colors, type, components, motion, do's and don'ts) is in [DESIGN.md](DESIGN.md).

## Built with

- [Next.js 14](https://nextjs.org) (App Router) as a fully static export
- [Once UI](https://once-ui.com) for the layout shell and theme
- SCSS for the page itself (`src/styles/landing.scss`)
- [Phosphor icons](https://phosphoricons.com) via `react-icons`
- [Formspree](https://formspree.io) for the contact form
- GitHub Pages + GitHub Actions for hosting and deploys

## Getting started

Needs Node.js 20.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into out/
```

Don't run `npm run build` while the dev server is running: both use `.next/`, and the dev server
starts failing until it is restarted.

## Making it your own

All content lives in data files, not in the components:

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | Name, role, birthday, bio, journey, links, contact form endpoint. Every visible text is an `{ en, de }` pair. Empty links hide their buttons. |
| `src/data/projects.ts` | The projects, in order: description, tags, logo, featured/private flags, extra links. |
| `src/data/sections.ts` | Section ids and labels for the nav. |
| `src/i18n/strings.ts` | UI labels in English and German. A missing German key fails the build. |
| `src/modules/ProgrammingLangs.tsx` | The tech stack chips (`TECH`). |

The language is picked in the browser: `?lang=de` / `?lang=en`, then the visitor's saved
choice, then the browser language.

**Contact form:** create a form on [formspree.io](https://formspree.io) and put its endpoint
in `contactEndpoint` in `src/data/site.ts`. Without one, the form opens the visitor's mail app
instead (needs `links.email`).

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/nextjs.yml`). The workflow sets the `/landing` base path, so don't hardcode
one. Because the site is static, anything time-dependent (age, durations, GitHub stats) is
computed in the browser.

## Credits & license

Built on the [Once UI Next.js starter](https://github.com/once-ui-system/nextjs-starter) by
Lorant One and Zsofia Komaromi. Released under the [MIT License](LICENSE).
