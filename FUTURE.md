# Future work

Ideas that are worth doing but not started. Remove an entry when it ships.

## Draw only the visible rows in "Show all"

**Why:** opening "Show all" under "From your library" builds a row for every song at once. With 1,000 songs
that took the page from about 100 MB to 198 MB, and from 4,433 to 52,601 DOM nodes (v90.15.0, median of 3 runs).
Drawing only the rows on screen could save most of that, up to about 100 MB.

**Where:** `public/script.js`

- `_toggleLibraryExpanded()` appends `createSongElement()` for the whole list. This is what to replace.
- `_mountVirtualScroll()` already does this for search results. Reuse its approach.

**What makes it more than a copy and paste**

- `_mountVirtualScroll()` takes over the whole `#songLibrary` container and starts at the top of it. The expanded
  list sits inside a section, below a header, so it needs its own offset.
- It needs every row to have the same height. On phones, long titles in the expanded list wrap when "Show Covers in
  Long Lists" is on, so rows differ there. Either measure rows or cut titles to one line.
- `_watchMiniCovers()` observes a cover box in every row. With few rows in the page it is probably not needed.
- Favourites uses the same expand code, with its own covers.
- The browser's find in page (Ctrl+F) will only find songs that are on screen.

**Done when**

- Memory and DOM nodes with 1,000 songs open are close to the collapsed library. Measure again before starting,
  because v90.18.0 changed this list after the figures above were taken.
- Scrolling stays smooth, and "Show less", sorting, favourites, row buttons and the playing highlight still work.
- It works with covers on and off, in dark, light and glass, and at 400px wide.

## Bring back the Billboard Hot 100

**Why:** v92.0.0 removed the Global library, which was the only way to the chart. The chart itself was fine; it needs
a new place, for example a section on the Playlists tab or a chart playlist.

**Where**

- The data is still refreshed daily: `scripts/update-billboard.js`, run by `.github/workflows/update-billboard.yml`, fills the
  Supabase tables `billboard_hot_100` and `billboard_top_3`. If the chart is not coming back, delete both files.
- The old code is in git: `git show 833781b:public/script.js`, `openBillboardHot100Modal()` and
  `createBillboardSongElementInModal()`, with the `.billboard-*` rules in `style.css`.

**Done when**

- The chart opens from its new place, plays and adds songs, and is not requested in offline mode.
- It is back in the tutorial, introduction, `llms.txt` and README.
