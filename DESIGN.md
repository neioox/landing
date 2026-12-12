# Design & branding

The look of the landing page: colors, type, components and motion. The source of truth is
`src/styles/landing.scss` (variables at the top) plus the Once UI theme in
`src/once-ui/resources/config.js`. Update this file when either changes.

## Mood

Dark and plain, with one accent: **pink**, which turns into a **pink → purple gradient** in a few
big moments (the name in the hero, the avatar ring, the main button, the selected nav item).
Bold grotesque type with a monospace for data, tags and small labels; solid surfaces, hairline
borders and little motion. The hero gets some depth from one soft glow behind the avatar and a
fine film grain; nothing else glows.

## Colors

### Brand

| Role     | Value     | SCSS        | Used for |
| -------- | --------- | ----------- | -------- |
| Gradient | `linear-gradient(90deg, #ff4d8d, #9b5cff)` | `$grad` | A few big moments. See the list below |
| Pink     | `#ff4d8d` | `$accent`   | The solid accent and the start of the gradient: links, icons, heading underlines, the scroll progress arc, the Journey date line, hover borders, focus rings |
| Purple   | `#9b5cff` | `$accent-2` | End of the gradient; on its own only in the hero glow and inside project mockups |

**Where the gradient goes**, and nowhere else:
- the name in the hero title, flowing sideways in a 6s loop (pink → purple → pink, `200%` wide)
- the ring around the hero avatar (conic, still)
- the hero glow: 2 radial gradients that fade to zero, purple (16%) up left and pink (10%) down
  right, 3.2× the avatar's size
- the main button (`.lp-btn--solid`) as its fill
- the nav highlight under the current section
- the border light that follows the mouse over a project card

Everything else stays plain, so these stand out. Solid pink: the short underline under section
headings, the scroll progress arc, the skip link, accents in the project mockups. White: the
Journey years, the numbers in the About facts (`.lp-num`) and highlighted words in the tagline and
the About text (`**words**` in `site.ts`, `.lp-mark`: bold `#fff`, at most one per paragraph, or
nothing stands out). Neutral grey: the current language and the ground behind project pictures.

Text on the gradient and on solid pink is white (`$on-accent`): the buttons, the skip link and the
nav highlight. That is about 3:1 on the pink end and 3.9:1 on the purple end, below the 4.5:1 for
small text, and chosen on purpose; keep it bold.

### Neutrals

| Role         | Value                      | SCSS     |
| ------------ | -------------------------- | -------- |
| Background   | Once UI `page` background, dark theme, `gray` neutral (`#0a0a0a`) | |
| Text         | `#ececef`                  | `$text`  |
| Muted text   | `#9497a0`                  | `$muted` |
| Soft text    | `#d6d8de` / `#c0c3ca`      | `$text-soft` / `$text-faint` |
| Card surface | `#131418` (solid)          | `$card`  |
| Picture ground | `#1d1f25` (behind project pictures) | `$card-raised` |
| Hairlines    | `rgba(255, 255, 255, 0.1)` | `$line`  |
| Input borders | `rgba(255, 255, 255, 0.36)` (3:1 against the card and the field) | `$input-line` |
| Pill fill    | `rgba(255, 255, 255, 0.06)` (tags, tech chips; no border) | |
| Text on the gradient or solid pink | `#fff`                     | `$on-accent` |

Apart from that, all body and label text is at least 4.5:1 against its background (muted text on the page is
about 6.8:1); placeholders use `$muted` too. Form field borders reach 3:1, so the fields can be
found; other hairlines stay faint.

### Tints

- Pink tint on hover / focus backgrounds: `rgba(255, 77, 141, 0.08)` (`$accent-wash`), and
  `0.04` (`$accent-wash-soft`) inside focused inputs
- Pink borders on hover: `rgba(255, 77, 141, 0.5)` (`$accent-edge`)
- Every color in `landing.scss` comes from these variables; write new ones there, not inline.
- Focus ring on inputs: `0 0 0 3px rgba(255, 77, 141, 0.15)`

No glows besides the one behind the avatar: no colored `box-shadow`, `drop-shadow` or `text-shadow`. The one text shadow is the
neutral, offset `0 1px 2px rgba(0, 0, 0, 0.5)` (`$text-shadow`) on `.lp-center`; never a light, unoffset one
(it haloes the glyphs and makes the text look blurry).

