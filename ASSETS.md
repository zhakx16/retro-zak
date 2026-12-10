# Asset Inventory — retro-zak

Stock of every image in the repository: what it is, where it's used, and its status.
Last stocked: 2026-12-10.

## Images

| File | Size | Dimensions | Format | Used by | Status |
|---|---|---|---|---|---|
| `1782746015333.png` | 833 KB | 896×1200 | PNG | — (not referenced in code) | Source artwork, kept in repo root |
| `assets/Transition glitchée d’un garçon en clair-obscur.gif` | 276 KB | 512×340, 9 frames | GIF | — (not referenced in code) | Excepted/legacy glitch transition |
| `assets/zak-intro-hq.webp` | 13 KB | 411×430 | WebP | `intro.js` | Legacy intro art (intro removed from the room) |
| `assets/zak-glitch.webp` | 3.6 KB | 96×64, 3 frames | WebP | `intro.js` | Legacy glitch art |
| `assets/zak-wall-photo.webp` | 9.1 KB | 420×540 | WebP | — (not referenced in code) | Former wall portrait (removed from room) |
| `assets/zak-sitting.webp` | 6.8 KB | 250×256 | WebP | — (not referenced in code) | Former seated character (removed from room) |

## Notes

- The live room (`app.js`) is **pure CSS/DOM art** — it does not load any local
  images. TV thumbnails are loaded from YouTube (`i.ytimg.com`) at runtime.
- `intro.js` is legacy: the intro was removed from the experience, and
  `api/index.py` only loads `app.js`. Its two images are stocked above in case
  the intro returns.
- Unreferenced images are **kept, not deleted** — they are the project's art
  archive and can be re-used in the room (posters, TV idle screen, etc.).
- Total image stock: ~1.18 MB across 6 files.
