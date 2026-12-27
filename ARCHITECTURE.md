# SweetEscape Music Player Architecture

This document explains the structure and main components of **SweetEscape Music Player**, so contributors can understand how the project works and where to start.

---

## 📁 Project Files

- **index.html**  
  Main HTML layout for the player. Contains the player UI, playlist, lyric section, control buttons, and discovery system.

- **style.css**  
  Feature stylesheet: layout, per-component styling, and responsive rules.

- **ui-system.css**  
  The UI design system. Loaded after `style.css` so it is authoritative for shared chrome. See "UI Design System" below.

- **script.js**  
  Contains the **single class** `AdvancedMusicPlayer`, which controls all functionality (see below).

- **public/changelog.md**  
  Contains version history, feature updates, and roadmap information.

- **favicon.svg**  
  Icon displayed in the browser tab.

- **lite.html**, **lite.js**, **lite.css**  
  SweetEscape Lite at `/lite`: one small `LitePlayer` class that opens `MusicPlayerDB`
  read-only, lists the songs that have a `localFileHandle`, and plays them with a single
  `<audio>` element. It reuses `style.css` and `ui-system.css` so it looks like the app,
  never writes to the database, and is precached by `sw.js` so it opens offline.

- **scripts/**  
  Repo tooling, not shipped to the browser: `codemap.js` regenerates `CODEMAP.md`,
  `audit-css.js` reports unused selectors, `dev-server.js` serves `public/` locally, and
  `update-billboard.js` is run by a GitHub Action to refresh the YouTube links for the Hot 100 in Supabase.

- **api/**  
  Vercel serverless functions: `youtube`, `deezer`, `lyrics`, `shazam`, `download`,
  `count` and `song/[videoId]` (which renders the Open Graph share page).

---

## 🎨 UI Design System (`public/ui-system.css`)

Every dialog in the app renders through one system. `ui-system.css` loads after
`style.css`, so where the two disagree the system wins.

The file has four layers, in order:

1. **Tokens** — `:root` custom properties (`--ui-*`): radii, spacing, type scale,
   surfaces, shadows, overlay, modal padding and widths, control heights, motion,
   z-index. Change a value here and every dialog follows.
2. **Primitives** — the canonical classes. Build new UI out of these:
   - `.ui-overlay` + `.ui-modal` (`--sm` 420 / `--md` 560 / `--lg` 720 / `--xl` 900 / `--2xl` 1080 / `--full`)
   - `.ui-modal__header` > `.ui-modal__title` (+ `.ui-modal__subtitle`, `.ui-modal__header-actions`) + `.ui-modal__close`
   - `.ui-modal__body` (`--stack` for a vertical gap), `.ui-modal__footer`
   - `.ui-btn` (`--primary` / `--ghost` / `--danger` / `--sm` / `--block`), `.ui-icon-btn`
   - `.ui-input`, `.ui-select`, `.ui-textarea`
   - `.ui-card`, `.ui-chip`, `.ui-tabs` / `.ui-tab`, `.ui-section-label`, `.ui-empty`, `.ui-scroll`
3. **Adoption map** — maps the older per-feature class names (`.settings-modal-*`,
   `.dl-*`, `.sz-*`, `.ls-*`, `.discord-modal-*`, …) onto the
   same declarations, so legacy markup looks identical without being rewritten. To
   retire a legacy prefix, add the primitive classes to its markup and delete its
   entry here.
4. **Responsive + reduced motion** — one breakpoint at 768px that retunes the tokens.

### Sizing and the app shell

- Everything is sized in `rem`; only borders, outlines, shadows and blurs stay in px. `html` sets
  `font-size: clamp(100%, calc(30% + min(0.7778vw, 1.4vh)), 150%)` in `style.css`: the browser's default size up to
  about 1440×800, then growing with the smaller of width and height to 1.5× at 2560×1440. Mixing `%` with viewport
  units and keeping the maximum within 2.5× the minimum keeps browser zoom able to double text (WCAG 1.4.4).
  `:where(button, input, select, textarea)` gets `0.8333333rem`, the 13.33px browsers give form controls, so they
  scale too.
- JS never `parseFloat`s a length out of CSS. A custom property JS reads is registered with `@property` as a
  `<length>` (`--lib-gap`, `--lib-chip`, `--lib-cover-min`, `--lib-cover-max`), so `getComputedStyle` returns px;
  otherwise measure the element. A px threshold in JS is written in rem and multiplied by `_rootFontSize()`.
- `.app-container` is a full-height flex column (`height: 100dvh`, at most `120rem` wide) with `--shell-gutter` at
  the sides (1.25rem, then `clamp(2.5rem, 3vw, 4.375rem)` from 901px) and `--control-bar-inset` + 1rem at the bottom.
  `--control-bar-inset` is the bar's measured height, 0 while it is hidden, kept by `watchControlBarInset`.
  `.main-container`, `.player-area`, `.tab-content`, the panes and the managers are flex, so `#songLibrary` and
  `#playlistContainer` fill down to the bar. Never size a region with `100vh - N`. The Lyrics pane scrolls itself;
  `.lyrics-display` fills it.
- In glass mode every float (modals, menus, the speed options, toasts, the queue) is a **window** onto the background: it
  paints the backdrop itself with `background-attachment: fixed`, so the app under it vanishes and only the picture shows,
  while everything outside it is untouched. Overlays behind dialogs are transparent and nothing blurs. No observer runs.
  A fixed background breaks on a transformed element, so glass floats get `transform: none` and fade in with
  `uiOverlayIn`; centre one with insets and `margin-inline: auto`, never `translate(-50%)`.
- `#nowplaying` is a size container (`np`): the cover is `min(70cqh, 44cqw, 34rem)` beside the controls, or sits above them
  when the pane is portrait or under 34rem wide. Its buttons are `ui-btn` ghosts with a primary play button; loop and
  autoplay show a dot when on. The cover and the bar's cover use `_customArt` (the song's own art) before YouTube's.
- Music Explorer is `clamp(17.5rem, 18vw, 24rem)` wide and, when fitted, stretches to the shell's height;
  `_fitExplorer` only hides what overflows.
- From 901px the control bar is a grid: song info, the transport buttons over the progress bar, then volume.
  `controls-left` / `controls-center` / `controls-right` only align the transport buttons inside the middle column;
  the song stays on the left and the volume on the right. Narrower screens keep the stacked bar.
  Anything placed relative to the bar (fullscreen video, side panel) uses `--control-bar-inset`. Settings, Toolbar sets the
  alignment through `setControlsLayout`, saved as `controlsLayout` in localStorage.
  `setControlBarVisible` is the only place that hides or shows the bar (the H key, dragging `#barGrip` down,
  `#barTab`). While it is hidden, `_watchBarTab` listens for the pointer near the bottom edge to reveal the tab, and
  stops listening once the bar is back.

### Conventions

- Overlays are shown with `display: flex` (inline style or an existing `.active` class).
  Never `display: block` — the overlay centres
  its modal with flex.
- Icons are Font Awesome 6 with an explicit style prefix (`fas` / `far` / `fab`).
  Close buttons are `<i class="fas fa-times">`; titles take one accent-coloured icon.
- JS-built dialogs use the `UI` factory at the top of `script.js`:
  `UI.modal({ title, icon, size, className, bodyClassName, dismissible, onClose })` returns
  `{ overlay, shell, header, heading, body, footer, close, addFooter, open }`, and
  `UI.button(label, { variant, size, icon, block, onClick })` builds a `.ui-btn`.
  Prefer these over hand-rolling `document.createElement` chains and inline styles.
- The Close Window keybind (`closeDialog`, Esc by default) clears notifications (`dismissNotifications`)
  and closes the topmost visible `.ui-overlay` through its `.ui-modal__close`, or a layer registered
  with `addDismissLayer(el, close)`. Dialogs do not listen for Escape themselves.
- Library downloads report in one `.dl-card` (`createDownloadCard`), not in notifications. `downloadStage(item)` turns a
  `dlQueue` item into its stage, wording and real percentage for both the card and the Downloads queue; `value` is `null`
  when no real number exists, and `paintProgress` then shows an indeterminate `.ui-progress`. Call `renderQueue` on a
  stage change and `tick` for bytes: it repaints text and widths in place, at most every 120 ms. The card is hidden while
  the Downloads dialog is open, and `placeNotifications` keeps it below the toolbar and any centred float, with
  notifications below it. The Close Window key hides it only when no other layer or notification is left to close
  (`hideDownloadCard`), so it is not a dismiss layer.
- `showNotification(message, type)` (and `showQueueNotification`, which calls it) prepends to `.notification-stack`, a
  `role="status"` container at the top right: newest first, about 3 s each, at most `MAX_NOTIFICATIONS`, repeats included.
  It never takes clicks. `placeNotifications` keeps it below the toolbar (`--float-top`, 1.25rem when the toolbar is
  hidden) and below any centred float that reaches it (`.update-toast`, `.undo-toast`, `.paste-card`), which also use
  `--float-top` on windows up to 90rem wide. Add the selector of a new float at the top of the screen to `TOP_FLOATS` and
  pass the element to `watchTopFloat(el)`, which moves the stack when it resizes or is removed; never position a notification by hand.
- Keyboard shortcuts: `KEYBIND_ACTIONS` (id → group, label, default binds, repeats) and `KEYBIND_VALUES`
  (actions that carry a value, such as Set volume to) are the single source of truth; the settings panel
  is rendered from them. A bind is a string of space-separated steps, each `Ctrl+Alt+Shift+Meta+` then
  a `KeyboardEvent.code` (`Space`, `Ctrl+KeyK`, `KeyG KeyT`). `_buildKeyIndex` turns them into one
  `Map` plus a prefix `Set`, so a key press is two lookups. Saved as the `keybinds` row of the `settings`
  store. Database version 3 moved them there from the old `userSettings` store and deleted that store
  (`_keybindsFromRows` also converts the old one-key-per-action format); backups and share links that
  still carry `userSettings` rows or `k` are converted when imported. Add a new action to
  `KEYBIND_ACTIONS` and a `case` in `runKeybind`; existing users get its default unless the key is taken.
- Library home: `LIBRARY_SECTIONS` (id → name, icon, styles, orders, empty text), `LIBRARY_LOOK` (the page-wide
  options: size, shape, corners, frame, headings, captions, spacing, each with a fallback), `LIBRARY_ROWS` and
  `LIBRARY_PRESETS` define every look; `LIBRARY_STYLE_ALIASES` maps the old `strip`/`shelf`/`tiles` styles. The
  `libraryLayout` setting is `{ size, shape, corners, frame, headings, captions, spacing, sections: [{ id, show, style,
  order, rows, title }] }` and always passes through `_normalizeLibraryLayout`, which share links reuse; it appends any
  missing section hidden and fills missing look keys from their fallback. `renderLibraryView` puts one
  `look-<key>-<value>` class per look key on `.compact-library-view`, where the `--lib-*` variables (tile and chip size,
  gap, radius, ratio) are set, then builds the shown sections in order through `_buildLibrarySection`. While `libraryEditing`
  is on (`customizeLibrary` / `finishLibraryEditing`) the page renders normally, minus the Customize button and tip,
  and `_renderLibraryPanel` draws a floating `.library-panel` on `document.body` (a `.float-panel`: `_openFloatPanel`,
  `_buildFloatPanelHead`, `_placeFloatPanel` and `_dragFloatPanel` are shared with the Theme & background panel, where
  `openThemeEditor` moves the real `#themeEditor` controls out of Settings and `closeThemeEditor` puts them back; colour
  pickers preview on `input` through `previewCustomTheme` and save on `change`; draggable by its head, placed over
  the Music Explorer column at first, a bottom sheet under 700px) whose edits re-render the page through
  `_commitLibraryEdit`; `_spotlightLibrarySection` outlines the section under the pointer. Each section is a `_buildLibraryShell` (`.lib-sec`) filled by `_fillLibraryBody` as a `.lib-row`
  scroller or a `.lib-grid` of `.playlist-shelf-tile`s, or a `.lib-list` of `.lib-chip`s. `_startLibraryRender` keeps
  one ResizeObserver per view: `_measureLibraryColumns` sizes covers by area rather than by pixels (each Covers
  option is a `--lib-share` of the library pane's height, clamped to `--lib-cover-min` / `--lib-cover-max`) and sets
  `--lib-cols` / `--lib-chip-cols` once for the page so every grid lines up, then each section's fill re-runs (fixed
  rows first, then Fill the page). When Fill the page would get fewer than `LIBRARY_FIT_ROWS` rows (3 for a list, 2
  for a grid), `_fitLibraryCovers` adds columns until it fits or the covers reach their minimum, settling for the
  most rows that fit at that size. When fewer rows fit than it planned, it gives columns back so the rows that do fit
  get bigger covers, never past the area model's own size. It never makes the page scroll to reach the target. Song cards (`.lib-chip`)
  scale by `--lib-chip-zoom`: the pane's height in rem over `LIBRARY_CHIP_PANE`, between 1 and 1.5. Everything renders
  in pages behind an IntersectionObserver sentinel. Settings, Library and the welcome dialog only offer the presets.
  The Playlists tab uses the same engine: `PAGES` describes both pages (tab, setting, sections, presets, fallback) and
  `this.pages.library` / `this.pages.playlists` hold each one's layout, render state and whether it is being edited.
  Section ids are unique across pages (`pl*` on Playlists), so `_sectionPage(id)` finds the page of a section. The
  playlists page is drawn by `renderPlaylists()` and stored in `playlistsLayout`.
  A new section needs an entry in `LIBRARY_SECTIONS` or `PLAYLIST_SECTIONS` and a builder in `_buildLibrarySection`; presets list only
  what they show. A new look option needs an entry in `LIBRARY_LOOK` and `.look-<key>-<value>` rules for both
  `.compact-library-view` and the preset thumbnails' `.library-sketch`.
- No comments in source files; naming and this document carry the intent.

### Library search

- `filterLibrarySongs()` draws the library matches and calls `_requestSearchHints()`, which asks `/api/deezer` for songs and artists after a
  pause. `this.searchHints` holds the state for one search term. Its `host` element is the last child of `#songLibrary`, below the
  virtual list, so every redraw goes through `_placeSearchHints()`. With an artist open (`state.artist`) it replaces the matches.
- While a new term loads, the last suggestions stay on screen (`state.held`) and rows that come back keep their cover element, so
  typing does not flicker. Finished terms are kept in `_searchHintCache`.
- Order: library songs, then suggestions, then YouTube. Enter follows the same order (`submitLibrarySearch()`).
- A song picked from Deezer searches YouTube for its title and artist plus `"topic"`, which finds official uploads, and without it
  if that finds nothing. Anything the user typed is searched as typed, never with `"topic"`.
- The `searchSuggestions` setting turns suggestions off. Offline mode does too: `_searchHintsAvailable()` is the one check.

### Mixes

- The mix maker ("Make a mix" on screen) is the `#mixLab` section (code and CSS keep the `mixLab` / `mix-lab` names). `openMixMaker()`
  sets `.is-mixing` on `.playlist-manager`, which shows `#mixView` and hides the rest of the Playlists tab.
- A mix is a normal playlist record with `mixLab: true`, `seeds` (what it is built from), `at` (where it resumes), `past`
  (keys of songs that dropped off) and `mixPaused`. Its songs carry a `mixKey` and have no `videoId` until they are about
  to play (`resolveMixLabTrack`, one lookup per song, to save YouTube quota), so code that reads playlist songs must
  allow a missing `videoId`; use `_entryKey(entry)` to compare entries.
- `prepareMixLabAhead()` refills when three songs are left. `_findMixTracks()` asks for the seeds again, then follows
  artists from the last 30 songs, then allows songs that already dropped off. `_continueMix()` handles reaching the
  end: it waits for a refill and starts over if there is none. `_trimMix()` keeps a mix near `MIX_LENGTH` songs by
  dropping ones played more than `MIX_KEEP_PLAYED` songs ago, except songs in the library or added by hand.

### Billboard Hot 100

- `loadHot100()` is the only place that asks for the chart (`/api/deezer?type=hot100`). It keeps the last chart in
  `localStorage.hot100Chart` (not in backups), asks again after 6 hours, waits 5 minutes after a failure and never asks offline.
- `_hot100Mode()` is `ready`, `loading`, `failed` or `offline`. In the last two, `_hot100StandIn()` names the section that
  takes the chart's place in the explorer (setting `hot100OfflineSection`). Read a section's real count with `_explorerLimit(key)`.
- `openHot100()` sets `.is-charting` on `.playlist-manager`, which shows `#chartView`. Rows reuse the `mix-lab-row` styles.
- Playing uses an unsaved playlist with a `chartDate`; the saved copy carries the same `chartDate`. It is not a mix. Entries can
  have no `videoId`: `_lookUpNextSong()` and `_playAfterLookup()` find it for any playlist, mixes included.

### Adding a new dialog

```js
const dialog = UI.modal({ title: 'My Dialog', icon: 'fa-star', size: 'md' });
dialog.body.append(/* content */);
dialog.addFooter(UI.button('Save', { variant: 'primary', onClick: save }));
dialog.open();
```

Nothing else is needed — chrome, motion, scrollbars, theming and the mobile
breakpoint all come from the system.

---

## 🪟 Appearance System (surface style + backdrop)

Colour theme and *surface style* are two independent axes on `<html>`:

| Attribute | Values | Set by |
|---|---|---|
| `data-theme` | `light` / `dark` / `custom` | the existing theme code |
| `data-surface` | `solid` / `glass` | `applyAppearance()` |
| `data-app-bg` | `on` / `off` | `applyAppearance()` |
| `data-battery` | space-separated battery saver features in force | `applyBatterySaver()` |
| `data-window-idle` | present while another window is in front | `syncWindowFocus()` |

Every theme block defines `--bg-primary-base`, `--bg-secondary-base` and
`--border-color-base` as raw colours, then `:root` derives `--bg-primary`,
`--bg-secondary` and `--border-color` from them. In solid mode the derived token
equals its base, so the app looks exactly as it did before. `[data-surface="glass"]`
in `ui-system.css` re-derives the same three tokens through `color-mix()` at
`--glass-tint`, which makes all ~180 rules that paint a surface translucent at once —
no per-rule edits.

Glass has exactly **four levels**, and every surface belongs to one. Do not invent a
fifth or hand-tune a single component — that is what made it look incoherent before.

| Level | What | Treatment |
|---|---|---|
| Region | `body`, `.app-container`, `.tab-content`, `.np-view` | fully transparent: no background, border, ring or blur |
| Card | song items, `#additionalDetails`, `.playlist-sidebar`, `.np-left`, `.now-playing`, shelves, `.setting-group` | **the** material: `--bg-secondary` + `--glass-blur` + 1px `--glass-edge` + radius |
| Control | `.ui-btn`, `.ui-input`, `.tab`, transport buttons | `--bg-primary` chip + 10px blur + edge |
| Float | modals, dropdowns, popovers | a window: the backdrop painted fixed, the card tint over it, edge, no blur and no outer shadow |

