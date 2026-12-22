---
name: EsportsCalendar
description: Tournament HUD for building a subscribable esports calendar feed.
colors:
  daylight-paper: "#f5f5f2"
  daylight-paper-sunk: "#ebebe6"
  daylight-rule: "#d8d8d2"
  daylight-ink: "#0d1117"
  signal-blue: "#0050ff"
  daylight-strike-red: "#ff2d55"
  daylight-clear-green: "#00b870"
  daylight-caution-amber: "#ffb000"
  daylight-info-blue: "#0066ff"
  night-ops-black: "#0d1117"
  night-ops-deep: "#0a0e14"
  night-ops-raised: "#161b22"
  night-ops-text: "#c9d1d9"
  electric-cyan: "#00d9ff"
  night-alarm-red: "#ff3344"
  phosphor-green: "#00ff88"
  night-caution-amber: "#ffaa00"
  status-upcoming-blue: "#3b82f6"
  status-live-red: "#ef4444"
  status-final-green: "#22c55e"
  status-pending-amber: "#f59e0b"
  status-void-grey: "#9ca3af"
  status-upcoming-blue-daylight: "#1d4ed8"
  status-live-red-daylight: "#c81e1e"
  status-final-green-daylight: "#166534"
  status-pending-amber-daylight: "#92400e"
  status-void-grey-daylight: "#4b5563"
  logo-plate: "#e8edf2"
  copied-lime: "#39ff14"
  game-lol-hextech: "#00d9ff"
  game-dota-crimson: "#ff1744"
  game-cs-flare: "#f89a1c"
  game-valorant-red: "#ff4655"
  game-r6-orange: "#ff6b00"
  game-wildrift-violet: "#c77dff"
  game-mlbb-gold: "#ffb400"
  game-rl-boost-blue: "#2d9cff"
  game-cod-green: "#76b947"
  game-ow-orange: "#f99e1a"
  game-pubg-yellow: "#ffcb05"
  game-starcraft-blue: "#2979ff"
  game-kog-magenta: "#ff4081"
typography:
  display:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "1.875rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  headline:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  title:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "1.125rem"
    fontWeight: 700
    letterSpacing: "0.04em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: '"ss01", "ss02", "cv11"'
  data:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0.02em"
    fontFeature: '"tnum"'
  team:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.04em"
  control:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.18em"
rounded:
  none: "0"
  sm: "0.125rem"
  md: "0.25rem"
  pill: "999px"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.daylight-paper}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
  button-tune:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.daylight-paper}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.75rem"
  button-today:
    backgroundColor: "transparent"
    textColor: "{colors.daylight-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "0.35rem 0.75rem"
  game-chip:
    backgroundColor: "{colors.daylight-paper}"
    textColor: "{colors.daylight-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.7rem 0.3rem 0.45rem"
  match-row:
    backgroundColor: "{colors.daylight-paper}"
    textColor: "{colors.daylight-ink}"
    rounded: "{rounded.sm}"
    padding: "0.875rem 1rem 0.875rem 1.25rem"
  status-chip:
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.55rem"
    width: "7rem"
  input-terminal:
    backgroundColor: "{colors.daylight-paper-sunk}"
    textColor: "{colors.daylight-ink}"
    typography: "{typography.data}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 0.75rem 0.55rem 1.75rem"
  game-module:
    backgroundColor: "{colors.daylight-paper-sunk}"
    textColor: "{colors.daylight-ink}"
    rounded: "{rounded.sm}"
    padding: "1rem"
  tune-drawer:
    backgroundColor: "{colors.daylight-paper}"
    textColor: "{colors.daylight-ink}"
    padding: "1rem 1rem 2rem"
    width: "28rem"
  calendar-day:
    backgroundColor: "{colors.daylight-paper}"
    textColor: "{colors.daylight-ink}"
    padding: "0.35rem 0.4rem 0.4rem"
    height: "6.5rem"
  alert:
    typography: "{typography.data}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1rem"
---

# Design System: EsportsCalendar

