# Design & branding

The look of the landing page: colors, type, components and motion. The source of truth is
`src/styles/landing.scss` (variables at the top) plus the Once UI theme in
`src/once-ui/resources/config.js`. Update this file when either changes.

## Mood

Dark and plain, with one punchy **red** accent and a red → purple gradient kept for a few
signature spots: the avatar ring, the name in the hero, the selected item in the nav and the
heading underlines.
Bold grotesque type, solid surfaces, hairline borders, no glows, and little motion.

## Colors

### Brand

| Role            | Hex       | SCSS        | Used for                                                                 |
| --------------- | --------- | ----------- | ------------------------------------------------------------------------ |
| Accent          | `#ff4757` | `$accent`   | Links, role line, primary button, Journey dates, icons, hover borders, focus rings; start of every gradient |
| Gradient purple | `#9b5cff` | `$accent-2` | End of every gradient; never used on its own                             |
| Gradient mid    | `#d14fd8` | `$accent-mid` | Middle stop of the avatar ring and the name (red → magenta → purple)     |

**Gradients, and only these:**
- the conic red → magenta → purple ring around the hero avatar (still, it does not turn)
- the name in the hero title, as text: `linear-gradient(90deg, #ff4757, #d14fd8, #9b5cff, #d14fd8, #ff4757)`
  at `background-size: 200%`, flowing sideways in a 6s loop
- the nav highlight under the current section: `linear-gradient(90deg, #ff4757, #9b5cff)`
- the current language in the EN/DE switch: the same, at 35% opacity
- the short underline under each section heading: `linear-gradient(90deg, #ff4757, #9b5cff)`

No other gradients (heading text, bars, icons, backgrounds), and never with a glow.

### Neutrals

| Role         | Value                      | SCSS     |
| ------------ | -------------------------- | -------- |
| Background   | Once UI `page` background, dark theme, `gray` neutral (`#0a0a0a`) | |
| Text         | `#ececef`                  | `$text`  |
| Muted text   | `#9497a0`                  | `$muted` |
| Soft text    | `#d6d8de` / `#c0c3ca`      | `$text-soft` / `$text-faint` |
| Card surface | `#131418` (solid)          | `$card`  |
| Hairlines    | `rgba(255, 255, 255, 0.1)` | `$line`  |
| Input borders | `rgba(255, 255, 255, 0.36)` (3:1 against the card and the field) | `$input-line` |
| Pill fill    | `rgba(255, 255, 255, 0.06)` (tags, tech chips; no border) | |
| Text on red  | `#12060a`                  | `$on-accent` |

All body and label text is at least 4.5:1 against its background (muted text on the page is
about 6.8:1); placeholders use `$muted` too. Form field borders reach 3:1, so the fields can be
found; other hairlines stay faint.

### Tints

- Red tint on hover / focus backgrounds: `rgba(255, 71, 87, 0.08)` (`$accent-wash`), and
  `0.04` (`$accent-wash-soft`) inside focused inputs
- Red borders on hover: `rgba(255, 71, 87, 0.5)` (`$accent-edge`)
- Every color in `landing.scss` comes from these variables; write new ones there, not inline.
- Focus ring on inputs: `0 0 0 3px rgba(255, 71, 87, 0.15)`

No glows: no colored `box-shadow`, `drop-shadow` or `text-shadow`.

### Once UI theme (`src/once-ui/resources/config.js`)

`theme: dark` · `neutral: gray` · `brand: red` · `accent: violet` · `border: playful` ·
`surface: translucent`. This sets the page background. The Once UI `Background` (dot grid and
gradient) is not used.

## Typography

| Role                  | Font                    | Weight  | Size                          |
| --------------------- | ----------------------- | ------- | ----------------------------- |
| Hero title            | Space Grotesk           | 700     | `clamp(28px, 4vw, 52px)`      |
| Section headings      | Space Grotesk           | 700     | `clamp(28px, 4.2vw, 48px)`, `letter-spacing: -0.02em`, centered with their lead |
| Body / lead           | Space Grotesk           | 400     | 17px lead, `line-height: 1.6` |
| UI text (nav, buttons, labels, pills, form) | Space Grotesk | 600 | 12–15px, `letter-spacing: 0.01em` |

- One family for everything: **Space Grotesk** (`next/font/google`, CSS var `--font-display`,
  loaded in `src/app/page.tsx`). Fallbacks: Inter (`--font-primary`, not preloaded), then
  `system-ui`. No monospace font is loaded.
- UI text uses the `@include ui;` mixin. **No monospace fonts.**
- Long text is capped at `37em` (about 75 characters a line; `ch` runs wide in Space Grotesk),
  and paragraphs use `text-wrap: pretty` so no word sits alone on the last line.