Regions are transparent so **cards are the thing you see**. A card never sits on another
card's material.

Two hard rules keep this from degrading:

1. **Never give a surface to something that paints nothing in solid mode.** Plenty of
   wrappers are invisible by design (`#songLibrary`, `.qv2-row` at rest). Turning glass on
   must not conjure a box around them - that is added opacity carrying no information.
2. **A card never sits on another card's material.** Translucent tints multiply, so a card
   inside a card inside a panel reads as opaque wherever the slider sits. One mechanical
   rule de-escalates it: `:is(<cards+floats>) :is(<cards>):not(:hover)` drops the fill and
   blur of any nested card and keeps only its edge ring. `:hover` is excluded so hover
   feedback still works. Add a selector to the card list and nesting is handled; there is
   nothing per-component to tune.

`--glass-tint` is the card opacity directly: the slider value is what a card renders at,
with no per-tier multiplier. Controls share it and only clamp up to
`--glass-control-floor` (24%). Floats sit on the bare backdrop like cards do, so they use the
card tint and its legibility floor. Thumbnail frames
inside a card de-escalate like nested cards do, so an image well never doubles the tint.

A control that paints a surface must also carry the control blur (`min(10px, --glass-blur)`, so
a Blur of 0 means none; floats set `--glass-blur: 0px` and `--glass-sat: 100%` for what is inside them). Without
`backdrop-filter` it loses the `saturate()` too, so it reads as a different colour
beside its neighbours even at an identical tint - that is what set the library
toolbar apart from the tab bar. Controls that paint *nothing* must not get the blur:
`backdrop-filter` on a transparent element still blurs, which turns an invisible
wrapper into a visible smudge. The slider stores `--glass-tint`
(opacity) but is presented inverted as **Transparency**, which is how people read it.

