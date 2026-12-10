# Zak Lord — Insert Disc

**A first-person, purple-lit retro gaming room — built in the browser.**

You are sitting on the couch: controller in your hands, soda and fries beside you,
a CRT television in front of you, and a tray of discs waiting to be played.
Drag a disc into the console, hit play, and the room comes alive.

Created by **Zakaria Filali (Zak Lord)** — Fès, Morocco.

---

## The Experience

- **First-person room** — posters, bookshelf, lamp, TV stand, rug, and console,
  rendered entirely with CSS/DOM. Flat 2D shapes in a warm, lived-in palette
  (wood floor, cream walls, sunset window, ticking wall clock, plant, string
  lights) — no longer all-purple
- **Insert a disc** — drag a CD onto the console slot (or click the tray/eject),
  the slot lights up and the TV turns on with a CRT warm-up effect
- **The TV is a portal** — a built-in diary browser, a video playlist
  (YouTube embeds with thumbnails), and links out to the wider Zak Lord world
- **Interactive snacks (on your left)** — click the **Z Cola** can or the fries
  carton for drinking/eating sounds, synthesized live with the Web Audio API
- **Hands, knees, controller** — dimensional first-person elements framing the scene
- **Responsive** — a dedicated phone layout for small screens and short viewports

> No intro sequence. No character on the couch. Just you, the room, and the disc.

## Tech

| Piece | What it is |
|---|---|
| `app.js` | The entire experience — room markup, CSS, drag-and-drop discs, TV/video logic, snack sounds (vanilla JavaScript, no framework) |
| `api/index.py` | Vercel Python handler serving the minimal HTML shell that loads `app.js` |
| `vercel.json` | Rewrites `/` → `/api/index` for deployment |
| `intro.js` | Legacy intro/glitch animation (kept from earlier versions) |
| `assets/` | Character and glitch artwork (`.webp`, `.gif`) |
| `1782746015333.png` | Source artwork |
| `ASSETS.md` | Stocked inventory of every image in the repo (size, dimensions, usage, status) |

`.gitattributes` marks the source languages for GitHub's repository breakdown.

## Run locally

With the Vercel CLI (matches production exactly):

```bash
git clone https://github.com/zhakx16/retro-zak.git
cd retro-zak
npx vercel dev
# open the local URL Vercel prints
```

Or with any static server — `index.html` is the same shell `api/index.py`
serves (it only loads `app.js`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

The project is Vercel-ready as-is: import the repository into Vercel and it
deploys with `vercel.json` + `api/index.py`, no build step.

## Elsewhere

- 🔗 [linktr.ee/zaklord](https://linktr.ee/zaklord)
- 💻 [github.com/zhakx16](https://github.com/zhakx16)
- 📸 [instagram.com/elf_zak](https://instagram.com/elf_zak)
- 🎬 [youtube.com/@Zackanti](https://www.youtube.com/@Zackanti)

---

*Zak Lord · Fès, Morocco · Memento vivere*