## Overview

**Creative North Star: "The Tournament HUD"**

EsportsCalendar looks like the overlay on an esports broadcast, repurposed as a working tool. The screen is a
console: monospaced uppercase labels, hairline borders, sharp corners, a faint measuring grid behind everything,
and a single bright signal color that marks what is live, selected, or actionable. Each game carries its own
accent hue, shown as a thin glowing bar on the left edge of anything that belongs to it, the way a broadcast
lower-third tags a team.

The HUD is a costume worn over plain, honest content. Interface chrome speaks in terminal shorthand
(`// channel.01`, `[ fixtures ]`, `> Export`, `[ 01 ]`), while anything a person must actually read, such as
instructions, explanations, and caveats, drops into a calm sans-serif at a comfortable measure. Density is
moderate: rows are compact enough to scan a weekend of matches, never so packed that they read like an odds
board.

This system explicitly rejects the generic SaaS look: no rounded cards floating on soft drop shadows, no pastel
gradients, no hover-lift on everything. Surfaces sit flat and are separated by tone and hairlines, not by
elevation.

**Key Characteristics:**

- Two voices: JetBrains Mono for everything a HUD would display, IBM Plex Sans for prose.
- Flat surfaces separated by tonal steps and 1px hairlines; shadows only on things that float.
- Sharp geometry: 2px corners almost everywhere, 0 on sliders and spinners, a full pill only on game chips.
- A 3px left bar as the identity marker, tinted per game.
- Glow as a thin signal on bars, dots, and focus, never as a surface treatment.
- Two equal themes: Daylight Broadcast (light) and Night Ops (dark), following the OS preference.

## Colors

A neutral paper-or-void base carrying one saturated signal color, a fixed status code, and a per-game accent
palette.

Both themes are defined as DaisyUI themes in `input.css` and map onto the same roles (`--color-base-100`,
`--color-primary`, and so on). Component tokens in the frontmatter reference Daylight values because it is the
declared default; Night Ops swaps every role for its counterpart below. Code always uses the role variables,
never a theme's hex directly.

### Primary