`style.css` assigns `--bg-primary` and `--bg-secondary` to peer components more or less
arbitrarily (`#additionalDetails` and `.song-item` take primary; `.playlist-sidebar` and
`.playlists-shelf` take secondary). Solid mode hides that because the two colours are
close; glass exposed it as random shades. So in glass mode **both tokens derive from
`--bg-secondary-base`**, and `--bg-primary` becomes *lighter* (`--glass-sunken-ratio`),
never darker — nested glass lifts, it does not dig a hole. Whichever token a component
happened to pick, peers now land in the same hue family.

`.app-container` and `body` go fully transparent in glass mode and `<html>` carries the
solid ground colour, so text never sits on nothing. Edges use
`box-shadow: inset 0 0 0 1px` rather than a real `border` so turning glass on never
shifts layout.

The backdrop is `#appBackdrop` (z-index `-3`, below the visualizer at `-1`) with an
`.app-backdrop__image` layer (user image or built-in gradient) and an `.app-backdrop__scrim` layer
(theme colour at `--app-bg-dim`). With no picture it is the plain Background colour. Background blur is
baked into a canvas copy (`renderBlurredBackground`), not a CSS `filter`, so the floats' fixed copy of
`--app-bg-image` matches pixel for pixel. Album art is exposed the same way as `--app-art-image` and
`--app-art-aspect`; the floats match it at the drift's starting position.