### Once UI theme (`src/once-ui/resources/config.js`)

`theme: dark` · `neutral: gray` · `brand: pink` · `accent: violet` · `border: playful` ·
`surface: translucent`. This sets the page background. The Once UI `Background` (dot grid and
gradient) is not used.

## Typography

| Role                  | Font                    | Weight  | Size                          |
| --------------------- | ----------------------- | ------- | ----------------------------- |
| Hero title            | Lexend           | 700     | `clamp(56px, 8vw, 112px)` (at most `16vw`, for narrow phones), `line-height: 1`, `letter-spacing: -0.04em` |
| Hero tagline          | Lexend           | 400     | `clamp(18px, 1.9vw, 24px)`, max `25em` |
| Section headings      | Lexend           | 700     | `clamp(28px, 4.2vw, 48px)`, `letter-spacing: -0.02em`, centered with their lead |
| Body / lead           | Lexend           | 400     | 17px lead, `line-height: 1.6` |
| UI text (nav, buttons) | Lexend | 600 | 12–15px, `letter-spacing: 0.01em` |
| Data, tags, small labels | JetBrains Mono | 500 | 12–15px |
| Journey years         | Lexend                  | 700     | 52px, `letter-spacing: -0.04em` |
| Numbers in the About facts | JetBrains Mono     | 700     | 36px |

- Two families, both from `next/font/google` in `src/app/page.tsx`: **Lexend**
  (`--font-display`) for headings, body and buttons, **JetBrains Mono** (`--font-mono`) for data,
  tags and small labels: About facts, dates, tags, tech chips, project stats, form
  labels, EN/DE, the scroll percentage, the footer. Never for headings or running text.
- Fallbacks: Inter (`--font-primary`, not preloaded), then `system-ui`; `ui-monospace` for the mono.
- Use the mixins: `@include ui;` for UI text, `@include mono;` for the mono.
- Long text is capped at `37em` (about 75 characters a line; `ch` runs wide in Lexend),
  and paragraphs use `text-wrap: pretty` so no word sits alone on the last line.
- Font sizes are written in `rem` (the table shows px at the default 16px root), so the
  visitor's browser font size applies. Nothing goes below 12px; form fields are 16px, or iOS
  Safari zooms the page on focus.
- Labels in normal sentence case ("Name", "Message sent"), not lowercase terminal style.
  Uppercase only for the About fact labels.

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
  (current language on a light neutral fill) and a round GitHub button. A pink →
  purple gradient pill slides under the section on screen; the active link is white text
  on it (about 3:1 on the pink end, 3.9:1 on the purple end: below the 4.5:1 for small text,
  chosen on purpose). The bar gets more opaque after
  scrolling. On phones (≤640px) only the links and the language switch show; the links row
  scrolls sideways (faded edges, active link kept centered) when it does not fit.
- **Scroll progress** – desktop only (above 1024px): a 44px round chip fixed in the top right
  corner, 20px in and lined up with the nav, in the nav's frosted look. A pink arc on a
  hairline track fills clockwise from 0 at the top of the page to 100 when it can't scroll
  further, with the whole percentage in the middle (muted, tabular figures). Clicking it
  collapses it into a 28px chip with a 6px muted dot (pink on hover); clicking again brings it
  back. On by default, the choice saved in localStorage (`scroll-progress`). Not in the static
  HTML: it shows, without a fade, once the saved choice is read. `ScrollProgress.tsx`.
- **Hero** – the GitHub profile picture (`github.com/<githubUser>.png`, loaded live) in a
  circle with the still pink → purple ring; if the image fails, the first letter of
  the name shows in pink. Behind it sits the soft purple → pink glow, and over the whole hero
  background a fine film grain (an inline SVG noise tile at 9% opacity, faded out at the bottom).
  Then the big title on two lines (greeting, then the name in the pink → purple
  gradient that slowly flows sideways), one sentence on what Niclas builds (`site.tagline`, soft
  text color, key words in bold white), and two buttons. On load the title, then the tagline, roll up into view from below
  once (`.roller` / `.roller__text`, 0.9s, tagline 0.25s later); everything else shows right away.