- **Signal Blue** (#0050ff): Daylight primary. Primary buttons, the Tune button, checked checkboxes, focus
  rings, the `//` before section headings, the `>` input prompt, link text.
- **Electric Cyan** (#00d9ff): Night Ops primary, same roles. Also the source of the soft HUD glow
  (`--hud-glow-soft`).

### Secondary

- **Daylight Strike Red** (#ff2d55) / **Night Alarm Red** (#ff3344): Secondary and error role. Destructive or
  dismiss affordances (pill remove, drawer close hover) and error alerts.

### Tertiary

- **Daylight Clear Green** (#00b870) / **Phosphor Green** (#00ff88): Accent and success role. Success alerts and
  the coffee/support button.
- **Daylight Caution Amber** (#ffb000) / **Night Caution Amber** (#ffaa00): Warning alerts, such as the
  resubscribe notice.
- **Daylight Info Blue** (#0066ff): Daylight info alerts (Night Ops reuses Electric Cyan).

### Neutral

- **Daylight Paper** (#f5f5f2) / **Night Ops Black** (#0d1117): `base-100`. Cards, match rows, calendar
  cells, the drawer, the navbar (at 92% with blur).
- **Daylight Paper Sunk** (#ebebe6) / **Night Ops Deep** (#0a0e14): `base-200`. The page field behind cards,
  inputs, game modules, collapses, the footer.
- **Daylight Rule** (#d8d8d2) / **Night Ops Raised** (#161b22): `base-300`. Rare; dropdown highlight, modal
  border.
- **Daylight Ink** (#0d1117) / **Night Ops Text** (#c9d1d9): `base-content`. All text, and the source of every
  hairline (mixed at 10 to 20%).
- **Logo Plate** (#e8edf2): The near-white tile behind team, league, and game logos in Night Ops, because the
  PNGs assume a light background.

### Status code

Five fixed hues that never change with game, set as `--status-*` variables. Night Ops uses **Upcoming Blue**
(#3b82f6), **Live Red** (#ef4444), **Final Green** (#22c55e), **Pending Amber** (#f59e0b, awaiting result or
postponed), and **Void Grey** (#9ca3af, cancelled or forfeit). Daylight uses deeper shades of the same hues
(#1d4ed8, #c81e1e, #166534, #92400e, #4b5563), because the Night Ops values fall to 2 to 3.4:1 on paper and
the 11px chip text must clear 4.5:1 (WCAG 2.2 AA is a hard requirement). **Copied Lime** (#39ff14) flashes on a
copy-to-clipboard button for confirmation only.

### Muted text

`--hud-muted` is `base-content` at 65%: the floor for secondary text (VS, meta rows, detail labels, weekday
and week headers, out-of-month day numbers, played calendar chips). Quieter than that fails 4.5:1 on paper.
Recede with this color, never with `opacity`, which compounds through nested elements.

### Game accents

Set as `--game-accent` on `[data-game-slug]` and inherited by match rows, calendar chips, game chips, and
fixtures cards. Each borrows from the game's own identity: LoL Hextech (#00d9ff), Dota Crimson (#ff1744), CS
Flare (#f89a1c), Valorant Red (#ff4655), R6 Orange (#ff6b00), Wild Rift Violet (#c77dff), MLBB Gold
(#ffb400), RL Boost Blue (#2d9cff), COD Green (#76b947), OW Orange (#f99e1a), PUBG Yellow (#ffcb05),
StarCraft Blue (#2979ff), King of Glory Magenta (#ff4081). A game without a row falls back to the theme
primary.

### Named Rules

**The One Signal Rule.** The theme primary is the only color that means "act here" or "you are here".
Game accents identify; they never invite a click on their own.

**The Canonical Status Rule.** Match state is told only by the status chip, in the fixed status code. The game
accent lives on the left bar and the time stays neutral, so the three never compete.

**The Hairline Rule.** Lines are `base-content` mixed into transparency (10 to 20%), 1px, solid for structure
and dashed for secondary dividers (match meta row, expanded collapse, selected-items tray). Never a flat grey
hex.

## Typography

**Display and Label Font:** JetBrains Mono (fallbacks ui-monospace, SF Mono, Menlo, Consolas), with
`"zero"` and `"ss20"` features on `.hud-mono`. It carries headings, labels, navigation, buttons, team names,
times, and every number.

**Body Font:** IBM Plex Sans (fallbacks system-ui, -apple-system, Segoe UI), with `"ss01"`, `"ss02"`, `"cv11"`
on `body`. It carries paragraphs and explanatory sentences only.

Both are self-hosted variable fonts in `static/fonts/` (SIL OFL 1.1, licence files alongside): one file per
subset covers every weight (Mono 400–800, Plex 400–700). `components/layout.templ` preloads the two latin
files; latin-ext loads only when a page uses one of its characters. Font files are served with a one-year
immutable cache, so a changed font needs a new file name.

### Hierarchy

- **Display** (700, 1.875rem, uppercase, 0.08em tracking): Page titles on reading pages (About, How to use).
- **Headline** (700, 1.5rem, uppercase, 0.08em): Page titles on the working pages (Match Calendar, Match
  Fixtures).
- **Title** (700, 1.125rem, uppercase, 0.04em): Section headings, prefixed by a primary-colored `//`; drawer
  and module headings.
- **Body** (400, 1rem, 1.625 line-height): Prose at `base-content` 80%, kept inside a 56rem column.
- **Team** (700, 0.9375rem, uppercase, 0.04em): Team names in match rows.
- **Data** (400, 0.8125rem, 0.02em, tabular numerals): Times, input text, alerts, dropdown items, match detail
  values.
- **Control** (600, 0.72rem, uppercase, 0.08em): Tune, Today, game chips, calendar nav.
- **Label** (500, 0.6875rem, uppercase, 0.18em, 70% opacity): Channel tags (`// channel.00`), bracketed
  context labels, status chips, the VS marker, weekday headers.

### Named Rules

**The Two Voices Rule.** If a broadcast HUD would display it, set it in mono uppercase; if a person has to read
it as a sentence, set it in Plex Sans sentence case. Never set a paragraph in mono.

## Layout

- **Shell:** fixed 4rem navbar (translucent base-100, 8px blur, hairline bottom), content field in `base-200`,
  slim mono footer. Content gets `pt-16` to clear the navbar.
- **Containers:** Tailwind `container mx-auto p-4`, inner column `max-w-4xl` (56rem) for reading pages,
  `max-w-5xl` (64rem) for fixtures, `max-w-6xl` (72rem) for the calendar. Each page sits in one bordered card.
- **Backdrop:** a fixed two-layer grid on `body::before` (24px fine grid at 4%, 192px major grid at 8%),
  masked by a radial fade toward the top center.
- **Match row grid:** `11rem | 1fr | 8.5rem | 6rem | 1.25rem` (game, matchup, time, status, chevron) so VS
  lands at the same x on every row; below 720px it reflows to named areas (game/chevron, matchup, time/status,
  meta).
- **Calendar grid:** `2.5rem` week-number column plus 7 equal columns, 1px gaps over a hairline background so
  the gaps draw the rules. Cells are 6.5rem tall (4.5rem below 720px, with chip text hidden).
- **Control bar:** sticky at `top: 4rem` under the navbar, opaque `base-100` (only the navbar blurs). Chips
  scroll horizontally with edge-fade masks, actions sit right behind a hairline divider. Below 640px the
  chips wrap instead, icon-only, and the actions flow in after the last chip, so every game stays visible.
  `html` reserves the navbar plus the bar's live height as `scroll-padding-top`, and focus that lands under
  them is scrolled clear, so keyboard focus is never hidden behind the sticky stack.
- **Spacing rhythm:** 0.25 / 0.5 / 0.75 / 1 / 1.25 / 1.5rem. Rows use 0.875rem block padding; modules 1rem.
- **Breakpoints:** 640px (chips and buttons go icon-only, tighter card padding), 720px (match row and calendar
  reflow), 1024px (`lg`, navbar switches from hamburger to inline menu).

## Elevation & Depth

Flat by declaration (`--depth: 0`, `--noise: 0`). Depth comes from tonal layering: `base-200` field, `base-100`
surface, a 4% tint for module heads. Elevation shadows appear only on layers that float above the page.

### Shadow Vocabulary

- **Signal glow** (`0 0 0 1px primary, 0 0 24px -4px primary`, `--hud-glow`): strongest emphasis, reserved.
- **Soft glow** (`0 0 16px -2px` primary at 60%, `--hud-glow-soft`): primary button hover, input focus, the
  calendar day modal.
- **Bar glow** (`0 0 10px -1px` game accent at 70%): the match row's left bar; pulses between 8px and 22px when
  a match is live.
- **Popover** (`0 12px 28px -8px rgba(0,0,0,0.35)`): dropdown menus and the mobile nav menu (0.4).
- **Drawer** (`-16px 0 40px -12px rgba(0,0,0,0.35)`): the Tune side drawer.
- **Toast** (`0 18px 36px -12px rgba(0,0,0,0.5)`) and **Tooltip** (`0 8px 22px -6px rgba(0,0,0,0.5)`).
- **Dialog** (`0 20px 50px rgba(0,0,0,0.4)`): native `dialog.modal`.

### Named Rules

**The Flat Floor Rule.** Anything in the page flow (cards, rows, modules, cells) has no shadow. Shadows belong
only to drawers, dropdowns, dialogs, toasts, and tooltips.

**The Thin Glow Rule.** Glow lives on thin things: 2 to 3px bars, status dots, slider thumbs, checked boxes,
and focus or hover states. It never washes across a large surface at rest; the day modal is the single
exception.

## Shapes

- **Corners:** 2px (`0.125rem`) on nearly everything: buttons, inputs, rows, chips, pills, alerts, modules.
  4px (`0.25rem`) on page cards and dialogs (DaisyUI `--radius-box`). 0 on sliders, slider thumbs, and the
  loading spinner. The one exception is the game chip, a full pill (999px).
- **Left bar:** a 3px vertical bar on the left edge of match rows, game modules, and the drawer (2px on
  calendar chips).
- **Markers in type:** `//` prefixes, `[ ]` brackets, `>` prompts, `+`/`−` disclosure signs, and a `✕` check
  mark stand in for decorative icons.
- **Dots:** 6px circles for game-chip on/off state and status chips; the only round shapes besides the pill.

### Named Rules

**The Left Bar Rule.** Belonging is shown by a colored bar on the left edge, not by filling or outlining the
whole surface. Use the game accent when the item belongs to a game, the theme primary otherwise.

## Components

### Buttons

Crisp, flat, and confident; hover sharpens a ring or glow rather than lifting.

- **Primary** (DaisyUI `.btn-primary`): Signal Blue / Electric Cyan fill, mono 700 uppercase, 0.08em tracking,
  2px corners. Hover adds the soft glow; disabled drops to 35% opacity. Often carries a `>` prefix in its
  label (`> Open the calendar`).
- **Outline, Ghost, Accent** (DaisyUI): sans text, 0.04em tracking, no lift and no shadow on hover.
- **Tune** (`.hud-tune-btn`): primary fill, control type, 1px lift and 10% brightness on hover, 2px primary
  focus ring at 2px offset. Collapses to icon-only below 640px.
- **Today** (`.hud-today-btn`): same footprint as Tune but transparent with a 28% hairline; hover turns border
  and text primary. It stays visually secondary to Tune.
- **Calendar nav** (`.hud-cal-navbtn`, `.hud-cal-today`): transparent with a 20% hairline; hover tints 14%
  primary; disabled at 30%.

### Chips

- **Game chip** (`.hud-game-chip`, signature): a pill with logo, label, and a 6px state dot. On: border and
  dot in the game accent, 8% accent tint, dot ringed with a 3px halo. Off: 40% opacity, dashed border, 40%
  saturation. Focus is a 2px outline in the game accent. Below 640px the label is visually hidden (it stays
  the accessible name) and the dot drops; on/off reads from the border and tint.
- **Status chip** (`.hud-status`): fixed 7rem width so every state renders the same size, 1px border and dot
  in `currentColor`, label type. Live and ongoing dots blink.
- **Selected item** (`.selected-items-container .badge`): mono uppercase, sunk background, 1px border in
  `currentColor` (primary for leagues, secondary for teams), small logo on a plate. They sit in a dashed tray.
  An item with no artwork shows its name alone; in the search dropdown it gets a monogram tile (team acronym,
  else league initials, or a one-word name's first three letters), the same treatment as match rows.

### Cards and Containers

- **Page card:** DaisyUI `.card` with `base-100` fill and a `base-300` border, 4px corners, slides in 8px over
  0.4s on load. Opens with a channel label row (`// channel.0N` left, `[ page ]` right) above the title.
- **Game module** (`.hud-game-module`): sunk fill, hairline border, 3px primary left bar at 70%, a head row
  tinted 4% with a hairline underneath, 1rem body. Also used for the How to use steps.
- **Collapse** (`.hud-collapse`): a native `<details>`/`<summary>` disclosure with a mono uppercase title and a
  primary `+`/`−`; content opens to a dashed top rule.
- **Alert** (`.hud-alert`): border and 8% tint in the semantic color, text forced back to `base-content` in the
  body sans (alerts are sentences people read), icon on the left.

### Inputs

- **Terminal input** (`.hud-input` in `.hud-input-wrap`): sunk fill, 15% hairline, a primary `>` prompt
  pseudo-element, primary caret. Focus swaps to a primary border, soft glow, and `base-100` fill; the default
  outline is removed in favor of that border and glow.
- **Checkbox:** square, 2px corners, 35% border; checked fills primary with a glow and a drawn check mark (a
  `✕` read as "off" beside a checked label). Focus is a 2px primary outline.
- **Slider** (`.hud-slider`): flat 0.25rem track, a sharp 0.875 by 1.25rem primary thumb with glow, and mono
  tick labels below.
- **Dropdown list:** absolute, `base-100`, 18% hairline, popover shadow, mono items that tint 10% primary on
  hover or keyboard highlight.

### Navigation

- **Navbar:** fixed, translucent `base-100` with blur, hairline bottom, no shadow. Wordmark `ESPORTS/CAL` in
  mono primary with a dimmed slash. Links are mono uppercase at 0.75rem, 0.14em tracking; hover tints 10%
  primary and turns text primary. Below 1024px they move into a hamburger dropdown.
- **Footer:** `base-200`, mono uppercase at 0.6875rem; links gain a dashed primary underline on hover.
- **Tune drawer** (`.hud-drawer`): right-side sheet, `min(28rem, 100vw)`, 3px primary left bar, slides in over
  0.22s with a blurred 50% black backdrop; the close button turns secondary red on hover.

### Match row (signature)

The broadcast lower-third. A `base-100` row with a 10% hairline and the 3px glowing game-accent bar on the
left. Columns: a game pill (accent-tinted, logo on a plate), the matchup (team right-aligned, `VS` in label
type, team left-aligned), time (date at 60%, hour in bold), the status chip, and a chevron. A team without
artwork shows its acronym as a monogram tile; an undecided team shows an empty dashed tile. The chevron is the
row's disclosure `<button>`, stretched over the row so a click anywhere toggles it. Hover tints the
border toward the game accent. Live rows pulse their bar; finished, cancelled, and forfeit rows drop the bar to
55%. Expanding (chevron rotates 180° and turns accent) reveals a detail panel with the same left bar at 60%
and a grid of label/value cells. A dashed meta row can span the bottom.

### Calendar grid (signature)

A month of cells drawn by 1px gaps over a hairline field, with a mono week-number column. Day numbers sit top
right; today is marked by a primary number and a 2px inset primary ring at 60%. Out-of-month cells sink and dim
to 35%. Event chips are tiny mono rows with a 2px game-accent left border on a 12% accent tint; finished items
fade, cancelled ones strike through, overflow becomes an italic `+N more`. Clicking a day opens a centered
modal over a 65% black, 4px-blur backdrop.

## Do's and Don'ts

### Do:

- **Do** use the theme role variables (`--color-primary`, `--color-base-100`, ...) in code so both themes stay
  correct; never hard-code one theme's hex.
- **Do** mark ownership with the 3px left bar in `--game-accent`, and add a `[data-game-slug]` accent rule when
  a new game ships.
- **Do** draw lines as `color-mix(in oklch, var(--color-base-content) N%, transparent)` with N between 10 and 20.
- **Do** keep corners at 2px (`0.125rem`), 4px only for page cards and dialogs.
- **Do** set labels, controls, data, and headings in JetBrains Mono uppercase with positive tracking, and prose
  in IBM Plex Sans.
- **Do** show match state only through the fixed status chip colors.
- **Do** put team, league, and game logos on the `#e8edf2` plate in Night Ops.
- **Do** give every interactive element a visible 2px `:focus-visible` outline in the primary (or game accent).

### Don't:

- **Don't** build generic SaaS surfaces: no rounded cards floating on soft drop shadows, no pastel gradients.
- **Don't** add hover-lift to cards, rows, or modules. The only lifts are the 1px on game chips and the Tune
  button.
- **Don't** put a shadow on anything in the page flow; shadows are for drawers, dropdowns, dialogs, toasts, and
  tooltips.
- **Don't** spread glow across large surfaces at rest.
- **Don't** set paragraphs in mono or in uppercase.
- **Don't** use a game accent as a call to action, or the primary to mean a game.
- **Don't** round corners past 4px, except the game-chip pill.