State lives in `this.appearance` and one IndexedDB `settings` row per key
(`surfaceStyle`, `glassTint`, `glassBlur`, `glassSat`, `backgroundKind`,
`backgroundGradient`, `backgroundFit`, `backgroundDim`, `backgroundBlur`, plus the
uploaded image as a `Blob` under `backgroundBlob`). `initializeAppearance()` restores it
on boot; `updateAppearance(changes)` applies, re-renders and persists. Slider drags apply
live and debounce the write by 250ms.

Fallbacks: `@supports not (backdrop-filter)` and `prefers-reduced-transparency: reduce`
both raise `--glass-tint` to near-opaque so the app stays readable.

Battery saver never writes to these settings. It overrides them where they are read:
`isGlassSurface()`, `isVisualizerShown()` and `batteryActive(key)` decide what runs, and
`data-battery` on `<html>` drives the CSS-only parts (still animations, dim). Switching it
off therefore restores the exact previous state. Its own state is one `batterySaver` row.
With `batterySaver.auto`, `watchCharging()` follows `navigator.getBattery()` (Chromium only)
and only acts on a change, so the toolbar button holds until the next plug or unplug.

Resting while another window is in front is not part of battery saver: `syncWindowFocus()` always does it, by stopping the
visualizer loop (`windowIdle`) and pausing the drifting album art (`data-window-idle`).