- Font sizes are written in `rem` (the table shows px at the default 16px root), so the
  visitor's browser font size applies. Nothing goes below 12px; form fields are 16px, or iOS
  Safari zooms the page on focus.
- Labels in normal sentence case ("Name", "Message sent"), not lowercase terminal style.
  Uppercase only where it carries information: Journey dates and the About fact labels.

## Shape & spacing

| Element                         | Radius  |
| ------------------------------- | ------- |
| Pills (tags, tech chips, links) | `999px` |
| Contact form card               | `14px`  |
| Cards                           | `12px`  |
| Buttons, inputs                 | `8px`   |
| Heading underline               | `3px`   |

- Content width: max `1200px`; sections pad `clamp(64px, 10vw, 120px)` vertically.
- Stack section max `1000px`, contact form max `680px`.
- Borders are 1px hairlines (`$line`), and only where a block stands apart: cards, the form,
  inputs, buttons and link pills. Tags and tech chips inside a section have no border, just a
  faint fill.

## Components

- **Nav** – floating pill centered at the top: dark frosted bar (blur + saturate, it sits over
  the content) with a 1px white hairline and a neutral drop shadow. `niclas` logo in plain
  text color, section links About · Journey · Stack · Projects · Contact, an `EN | DE` switch
  (current language on a translucent red → purple gradient) and a round GitHub button. A red →
  purple gradient pill slides under the section on screen; the active link is white text
  on it (about 3.3:1 on the red end, 3.9:1 on the purple end: below the 4.5:1 for small text,
  chosen on purpose). The bar gets more opaque after
  scrolling. On phones (≤640px) only the links and the language switch show; the links row
  scrolls sideways (faded edges, active link kept centered) when it does not fit.
- **Scroll progress** – desktop only (above 1024px): a 44px round chip fixed in the top right
  corner, 20px in and lined up with the nav, in the nav's frosted look. A solid red arc on a
  hairline track fills clockwise from 0 at the top of the page to 100 when it can't scroll
  further, with the whole percentage in the middle (muted, tabular figures). Clicking it
  collapses it into a 28px chip with a 6px muted dot (red on hover); clicking again brings it
  back. On by default, the choice saved in localStorage (`scroll-progress`). Not in the static
  HTML: it shows, without a fade, once the saved choice is read. `ScrollProgress.tsx`.
- **Hero** – the GitHub profile picture (`github.com/<githubUser>.png`, loaded live) in a
  circle with the still red → magenta → purple ring; if the image fails, the first letter of
  the name shows in red. Then the title (the name in the red → magenta → purple gradient that slowly flows sideways, no glow), the role from `site.role` in
  red, and two buttons. On load the title, then the role, roll up into view from below once
  (`.roller` / `.roller__text`, 0.9s, role 0.25s later); everything else shows right away.
- **Section heading** – bold heading with a short red → purple gradient underline (static, no glow)
  (`clamp(120px, 18vw, 200px)` wide, 3px). Every section heading and its lead are centered.
- **Skip link** – the first tab stop, "Skip to content", hidden until focused; a red button
  that drops in at the top center and jumps to `<main>`.
- **Buttons** – `.lp-btn`: hairline border, red fill fades in on hover (no movement, no glow).
  `.lp-btn--solid`: red border + red text.
- **Cards** – solid `$card` surface, hairline border, no hover effect. Project cards that open
  a repo get a red border on hover.
