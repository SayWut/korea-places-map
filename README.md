# South Korea Trip — Places Map

Interactive map of all researched places for the Seoul + Busan + Jeju trip (Jul 31 – Aug 15, 2026). Pure static site — no build step, no backend.

## Files

- `index.html` — the whole app: Leaflet map per city (Seoul / Busan / Jeju tabs), category filter chips, sidebar place cards, photo lightbox
- `places-data-seoul.js`, `places-data-busan.js`, `places-data-jeju.js` — place data (canonical; the inline data in index.html is a fallback)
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

The map data is generated from the trip knowledge base (`places/*.md` in the parent trip folder). After data changes, commit and push — Render redeploys automatically on push to `main`.