While the tab is hidden or minimised, only playback and its logic run (queue, statistics, tab title, media controls,
Discord). A method that only draws starts with `if (this._waitUntilSeen('method')) return;`: hidden, it is noted instead of
run, and `_catchUpAfterUnseen()` calls each noted method once when the tab is seen again. Never read player state back from
the page, because the page may be behind. An open miniplayer counts as seen. The visualizer canvas is freed while hidden.

---

## 🖼️ Artwork caches

YouTube covers live in two Cache Storage caches, both keyed by the plain
`https://i.ytimg.com/vi/ID/SIZE.jpg` URL:

| Cache | Filled by | Limit |
|---|---|---|
| `se-thumbs-v1` | `sw.js`, with whatever the page happens to show | 3000 entries, oldest dropped first |
| `se-artwork-v1` | `saveArtwork()` in `script.js`, from the Cache everything button | none; songs that left the library and playlists are dropped on the next press |

The page writes `se-artwork-v1` itself, so it works whichever version of the worker is active, and it
catches `QuotaExceededError` where it can tell the user. Its requests carry `?se-save=2`, which the worker
answers from the network without keeping a copy (an older worker keeps one in `se-thumbs-v1`, which is
harmless: the trim removes duplicates first). Saving stops while 50 MB, or a tenth of the quota if that is
less, is still free, so the library always has room to save.

