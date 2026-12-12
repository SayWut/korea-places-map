# Trip Maps

Interactive places maps for all trips: South Korea (Seoul · Busan · Jeju, 2026) and Prague (planning). It's a pure static site with no build step and no backend.

## Files

```
index.html             trip picker — a card per trip, built from trips.js
map.html               map page markup + CSS; ?trip=<id> picks the trip
map.js                 the map engine (generic — no trip-specific code)
trips.js               window.TRIPS — the list of trips (picker + valid ids)
trips/<id>/
  trip.js              window.TRIP — the trip's config (cities, transit, nav apps…)
  places-<city>.js     the places of one city (window.PLACES.<city>)
  essentials.js        optional 📋 Essentials tab (window ESSENTIALS)
render.yaml            Render Blueprint — static site, publish dir "."
```

`map.html?trip=<id>` loads, in order: `trips/<id>/trip.js` → each `places-<city>.js` → `essentials.js` (if `essentials: true`) → `map.js`. An unknown id redirects to the picker. Everything loads as plain `<script>` tags, so opening `index.html` straight from disk works too.

The following load client-side at runtime: Leaflet from cdnjs, map tiles, transit lines/stations from OpenStreetMap (Overpass API), and photos from Wikipedia / Wikimedia Commons. An internet connection is required.

## Adding a trip

1. Create `trips/<id>/trip.js` (copy `trips/prague/trip.js`):

   | Field | Meaning |
   |---|---|
   | `id` | same as the folder name and the `trips.js` entry |
   | `title`, `short`, `flag` | page title; short name + flag in the top-left "‹ back to trips" link |
   | `country` | appended to Google Maps queries ("…, Prague, Czechia") |
   | `nav` | extra nav-app links per place: `"naver"` (Korea), `"mapy"` (Czechia). Google Maps is always shown. New providers → add to `NAV` in `map.js` |
   | `essentials` | `true` → loads `essentials.js` and shows the Essentials tab |
   | `cities[]` | one tab each: `{ id, label, local, center:[lat,lng], zoom, transit }` |
   | `cities[].local` | city name in local script (서울, Praha), used for local nav-app searches |
   | `cities[].transit` | `null`, or `{ bbox:"S,W,N,E", modes:[…] }` — OSM `route` values to draw, e.g. `"subway"`, `"light_rail"`, `"tram"` |

2. Create `trips/<id>/places-<city>.js` for each city: `(window.PLACES ||= {}).<city> = [ … ];`. An empty array is fine; the map then opens at the city's `center`/`zoom`.
3. Add the trip to `trips.js`, with dates as `YYYY-MM-DD` or `""` while unknown. The picker sorts trips into Now / Upcoming / Planning / Past automatically.
4. Commit and push. Render redeploys.

## Place fields

Each place is an object: `n` name · `k` name in local script · `lat`, `lng` · `cat` (`stay cul mus des shop mkt hike exp trip`, plus any the trip adds in `trip.js` → `cats: { id: {label, color, icon} }`, e.g. Prague's seasonal `fest`) · `q` search-query override · `pop` 1–5 popularity · `sig` `b`/`k`/`e` (everyone / locals / only tourists) · `desc` · `todo` · `best` · `stay` · `arrive` · `cost` · `hours` · `book` · `wx` (`in shade sun night`) · `near` · `say` · `src{official,booking,research[]}`. Missing fields simply don't render.

The data is generated from the trip knowledge base (`<trip>/places/<city>.md` in the parent trip folder). Keep the two in sync.

## Essentials tab

`essentials.js` defines `ESSENTIALS`, an array of tabs `{ id, icon, title, blocks: [...] }`. **This is generic reference only. Never add bookings, dates or personal details.** Block types:

| Type | Shape |
|---|---|
| `p` | `{t:"p", h:"html"}` — paragraph |
| `h` | `{t:"h", h:"text"}` — sub-heading |
| `warn` / `ok` / `tip` | `{t:"warn", h:"html"}` — coloured callout |
| `list` | `{t:"list", items:["html", ...]}` |
| `check` | `{t:"check", items:["html", ...]}` — checklist |
| `table` | `{t:"table", head:[...], rows:[[...], ...]}` |

Values are raw HTML, so `<b>`, `<i>`, `<a>` and `<span class='kn'>한글</span>` all work.

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` here.

## Deploy to Render

There are two ways:
- **Dashboard:** New → Static Site → connect the GitHub repo. Leave the Build Command empty and set Publish Directory to `.`.
- **Blueprint:** New → Blueprint → connect the repo; `render.yaml` configures everything.

The free tier is fine. Render redeploys automatically on every push to `main`.

> `render.yaml` still names the service `korea-places-map`. If the service was created from the Blueprint, changing `name:` there can create a *second* service. Rename the service in the Render dashboard first, then update `name:` to match.
