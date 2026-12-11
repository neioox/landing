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
| Gradient mid    | `#d14fd8` |             | Middle stop of the avatar ring and the name (red → magenta → purple)     |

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
| Soft text    | `#d6d8de` / `#c0c3ca`      |          |
| Card surface | `#131418` (solid)          | `$card`  |
| Hairlines    | `rgba(255, 255, 255, 0.1)` | `$line`  |
| Pill fill    | `rgba(255, 255, 255, 0.06)` (tags, tech chips; no border) | |
| Text on red  | `#12060a`                  |          |

All body and label text is at least 4.5:1 against its background (muted text on the page is
about 6.8:1).

### Tints

- Red tint on hover / focus backgrounds: `rgba(255, 71, 87, 0.04–0.08)`
- Red borders on hover: `rgba(255, 71, 87, 0.45–0.55)`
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
| Section headings      | Space Grotesk           | 700     | `clamp(28px, 4.2vw, 48px)`, `letter-spacing: -0.02em` |
| Body / lead           | Space Grotesk           | 400     | 17px lead, `line-height: 1.6` |
| UI text (nav, buttons, labels, pills, form) | Space Grotesk | 600 | 12–15px, `letter-spacing: 0.01em` |

- One family for everything: **Space Grotesk** (`next/font/google`, CSS var `--font-display`,
  loaded in `src/app/page.tsx`). Fallbacks: Inter (`--font-primary`), then `system-ui`.
- UI text uses the `@include ui;` mixin. **No monospace fonts.**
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
  purple gradient pill slides under the section on screen; the active link is dark text
  (`#12060a`) on it, since white would be under 3:1 on the red end. The bar gets more opaque after
  scrolling. On phones (≤640px) only the links and the language switch show; the links row
  scrolls sideways (faded edges, active link kept centered) when it does not fit.
- **Hero** – the GitHub profile picture (`github.com/<githubUser>.png`, loaded live) in a
  circle with the still red → magenta → purple ring; if the image fails, the first letter of
  the name shows in red. Then the title (the name in the red → magenta → purple gradient that slowly flows sideways, no glow), the role from `site.role` in
  red, and two buttons. On load the title, then the role, roll up into view from below once
  (`.roller` / `.roller__text`, 0.9s, role 0.25s later); everything else shows right away.
- **Section heading** – bold heading with a short red → purple gradient underline (static, no glow)
  (`clamp(120px, 18vw, 200px)` wide, 3px).
- **Buttons** – `.lp-btn`: hairline border, red fill fades in on hover (no movement, no glow).
  `.lp-btn--solid`: red border + red text.
- **Cards** – solid `$card` surface, hairline border, no hover effect. Project cards that open
  a repo get a red border on hover.
- **Tech stack** – two rows of pill chips (Phosphor duotone icon in its brand color + name,
  faint fill, no border; stand-ins where Phosphor has no logo, e.g. Java → coffee), drifting
  slowly in opposite directions, draggable, edges faded with a mask. Still with reduced motion.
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
  and ring on focus.

## Motion

- Default easing: `$ease` = `cubic-bezier(0.16, 1, 0.3, 1)`.
- The nav highlight slides to the current section, hovers fade colors and borders, and the
  avatar tilts slightly toward the cursor on hover.
- 2 idle animations, both slow: the gradient in the name flows sideways (6s loop, linear), and
  the tech stack's 2 rows drift and can be dragged.
- One load-in animation, the hero title and role roll (plays once); no appear-on-scroll effects, and no other idle animation
  (no floating, spinning, pulsing, blinking or auto-switching).
- **Accessibility**: everything respects `prefers-reduced-motion` (name gradient and stack rows still, title shown without rolling,
  nav slide and avatar tilt off), and pointer effects only run on devices with a fine pointer (not touch).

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
  `src/once-ui/icons.ts` included: duotone for the big icons (red on Journey and project logos,
  brand color on tech chips), Bold/Fill for small inline and button icons.
  No other icon set (no Simple Icons, Lucide, Font Awesome, Ionicons, Heroicons), and no emoji
  or text symbols (✓ ✗ 🔒) as icons.