Every song gets `mqdefault`, the size lists ask for. With Highest quality artwork on (`cacheBestArtwork` in
the `settings` store, a `DEVICE_KEYS` entry so share links never carry it) it also gets the first of
`maxresdefault`, `sddefault` and `hqdefault` that exists. The small copy stays because lists would otherwise
decode a 1280 × 720 picture for a thumbnail, or show the black bars of the 4:3 sizes. Nothing but
`mqdefault` and that best size is ever put in `se-artwork-v1`, so finding `sddefault` or `hqdefault` there
means there is no larger one: the worker answers a `maxresdefault` request with it (and a `default` request with the saved `mqdefault`), and a second press skips
the song. Keep that rule if you add another writer. YouTube answers 404 with a small grey picture for a
missing size; that means "try the next size", while any other failure counts the song as failed.

---

## 🧭 Guide Mode and Docs Pages

Three layers, each loaded only by the people who need it:

| Layer | Files | Loaded when |
|---|---|---|
| Docs pages | `introduction.html`, `tutorial.html`, `learn/learn.css`, `learn/shots/` | Someone visits `/introduction` or `/tutorial` (plain HTML, readable without JavaScript, so crawlers see everything) |
| Guide runtime | `guide/guide.js`, `guide/guide.css` | First Alt+Shift+G (or `/?guide`) in a session, via `import()` |
| Guide content | `guide/guide.json` | Every time guide mode opens, fetched with `cache: 'no-store'` |