- **Section heading** – bold heading with a short solid pink underline (64 × 3px, static, no glow). Every section heading and its lead are centered.
- **Skip link** – the first tab stop, "Skip to content", hidden until focused; a solid pink button
  that drops in at the top center and jumps to `<main>`.
- **Buttons** – `.lp-btn`: hairline border; on hover the border turns pink and a faint pink tint
  (`$accent-wash`) fades in (no movement, no glow). `.lp-btn--solid`, the main button: filled with the gradient, white bold text; on hover the
  fill slides so pink and purple swap sides (280ms). One per view: "See my work", "Send message".
- **Cards** – solid `$card` surface, hairline border.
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
- **Journey timeline** – plain hairline rail on the left with a card per step: the year as a big
  white number on the left (above the text on phones), then title, muted subtitle, text and
  tags, with a bare Phosphor duotone icon in pink on the right. The ongoing step also shows its
  dates and live duration in small pink mono. No hover effect: the cards aren't clickable. Data: `site.journey` (`icon` per step, from `react-icons/pi`).
- **Projects** – hand-picked, not every repo. Data: `src/data/projects.ts`.
  - The 3 main ones form a grid (`.lp-bento`): one wide card over the full row, two normal ones
    side by side below it; a single column up to 700px. Each card has a
    picture on top, then logo, name, live language · stars · "updated …" from the GitHub API,
    description and tags. Public ones open the repo (whole card, arrow top right); private ones
    say "Private repo" with a lock.
  - Paiper (demo data, `paiper.webp`) and StockInsightsX (the chart card, `stockinsightsx.webp`)
    show real screenshots from `src/assets/projects/`; the other pictures are mockups drawn in
    `ProjectMocks.tsx`. They show what the app really does, with
    plainly made-up content (ACME, localhost), never invented results or users. A real screenshot
    can replace one: import it and set it as `visual`. Both get the same frame: hairline border,
    rounded top corners, soft shadow.
  - Hover (mouse only): a pink → purple light follows the cursor along the card's border, with a
    faint sheen on the surface.
  - "More projects" is a plain list, no cards: name, one short line, arrow (a lock if private),
    hairlines between the rows. On hover the name turns pink and the arrow moves 5px.
- **Contact form** – card with name / email / message; muted labels, inputs get a pink border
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
  GitHub button in the nav) to `scale(0.97)`, clickable project
  cards to `scale(0.99)`.
- The nav highlight is a copy of the links (white text on the gradient) clipped to the active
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
- One load-in animation, the hero title and tagline roll (plays once); no appear-on-scroll effects, and no other idle animation
  (no floating, spinning, pulsing, blinking or auto-switching).
- **Accessibility**: everything respects `prefers-reduced-motion` (name gradient and stack rows
  still, title and tagline shown without rolling, nav slide, press scale and avatar tilt off; the nav highlight and success card only fade), and pointer effects only run on devices with a fine pointer (not touch).
  Hover styles sit inside `@media (hover: hover)`, so a tapped button doesn't stay lit on phones.

## Do / don't

- **Do** keep the one pink → purple gradient to the places listed under Colors; use solid pink or
  plain white everywhere else.
- **Do** keep surfaces dark and solid with hairline borders where a block must stand apart.
- **Don't** add glows (the hero one is the only one), neon, a second gradient, a red accent, glass (blurred translucent) cards or background
  grids/dots. Blur is fine only for something that floats over content, like the nav.
- **Don't** add motion that doesn't show a change, or make content wait for a scroll animation.
- **Don't** set headings or running text in the monospace, and no lowercase terminal-style labels
  or ASCII art. Terminal output only inside the `lesgo` mockup, and there it is the
  program's real output.
- **Don't** add blue, cyan or warm amber accents; they were tried and dropped.
  (Brand colors on the tech stack icons are the exception.)
- **Do** use Phosphor (`react-icons/pi`) for every icon, the Once UI ones in
  `src/once-ui/icons.ts` included: duotone for the big icons (pink on Journey and project logos),
  Bold/Fill for small inline and button icons. The one exception: the tech stack chips show the
  real brand logos (Simple Icons `react-icons/si`, Java from Font Awesome `react-icons/fa`,
  Cosmos DB and Ollama as inline SVGs in `BrandIcons.tsx`).
  No other icon set (no Lucide, Ionicons, Heroicons), and no emoji or text symbols
  (✓ ✗ 🔒 → ↗) as icons.