- **Tech stack** – two rows of pill chips (the real brand logo in its brand color + name,
  faint fill, no border; Simple Icons, Java's cup from Font Awesome, Cosmos DB (Devicon) and Ollama
  inline, Claude as Anthropic's mark; brand colors too dark for the page are lightened).
  Row 1: languages and databases; row 2: frameworks, platforms and tools. They drift
  slowly in opposite directions, draggable, edges faded with a mask. A flick keeps its speed and
  slows back into the drift. A row eases to a stop while the mouse is over it or it has keyboard
  focus, and a small muted pill button under the rows
  ("Pause the moving rows" / "Play the moving rows", Phosphor pause/play) stops both
  (WCAG 2.2.2). Still with reduced motion, and then the button is hidden.
- **About** – no card: bio and facts sit straight on the background, split by a hairline divider.
- **Age** – in the About facts: whole years only, no live counter. Worked out in the
  browser from `site.birthday`, so it never goes stale.
- **Journey timeline** – plain hairline rail on the left with a card per step (bare Phosphor
  duotone icon in red, red uppercase date, title, muted subtitle, text, tag pills). The ongoing
  step shows a live duration after the date.
  Data: `site.journey` (`icon` per step, from `react-icons/pi`).
- **Projects** – hand-picked, not every repo. Featured projects in a 2-column grid of big cards,
  the rest under a "More projects" heading in a compact 4-column grid. Each card: logo (the
  project's own image, or a bare Phosphor duotone icon in red), name, live language · stars ·
  "updated …" from the GitHub API, one-sentence description, tag pills, and pill links
  (Source, Modrinth, …). The whole card opens the repo. Private repos show a muted, dashed
  "Private repo" pill (Phosphor lock) instead of Source and aren't clickable.
  Data: `src/data/projects.ts`.
- **Contact form** – card with name / email / message; muted labels, inputs get a red border
  and ring on focus. After sending, focus moves to the "Message sent" line; "Send another"
  puts it back in the name field. A failed send says to try again and links to email.

## Motion

- Tokens in `landing.scss`: `$ease` = `cubic-bezier(0.16, 1, 0.3, 1)` (default);
  `$ease-press` = `cubic-bezier(0.23, 1, 0.32, 1)` (press feedback and the success card
  entrance); `$ease-move` = `cubic-bezier(0.77, 0, 0.175, 1)` (the nav highlight travelling
  between links); `$hover` = `250ms ease` (every hover fade).
- UI motion stays under 300ms. The nav highlight slides to the current section (250ms,
  `$ease-move`), the nav bar firms up after scrolling (200ms), hovers fade colors and borders
  (`$hover`), and pressables shrink while pressed (160ms): buttons (`.lp-btn`, EN/DE, pause, the
  GitHub button in the nav) and the project link pills to `scale(0.97)`, clickable project
  cards to `scale(0.99)`.
- The nav highlight is a copy of the links (dark text on the gradient) clipped to the active
  link with `clip-path`, so text color and highlight always match mid-slide. Clicking an in-page
  link sends it straight to the target section (held until `scrollend`), instead of stopping at
  every section the scroll passes. Back on the hero it fades out in place.
- The avatar tilts toward the cursor on a spring (Hero.tsx, stiffness 170, damping 18), setting
  its `transform` directly (no CSS variables).
- Contact form: the submit label crossfades "Send" ↔ "Sending…" through a 2px blur (200ms) at a
  fixed width, and the "Message sent" card settles in (fade + 8px rise, 300ms `$ease-press`, via
  `@starting-style`). That is the only entrance on the page.
- Scroll progress: the arc and number follow the scroll exactly (no easing: they show a
  position). Ring ↔ dot crossfade with a scale from 0.9 (200ms `$ease-press`), `scale(0.97)`
  while pressed; with reduced motion only the crossfade (the arc still follows the scroll).
- Nothing animates on keyboard focus: input focus border/ring and the skip link switch on
  instantly (only the input's hover border fades, 150ms).
- 2 idle animations, both slow: the gradient in the name flows sideways (6s loop, linear), and
  the tech stack's 2 rows drift and can be dragged.
- One load-in animation, the hero title and role roll (plays once); no appear-on-scroll effects, and no other idle animation
  (no floating, spinning, pulsing, blinking or auto-switching).
- **Accessibility**: everything respects `prefers-reduced-motion` (name gradient and stack rows
  still, title and role shown without rolling, nav slide, press scale and avatar tilt off; the nav highlight and success card only fade), and pointer effects only run on devices with a fine pointer (not touch).
  Hover styles sit inside `@media (hover: hover)`, so a tapped button doesn't stay lit on phones.

## Do / don't

- **Do** keep the accent to solid red; the red → purple gradient lives only on the avatar ring,
  the name, the nav selection and the heading underlines (see Colors).
- **Do** keep surfaces dark and solid with hairline borders where a block must stand apart.
- **Don't** add glows, neon, more gradient text, glass (blurred translucent) cards or background
  grids/dots. Blur is fine only for something that floats over content, like the nav.
- **Don't** add motion that doesn't show a change, or make content wait for a scroll animation.
- **Don't** use monospace / "terminal" fonts, lowercase terminal-style labels or ASCII art.
- **Don't** add blue, cyan or warm amber accents; they were tried and dropped.
  (Brand colors on the tech stack icons are the exception.)
- **Do** use Phosphor (`react-icons/pi`) for every icon, the Once UI ones in
  `src/once-ui/icons.ts` included: duotone for the big icons (red on Journey and project logos),
  Bold/Fill for small inline and button icons. The one exception: the tech stack chips show the
  real brand logos (Simple Icons `react-icons/si`, Java from Font Awesome `react-icons/fa`,
  Cosmos DB and Ollama as inline SVGs in `BrandIcons.tsx`).
  No other icon set (no Lucide, Ionicons, Heroicons), and no emoji or text symbols
  (✓ ✗ 🔒 → ↗) as icons.