The player itself only knows two methods: `setupGuideHotkey()` registers the key and the `?guide`
parameter, and `openGuide()` imports the module and calls `start(player)`. The module talks back to
the player only through existing public methods (`switchTab`, `showQueueOverlay`, `showSidebar`,
`hideSidebar`), and undoes anything it opened when it closes.

`guide.json` holds *spots*: a CSS selector plus what to say about it. The tour walks the ids listed
in `tour`. Point and ask uses every spot with a target and picks the deepest one under the pointer,
so a specific spot (`#nextBtn`) wins over a general one (`.player-controls`). The tour swallows
clicks and keyboard shortcuts so stepping through it never changes anything. Point and ask lets
mouse clicks and keys through, so the player stays usable while it explains things, and only
retargets after the pointer rests for 140ms so the card can be reached. Touch has no hover, so
the first tap on a control explains it and the second tap uses it.

## 🧩 Core Architecture

**The entire project revolves around a single class: `AdvancedMusicPlayer`.**  

Everything—player functionality, playlists, lyrics, discovery system, IndexedDB storage, YouTube integration, visualizer, hotkeys, UI initialization—is encapsulated in this class.  

### Key Points:

- **Single Responsibility Container**: All logic, state, and UI management are centralized in one place.  
- **Easy to Track**: Contributors only need to understand `AdvancedMusicPlayer` to work on any feature.  
- **Initialization Flow**:
  - `_initialize()` sets up IndexedDB, loads libraries, playlists, settings, recently played songs, discovery settings, and keybinds.  
  - `initializeElements()` maps DOM elements for easy access.  
  - `_syncInitialUI()` synchronizes UI toggle states, visualizer, and library display.  
  - `_setupComponents()` sets up YouTube player, queue, event listeners, playlist sidebar, theme, autoplay, keyboard controls, lyrics tab, visualizer, changelog modal, and library results delegation.  

- **All Methods Inside the Class**: Methods for playback, queue, playlist management, lyrics, visualizer, hotkeys, theme, cleanup, and state persistence are all defined inside `AdvancedMusicPlayer`.  
- **No Other Classes**: There are no additional classes or modules in the project. All functionality is accessed via a single instance of this class.

**Implication for Contributors**:  
To add features, fix bugs, or improve performance, you only need to work within `AdvancedMusicPlayer`. Understanding this class is equivalent to understanding the entire project.

---

## ⚡ Component Overview

| Component                  | Responsible For                                                                 |
|-----------------------------|-------------------------------------------------------------------------------|
| IndexedDB (`MusicPlayerDB`) | Storing playlists, songs, settings, recently played tracks                     |
| UI Elements                 | Inputs, buttons, toggle switches, playlist sidebar, lyrics, visualizer        |
| YouTube Player              | Embedded video playback, search results, discovery system                     |
| Event Listeners             | Keyboard shortcuts, click events, playlist interactions                        |
| Visualizer                  | Animations synced with song playback                                           |

---

## 📝 Major Responsibilities of `AdvancedMusicPlayer`

### Initialization
- `_initialize()`
- `_handleInitializationError(error)`

### Database
- `initDatabase()` — Opens/creates IndexedDB object stores:
  - `songLibrary`
  - `playlists`
  - `settings`
  - `recentlyPlayed`
  - `listeningStats`

### UI
- `initializeElements()` — Maps DOM elements  
- `_syncInitialUI()` — Syncs toggle states, visualizer, and library display  
- `_setupComponents()` — Sets up YouTube player, queue, event listeners, playlist sidebar, theme, autoplay, keyboard controls, lyrics tab, visualizer, changelog modal, and library results delegation

### State Management
- `cleanup()`, `saveCurrentState()`, `clearTimersAndIntervals()`, `cleanupYouTubePlayer()`  
- `restorePageAppearance()`, `disconnectObservers()`, `removeDynamicEventListeners()`, `gracefulDatabaseClose()`

### Other Systems
- Playback / Queue — Handling current song, queue, loop, shuffle  
- Playlist Management — Adding/removing songs, saving playlists  
- Library & Discovery — Loading and sorting the song library, discovery suggestions  
- Visualizer / Themes — Managing UI animations, colors, and visualizer display  
- Hotkeys & Keyboard Controls — Mapping keys to player actions  
- Lyrics & Additional Details — Displaying and syncing lyrics, rendering extra song info  

---

## 📌 Notes for Contributors

