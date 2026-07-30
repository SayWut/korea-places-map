# South Korea Trip — Places Map

Interactive map of all researched places for the Seoul + Busan + Jeju trip (Jul 31 – Aug 15, 2026). Pure static site — no build step, no backend.

## Files

- `index.html` — the whole app: Leaflet map per city (Seoul / Busan / Jeju tabs), category filter chips, sidebar place cards, photo lightbox, plus the **Essentials** tab
- `places-data-seoul.js`, `places-data-busan.js`, `places-data-jeju.js` — place data (canonical; the inline data in index.html is a fallback)
- `essentials-data.js` — the Essentials tab content: Apps · Getting Around · Between Cities · Money & Pay · SIM & Data · Jeju Car Rental · Good to Know. Generic reference only — no bookings, dates or personal details. Mirrors `apps.md`, `transport.md`, `good-to-know.md`, `jeju-car-rental.md` in the parent trip folder
- `render.yaml` — Render Blueprint for one-click deploy as a static site
- `setup.sh` — one-time script that pulls the files in from the trip folder and creates the git repo

Everything external loads client-side at runtime: Leaflet from cdnjs, metro lines/stations from OpenStreetMap (Overpass API), photos from Wikimedia Commons. Internet required on first load.

## Run locally

Open `index.html` in a browser. That's it.

## Deploy to Render

Option A — dashboard: New → Static Site → connect the GitHub repo → leave Build Command empty, set Publish Directory to `.` → Create.

Option B — Blueprint: New → Blueprint → connect the repo; `render.yaml` configures everything.

Free tier is fine; the site is served from Render's CDN.

## Updating

The map data is generated from the trip knowledge base (`places/*.md` in the parent trip folder), and `essentials-data.js` from `apps.md` / `transport.md` / `good-to-know.md` / `jeju-car-rental.md`. After data changes, commit and push — Render redeploys automatically on push to `main`.

### Adding to the Essentials tab

`essentials-data.js` exports `ESSENTIALS` — an array of tabs, each `{ id, icon, title, blocks: [...] }`. Block types the renderer understands:

| Type | Shape |
|---|---|
| `p` | `{t:"p", h:"html"}` — paragraph |
| `h` | `{t:"h", h:"text"}` — sub-heading |
| `warn` / `ok` / `tip` | `{t:"warn", h:"html"}` — coloured callout |
| `list` | `{t:"list", items:["html", ...]}` |
| `check` | `{t:"check", items:["html", ...]}` — checklist |
| `table` | `{t:"table", head:[...], rows:[[...], ...]}` |

Values are raw HTML, so `<b>`, `<i>`, `<a>` and `<span class='kn'>한글</span>` all work. Adding a tab = adding an object to the array; the tab bar builds itself.