- All functionality is in **`AdvancedMusicPlayer`**; focus on this file for major changes.  
- Use `initializeElements()` and `_setupComponents()` to add new UI features.  
- IndexedDB-related methods handle all persistent storage; check `initDatabase()`.  
- For performance-sensitive changes, review methods that load libraries or playlists in parallel.  
- See `CODEMAP.md` for the generated method index, `public/changelog.md` for version
  history, and `CLAUDE.md` for the house rules and the verification workflow.

## API caching and quota

The YouTube key rotation pool is large and in practice never runs dry, so be generous with YouTube
usage (its rate limit only stops runaway scripts). Repeats are still served from Vercel's edge:

- `api/youtube.js`, `api/deezer.js` and `api/lyrics.js` set `s-maxage` on successful
  responses only. Errors, quota failures and Deezer's `artist_radio` (random on purpose, it
  powers the mix maker's Different songs) are never cached. Keep that split when adding a type.
- `/api/deezer?type=hot100` returns the Billboard chart (`api/_lib/hot-100.js`): date and places from the published chart,
  YouTube ids from the Supabase table. A song without a link yet has `videoId: null`, and then the answer is cached for
  15 minutes instead of 3 hours. It shares `deezer.js` because `api/` already holds 12 functions, the most a Vercel
  Hobby deployment allows: add new endpoints to an existing file.
- `api/lyrics.js` tries LRCLIB (free, often timed; first by the full title with only noise like "(Official Video)" removed, then by exact duration, and a words-only match is swapped for a timed record of the same song within 3 s and with no extra Remix/Live-style words; sends the `Lrclib-App-Id` header from `api/_lib/lrclib.js`; the client adds `v=2` so answers cached before that logic are skipped), then the RapidAPI services in quota order (Musixmatch scraper,
  Genius22, Genius Song Lyrics, lyrics.ovh, Musixmatch Song Lyrics), all inside an 8.5 s budget. One
  `RAPIDAPI_KEY_n` works for every RapidAPI service; a key that answers 401/403/429 is benched per host for an
  hour, a provider that errors or times out is benched for five minutes. A 404 is edge-cached only when every
  provider answered "not found". `cleanLyrics()` drops Genius section tags like `[Chorus]`.
- Every lyrics lookup goes through `fetchLyrics()`, which checks `lyricsNetworkBlock()` first: with Offline songs
  only on (or the browser offline) it sends nothing and says why.
- The edge cache keys on the full URL, so a cacheable request must be deterministic.
  YouTube calls take their first key from `youtubeKeyIndexFor(query, attempt)` (a hash of
  the query) and only randomise retries. Never put `Math.random()` or a timestamp in a
  cacheable API URL.
- A key that answers 403 goes into `exhaustedYouTubeKeys` and is skipped for the session.
- Third-party scripts are pinned to exact versions and an exact file (`@supabase/supabase-js@2.118.0/dist/umd/supabase.js`,
  `pako@2.1.0/dist/pako.min.js`) with a Subresource Integrity hash. `loadScriptOnce()` refuses a remote
  URL that has no entry in `SCRIPT_INTEGRITY`; static `<script>`/`<link>` tags to a CDN carry
  `integrity` + `crossorigin="anonymous"`. Hash with
  `curl -sL URL | openssl dgst -sha384 -binary | openssl base64 -A`. GitHub Actions are pinned to a
  commit SHA, never a tag.
- `api/youtube`, `deezer`, `lyrics`, `lrclib`, `shazam`, `download` and `count` call `rateLimit(req, res, name)`
  from `api/_lib/rate-limit.js` before going upstream. Limits per IP live in `RULES`: an in-memory
  token bucket per instance (zero latency) plus, for the RapidAPI-backed ones, an hourly counter in the
  `VISITOR_KV` Upstash store that fails open after 400 ms. Edge-cached hits never reach the function, so
  only misses count. Limits are set well above what a person can click, including bulk downloads; a
  limited reply is `429 { error: 'rate_limited', retryAfter }` with `Retry-After`, and the download queue
  waits and retries on it instead of failing. Keep new limits that generous.
- Access codes lift every limit. They live only in the `RATE_LIMIT_BYPASS_CODES` env var (comma-separated,
  24+ characters, compared as SHA-256; remove one to revoke it). The client keeps the code in localStorage
  `accessCode` (deliberately not in `BACKUP_LOCAL_KEYS` or the `settings` store, so backups and share
  links never carry it) and sends it as `X-SweetEscape-Access`. Call rate-limited endpoints through
  `this.apiFetch()`, not `fetch()`. `/api/access` checks a code and is itself limited.
