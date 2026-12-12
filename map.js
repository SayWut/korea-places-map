// Trip map engine — generic for every trip. Loaded last by map.html, after
// trips/<id>/trip.js (window.TRIP), places-<city>.js (window.PLACES) and optional essentials.js.
const CATS = {
  stay: { label: "Hotels",             color: "#795548", icon: "🏠" },
  cul:  { label: "Culture & history",  color: "#d64541", icon: "🏛️" },
  mus:  { label: "Museums",            color: "#8e6bbf", icon: "🖼️" },
  des:  { label: "Design & monuments", color: "#00867d", icon: "🗼" },
  shop: { label: "Shopping",           color: "#e8912d", icon: "🛍️" },
  mkt:  { label: "Markets & food",     color: "#d4589a", icon: "🍜" },
  hike: { label: "Hiking & nature",    color: "#3d9a50", icon: "⛰️" },
  exp:  { label: "Must-do experience", color: "#3a7bd5", icon: "⭐" },
  trip: { label: "Day trip",           color: "#7a8288", icon: "🚌" }
};
// a trip can add its own categories (e.g. a seasonal layer) via TRIP.cats — same shape as above
Object.assign(CATS, TRIP.cats || {});

// ---- trip config: window.TRIP (trips/<id>/trip.js) + window.PLACES (trips/<id>/places-<city>.js) ----
const CITIES = TRIP.cities;
const CITY = Object.fromEntries(CITIES.map(c => [c.id, c]));
const DATA = Object.fromEntries(CITIES.map(c => [c.id, (window.PLACES && window.PLACES[c.id]) || []]));

// build the trip-specific shell: brand, one tab per city (+ Essentials), list + map containers
(function buildShell() {
  document.title = TRIP.title + " Trip — Places Map";
  const tb = document.querySelector(".topbar");
  tb.innerHTML = "<a class='brand' href='index.html' title='All trips'>‹ " + TRIP.flag + " " + (TRIP.short || TRIP.title) + "</a>";
  const tab = (id, label, on) => {
    const b = document.createElement("button");
    b.id = "tb-" + id; b.textContent = label;
    if (on) b.className = "on";
    b.onclick = () => showCity(id);
    tb.appendChild(b);
  };
  CITIES.forEach((c, i) => tab(c.id, c.label, i === 0));
  if (TRIP.essentials && typeof ESSENTIALS !== "undefined") tab("essentials", "📋 Essentials");
  const lists = document.querySelector(".lists"), area = document.querySelector(".mapsarea");
  CITIES.forEach((c, i) => {
    lists.insertAdjacentHTML("beforeend", "<div id='list-" + c.id + "' class='citylist" + (i ? "" : " on") + "'></div>");
    area.insertAdjacentHTML("beforeend", "<div id='map-" + c.id + "' class='mapbox" + (i ? "" : " on") + "'></div>");
  });
})();

const CITY_LABEL = Object.fromEntries(CITIES.map(c => [c.id, c.label]));
const CITY_LOCAL = Object.fromEntries(CITIES.map(c => [c.id, c.local || c.label]));

// Local nav apps, picked per trip via TRIP.nav (Google Maps is always shown).
// p.k = the place's name in local script; local apps match it far better than English.
// naver: the nav app that actually works in Korea (Google Maps has no driving/walking directions there).
// mapy:  Mapy.com (ex Mapy.cz) — the Czech favourite; best trail/tram/offline coverage in Czechia.
const NAV = {
  naver: { label: "🇰🇷 Naver Map", url: (p, city) =>
    "https://map.naver.com/p/search/" + encodeURIComponent((p.k ? CITY_LOCAL[city] : CITY_LABEL[city]) + " " + (p.k || p.q || p.n)) },
  mapy:  { label: "🇨🇿 Mapy.com", url: (p, city) =>
    "https://mapy.com/en/zakladni?q=" + encodeURIComponent((p.k || p.q || p.n) + ", " + CITY_LOCAL[city]) }
};
function navLinks(p, city) {
  return (TRIP.nav || []).filter(k => NAV[k]).map(k =>
    "<a class='ilink nav' target='_blank' href='" + NAV[k].url(p, city) + "'>" + NAV[k].label + " ↗</a>").join("");
}
const maps = {}, groups = {}, markerRefs = Object.fromEntries(CITIES.map(c => [c.id, []]));
const fitted = { [CITIES[0].id]: true }; // first city is fitted at load; others on first tab open

function catIcon(cat, local) {
  const c = CATS[cat];
  const size = cat === "stay" ? 33 : 28;
  const fs = cat === "stay" ? 17 : 14;
  return L.divIcon({
    className: "", iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2],
    html: "<div class='cpin" + (local && local[1] === "k" ? " loc" : "") + "' style='width:" + size + "px;height:" + size + "px;font-size:" + fs + "px;background:" + c.color + "'>" + c.icon + "</div>"
  });
}

function tagHtml(cat, code) {
  if (cat === "stay") return "<span class='tag h'>hotel</span>";
  const p = code ? +code[0] : 0, s = code ? code[1] : "b";
  const cls = s === "k" ? "l" : s === "e" ? "e" : "c";
  const lbl = s === "k" ? " locals go" : s === "e" ? " only tourists go" : "";
  return "<span class='tag " + cls + "'>" + "★★★★★".slice(0, p) + lbl + "</span>";
}

// Normalize a row: old positional arrays (fallback data) and new object rows both become objects.
function norm(r) {
  if (Array.isArray(r)) return { n: r[0], lat: r[1], lng: r[2], cat: r[3], code: r[4] || null, desc: r[5], todo: r[6], near: r[7], q: r[8] };
  if (!r.code && r.pop) r.code = String(r.pop) + (r.sig || "b");
  return r;
}

const WX = { "in": "🏠 indoor/AC — heat & rain proof", "shade": "🌳 mostly shaded — OK at midday", "sun": "☀️ exposed — go early morning / evening", "night": "🌙 night activity — beats the heat" };

function fLine(cls, label, v) { return v ? "<div class='itxt'><span class='" + cls + "'>" + label + ":</span> " + v + "</div>" : ""; }

function srcHtml(s) {
  if (!s) return "";
  const parts = [];
  if (s.official) parts.push("<a target='_blank' href='" + s.official + "'>official ↗</a>");
  if (s.booking) parts.push("<a target='_blank' href='" + s.booking + "'>booking ↗</a>");
  (s.research || []).forEach(x => parts.push("<a target='_blank' href='" + x[1] + "'>" + x[0] + " ↗</a>"));
  return parts.length ? "<div class='itxt'><span class='lbl3'>Sources:</span> " + parts.join(" · ") + "</div>" : "";
}

// One card body used by both the popup and the sidebar. Missing fields simply don't render.
function cardHtml(p, query, city) {
  return (p.desc ? "<div class='itxt'>" + p.desc + "</div>" : "") +
    fLine("lbl", "Do", p.todo) +
    fLine("lbl3", "Best time to go", p.best) +
    fLine("lbl3", "Time to stay", p.stay) +
    fLine("lbl3", "How to arrive", p.arrive) +
    fLine("lbl3", "Cost", p.cost) +
    fLine("lbl3", "Hours", p.hours) +
    (p.book ? "<div class='itxt'><span class='lblb'>🎫 Booking:</span> " + p.book + "</div>" : "") +
    fLine("lbl3", "Weather fit", WX[p.wx] || p.wx) +
    fLine("lbl2", "Nearby", p.near) +
    (p.say ? "<div class='itxt say'>“" + p.say + "”</div>" : "") +
    srcHtml(p.src) +
    "<div class='linkrow'>" +
      "<a class='ilink' target='_blank' href='https://www.google.com/maps/search/?api=1&query=" + query + "'>Google Maps ↗</a>" +
      navLinks(p, city) +
    "</div>";
}

function buildMap(city) {
  const map = L.map("map-" + city, { scrollWheelZoom: true, wheelPxPerZoomLevel: 120, wheelDebounceTime: 30 });
  map.createPane("metroCasing").style.zIndex = 340; // white edge under every line, so it never covers a neighbouring line
  map.createPane("metro").style.zIndex = 350; // under the markers
  // OSM standard tiles (CARTO's free basemaps started requiring an API key — checked 2026-12-12)
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors', maxZoom: 19
  }).addTo(map);
  groups[city] = {};
  for (const c in CATS) groups[city][c] = L.layerGroup().addTo(map);
  const bounds = [];
  DATA[city].forEach((raw, i) => {
    const p = norm(raw);
    const m = L.marker([p.lat, p.lng], { icon: catIcon(p.cat, p.code), zIndexOffset: p.cat === "stay" ? 500 : 0 });
    const query = encodeURIComponent((p.q || p.n) + ", " + CITY_LABEL[city] + ", " + TRIP.country);
    m.bindTooltip(p.n, { direction: "top", offset: [0, -17] });
    m.bindPopup(
      "<b>" + p.n + (p.k ? " <span class='kn'>" + p.k + "</span>" : "") + "</b>" + tagHtml(p.cat, p.code) + "<br>" +
      "<span class='catline'>" + CATS[p.cat].label + "</span>" +
      cardHtml(p, query, city) +
      "<div class='photostrip' id='pp-" + city + "-" + i + "'></div>",
      { maxWidth: 360 }
    );
    m.on("popupopen", () => loadPhotos(city, i, "pp-" + city + "-" + i).then(() => { const pp = m.getPopup(); if (pp) pp.update(); }));
    // phones: the popup card is bigger than the screen — open the place in the list instead
    if (m._openPopup) m.off("click", m._openPopup, m); // disable Leaflet's auto-popup; we decide per device
    m.on("click", () => {
      if (window.matchMedia("(max-width: 820px)").matches) openInList(city, i);
      else m.openPopup();
    });
    m.addTo(groups[city][p.cat]);
    markerRefs[city].push(m);
    bounds.push([p.lat, p.lng]);
  });
  if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] });
  else map.setView(CITY[city].center, CITY[city].zoom || 12); // no places yet — show the city
  const FitCtl = L.Control.extend({
    options: { position: "topleft" },
    onAdd: function () {
      const btn = L.DomUtil.create("div", "fitbtn leaflet-bar");
      btn.innerHTML = "⛶ Fit all";
      btn.title = "Zoom out to fit all visible places";
      L.DomEvent.on(btn, "click", e => { L.DomEvent.stopPropagation(e); fitVisible(city); });
      L.DomEvent.disableClickPropagation(btn);
      return btn;
    }
  });
  map.addControl(new FitCtl());
  const ZpCtl = L.Control.extend({
    options: { position: "topright" },
    onAdd: function () { return L.DomUtil.create("div", "zoompct leaflet-bar"); }
  });
  const zpCtl = new ZpCtl();
  map.addControl(zpCtl);
  const LocCtl = L.Control.extend({
    options: { position: "topleft" },
    onAdd: function () {
      const btn = L.DomUtil.create("div", "fitbtn locbtn leaflet-bar");
      btn.innerHTML = "<svg width='15' height='15' viewBox='0 0 24 24' fill='currentColor'><path d='M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z'/></svg>";
      btn.title = "My location";
      L.DomEvent.on(btn, "click", e => { L.DomEvent.stopPropagation(e); locateClick(); });
      L.DomEvent.disableClickPropagation(btn);
      return btn;
    }
  });
  map.addControl(new LocCtl());
  const updZp = () => { zpCtl.getContainer().textContent = "zoom " + Math.round(map.getZoom() / 19 * 100) + "%"; };
  map.on("zoomend", updZp);
  setTimeout(updZp, 100);
  map.on("zoomend", () => updateStations(city));
  map.on("moveend", () => refreshEntrances(city));
  maps[city] = map;
}

function fitVisible(city) {
  const pts = [];
  for (const c in groups[city]) {
    if (maps[city].hasLayer(groups[city][c])) {
      groups[city][c].eachLayer(m => pts.push(m.getLatLng()));
    }
  }
  if (pts.length) maps[city].fitBounds(pts, { padding: [30, 30] });
}

function showCity(city) {
  document.querySelectorAll(".topbar button").forEach(b => b.classList.remove("on"));
  document.getElementById("tb-" + city).classList.add("on");
  // Essentials isn't a city: it swaps the whole map+list area for the knowledge-base doc
  const ess = city === "essentials";
  document.body.classList.toggle("essmode", ess);
  document.getElementById("essentials").classList.toggle("on", ess);
  if (ess) { setChromeVar(); return; }
  document.querySelectorAll(".mapbox").forEach(d => d.classList.remove("on"));
  document.querySelectorAll(".citylist").forEach(d => d.classList.remove("on"));
  document.getElementById("map-" + city).classList.add("on");
  document.getElementById("list-" + city).classList.add("on");
  setChromeVar(); // chips are visible again after leaving Essentials — remeasure
  setTimeout(() => {
    maps[city].invalidateSize();
    if (!fitted[city]) { fitted[city] = true; fitVisible(city); }
  }, 60);
}

const photoCache = {};

function searchTerm(r) {
  const p = norm(r);
  return (p.q || p.n).replace(/['"“”]/g, "").split("—")[0].split("(")[0].trim();
}

// 1. Best: the curated lead image of matching Wikipedia articles
async function fetchWikiLead(term) {
  const url = "https://en.wikipedia.org/w/api.php?action=query&generator=search" +
    "&gsrsearch=" + encodeURIComponent(term) + "&gsrlimit=3" +
    "&prop=pageimages&piprop=thumbnail%7Coriginal&pithumbsize=400&format=json&origin=*";
  const res = await fetch(url);
  const j = await res.json();
  if (!j.query || !j.query.pages) return [];
  return Object.values(j.query.pages)
    .filter(p => p.thumbnail && p.thumbnail.source && !/\.svg/i.test(p.thumbnail.source))
    .sort((a, b) => a.index - b.index)
    .slice(0, 1)
    .map(p => {
      const orig = p.original || {};
      let big = orig.source || p.thumbnail.source;
      if (orig.width && orig.width > 1920) {
        const guess = p.thumbnail.source.replace("/400px-", "/1920px-");
        if (guess !== p.thumbnail.source) big = guess;
      }
      return { thumb: p.thumbnail.source, big: big, page: orig.source || p.thumbnail.source };
    });
}

// 2. Good: Commons full-text search, relevance-ranked (photos named/described with the place)
async function fetchCommonsSearch(term) {
  const url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
    "&gsrsearch=" + encodeURIComponent("filetype:bitmap " + term) + "&gsrnamespace=6&gsrlimit=20" +
    "&prop=imageinfo&iiprop=url%7Csize&iiurlwidth=400&format=json&origin=*";
  const res = await fetch(url);
  const j = await res.json();
  if (!j.query || !j.query.pages) return [];
  return Object.values(j.query.pages)
    .filter(p => p.imageinfo && p.imageinfo[0] && /\.(jpe?g|png|webp)$/i.test(p.title))
    .sort((a, b) => a.index - b.index)
    .map(p => mapCommonsImage(p));
}

function mapCommonsImage(p) {
  const ii = p.imageinfo[0];
  let big = ii.url || ii.thumburl;
  if (ii.width && ii.width > 1920) {
    const guess = ii.thumburl.replace("/400px-", "/1920px-");
    if (guess !== ii.thumburl) big = guess;
  }
  return { thumb: ii.thumburl, big: big, page: ii.descriptionurl };
}

// 3. Fallback: whatever geotagged photos exist near the pin
async function fetchCommons(lat, lng, radius) {
  const url = "https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch" +
    "&ggscoord=" + lat + "%7C" + lng + "&ggsradius=" + radius + "&ggslimit=20&ggsnamespace=6" +
    "&prop=imageinfo&iiprop=url%7Csize&iiurlwidth=400&format=json&origin=*";
  const res = await fetch(url);
  const j = await res.json();
  if (!j.query || !j.query.pages) return [];
  return Object.values(j.query.pages)
    .filter(p => p.imageinfo && p.imageinfo[0] && /\.(jpe?g|png|webp)$/i.test(p.title))
    .map(p => mapCommonsImage(p));
}

function renderPhotos(el, imgs, city, i) {
  if (!imgs.length) {
    const p = norm(DATA[city][i]);
    const q = encodeURIComponent((p.q || p.n) + " " + CITY_LABEL[city]);
    el.innerHTML = "<span class='noimg'>No geotagged photos here — <a target='_blank' href='https://www.google.com/search?tbm=isch&q=" + q + "'>Google Images ↗</a></span>";
    return;
  }
  el.innerHTML = "";
  imgs.forEach((o, idx) => {
    const im = document.createElement("img");
    im.src = o.thumb;
    im.loading = "lazy";
    im.onclick = e => { e.stopPropagation(); openLightbox(imgs, idx, norm(DATA[city][i]).n); };
    el.appendChild(im);
  });
}

// ---- lightbox gallery ----
let lbList = [], lbIdx = 0, lbName = "";
function openLightbox(list, idx, name) {
  lbList = list; lbIdx = idx; lbName = name;
  document.getElementById("lightbox").classList.add("on");
  showLb();
}
function showLb() {
  const o = lbList[lbIdx];
  const img = document.getElementById("lb-img");
  const sp = document.getElementById("lb-spinner");
  sp.style.display = "block";
  img.style.opacity = "0.25";
  img.onload = () => { sp.style.display = "none"; img.style.opacity = "1"; };
  img.onerror = () => { img.onerror = null; img.src = o.thumb; };
  img.src = o.big || o.thumb;
  document.getElementById("lb-title").textContent = lbName;
  document.getElementById("lb-count").textContent = (lbIdx + 1) + " / " + lbList.length;
  document.getElementById("lb-src").href = o.page;
}
function lbMove(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }
function closeLb() { document.getElementById("lightbox").classList.remove("on"); }
document.getElementById("lb-prev").onclick = () => lbMove(-1);
document.getElementById("lb-next").onclick = () => lbMove(1);
document.getElementById("lb-close").onclick = closeLb;
document.getElementById("lightbox").onclick = e => { if (e.target.id === "lightbox") closeLb(); };
document.addEventListener("keydown", e => {
  if (!document.getElementById("lightbox").classList.contains("on")) return;
  if (e.key === "Escape") closeLb();
  else if (e.key === "ArrowLeft") lbMove(-1);
  else if (e.key === "ArrowRight") lbMove(1);
});

async function loadPhotos(city, i, elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  const key = city + "-" + i;
  if (photoCache[key]) { renderPhotos(el, photoCache[key], city, i); return; }
  el.innerHTML = "<span class='noimg'>loading photos…</span>";
  const r = norm(DATA[city][i]);
  const term = searchTerm(r);
  let imgs = [];
  try { imgs = await fetchWikiLead(term + " " + CITY_LABEL[city]); } catch (e) {}
  if (imgs.length < 1) { try { imgs = await fetchWikiLead(term); } catch (e) {} }
  if (imgs.length < 10) { try { imgs = imgs.concat(await fetchCommonsSearch(term)); } catch (e) {} }
  if (imgs.length < 10) { try { imgs = imgs.concat(await fetchCommons(r.lat, r.lng, 500)); } catch (e) {} }
  if (imgs.length < 6) { try { imgs = imgs.concat(await fetchCommons(r.lat, r.lng, 2000)); } catch (e) {} }
  const seen = {};
  imgs = imgs.filter(o => !seen[o.thumb] && (seen[o.thumb] = 1)).slice(0, 10);
  photoCache[key] = imgs;
  renderPhotos(el, imgs, city, i);
}

function focusPlace(city, i) {
  const mobile = window.matchMedia("(max-width: 820px)").matches;
  // on mobile, collapse the bottom sheet so the map (and the pin) is visible
  if (mobile) document.querySelector(".side").classList.remove("open");
  const m = markerRefs[city][i];
  maps[city].flyTo(m.getLatLng(), Math.max(maps[city].getZoom(), 14), { duration: 0.6 });
  if (!mobile) setTimeout(() => m.openPopup(), 650); // popup card is desktop-only
}

// mobile: tapping a pin slides the list up to its card AND zooms the map so the
// pin sits centered in the strip of map that stays visible above the sheet
function openInList(city, i) {
  const strip = document.getElementById("sp-" + city + "-" + i);
  if (!strip) return;
  const item = strip.closest(".item"), sec = item.closest(".sec");
  sec.classList.remove("closed");
  document.querySelector(".side").classList.add("open");
  const map = maps[city], mk = markerRefs[city][i];
  const z = Math.max(map.getZoom(), 16);
  const cont = map.getContainer().getBoundingClientRect();
  const sheetTop = window.innerHeight - document.querySelector(".side").offsetHeight; // sheet's top edge once open
  const visH = Math.max(70, sheetTop - cont.top); // map strip that stays visible above the sheet
  // shift the map center down so the pin lands in the middle of that visible strip
  const pt = map.project(mk.getLatLng(), z).add([0, cont.height / 2 - visH / 2]);
  map.flyTo(map.unproject(pt, z), z, { duration: 0.7 });
  setTimeout(() => { // wait for the sheet slide-up before scrolling
    item.scrollIntoView({ block: "center", behavior: "smooth" });
    item.style.transition = "background 0.3s";
    item.style.background = "#fff3c4";
    setTimeout(() => { item.style.background = ""; }, 1800);
  }, 280);
}

function buildSidebar(city) {
  const cont = document.getElementById("list-" + city);
  for (const c in CATS) {
    const rows = DATA[city].map((r, i) => [norm(r), i]).filter(x => x[0].cat === c);
    if (!rows.length) continue;
    const sec = document.createElement("div");
    sec.className = "sec closed sec-" + c;
    sec.innerHTML = "<div class='sechead' style='border-left-color:" + CATS[c].color + "'>" +
      CATS[c].icon + " " + CATS[c].label + " <span class='count'>· " + rows.length + "</span><span class='caret'>▼</span></div>";
    sec.querySelector(".sechead").onclick = () => sec.classList.toggle("closed");
    rows.forEach(pair => {
      const p = pair[0], i = pair[1];
      const col = CATS[c].color;
      const dotStyle = (p.code && p.code[1] === "k") ? "border:3px solid " + col + ";background:#fff" : "background:" + col;
      const dotHtml = c === "stay" ? "🏠 " : "<span class='idot' style='" + dotStyle + "'></span>";
      const query = encodeURIComponent((p.q || p.n) + ", " + CITY_LABEL[city] + ", " + TRIP.country);
      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML =
        "<div class='iname'>" + dotHtml + p.n + (p.k ? " <span class='kn'>" + p.k + "</span>" : "") +
        tagHtml(c, p.code) + "</div>" +
        cardHtml(p, query, city);
      const pb = document.createElement("span");
      pb.className = "photobtn";
      pb.textContent = "Show photos";
      const pdiv = document.createElement("div");
      pdiv.className = "photostrip";
      pdiv.id = "sp-" + city + "-" + i;
      pb.onclick = e => { e.stopPropagation(); pb.style.display = "none"; loadPhotos(city, i, pdiv.id); };
      item.appendChild(pb);
      item.appendChild(pdiv);
      item.onclick = e => { if (e.target.tagName !== "A" && e.target.tagName !== "IMG" && e.target !== pb) focusPlace(city, i); };
      sec.appendChild(item);
    });
    cont.appendChild(sec);
  }
}

// category filter chips
const chipsEl = document.getElementById("chips");
for (const c in CATS) {
  const chip = document.createElement("div");
  chip.className = "chip";
  chip.innerHTML = "<span class='dot' style='background:" + CATS[c].color + "'></span>" + CATS[c].icon + " " + CATS[c].label;
  chip.onclick = () => {
    chip.classList.toggle("off");
    const off = chip.classList.contains("off");
    for (const city in groups) {
      if (off) maps[city].removeLayer(groups[city][c]);
      else groups[city][c].addTo(maps[city]);
    }
    document.querySelectorAll(".sec-" + c).forEach(s => s.style.display = off ? "none" : "");
  };
  chipsEl.appendChild(chip);
}
// ---- metro lines (live from OpenStreetMap via Overpass; official line colours) ----
// per city from TRIP: transit:{bbox, modes:[OSM route values]} or null (no overlay)
const METRO_BBOX = Object.fromEntries(CITIES.map(c => [c.id, c.transit ? c.transit.bbox : null]));
const TRANSIT_MODES = Object.fromEntries(CITIES.map(c => [c.id, (c.transit && c.transit.modes) || ["subway", "light_rail"]]));
const HAS_TRANSIT = CITIES.some(c => c.transit);
const HAS_TRAM = CITIES.some(c => c.transit && (c.transit.modes || []).includes("tram"));
const TRANSIT_LBL = HAS_TRAM ? "Transit lines" : "Metro lines";
const TRANSIT_TITLE = (HAS_TRAM ? "Metro + tram lines" : "Subway/metro lines") + ", drawn from OpenStreetMap in each line's official colour";
const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter"
];
const metroLayers = {}, metroStations = {}, metroEntrances = {}, metroData = {};
let metroOn = true, metroFailed = false;
const metroChip = document.createElement("div");
metroChip.className = "chip";
metroChip.innerHTML = "<span class='dot' style='background:linear-gradient(90deg,#0052A4 50%,#00A84D 50%)'></span><span id='metro-lbl'>" + TRANSIT_LBL + " ⏳</span>";
metroChip.title = TRANSIT_TITLE;
metroChip.onclick = () => {
  if (metroFailed) { metroFailed = false; loadAllMetro(); return; } // click = retry
  metroChip.classList.toggle("off");
  metroOn = !metroChip.classList.contains("off");
  for (const city in metroLayers) {
    if (metroOn) metroLayers[city].addTo(maps[city]);
    else maps[city].removeLayer(metroLayers[city]);
    updateStations(city);
  }
};
if (HAS_TRANSIT) chipsEl.appendChild(metroChip);

function simplifyMetro(j) {
  const routes = [], stations = [], entrances = [];
  (j.elements || []).forEach(el => {
    if (el.type === "node") {
      const t = el.tags || {};
      if (el.lat == null) return;
      const a = Math.round(el.lat * 1e5) / 1e5, o = Math.round(el.lon * 1e5) / 1e5;
      if (t.railway === "subway_entrance") {
        const nm = ((t["name:en"] || t.name || "") + (t.ref ? " — Exit " + t.ref : "")).trim() || "Entrance";
        entrances.push({ n: nm, r: t.ref || "", a: a, o: o });
      } else {
        const nm = t["name:en"] || t.name;
        if (nm) stations.push({ n: nm, a: a, o: o });
      }
      return;
    }
    if (!el.members) return;
    const t = el.tags || {};
    const colour = t.colour || t.color || "#888";
    const name = t["name:en"] || t.name || (t.route === "tram" ? "Tram line" : "Metro line");
    const segs = [];
    el.members.forEach(mm => {
      if (mm.type === "way" && mm.geometry) {
        const pts = mm.geometry.filter(p => p && p.lat != null)
          .map(p => [Math.round(p.lat * 1e5) / 1e5, Math.round(p.lon * 1e5) / 1e5]);
        if (pts.length > 1) segs.push(pts);
      }
    });
    if (segs.length) routes.push({ n: name, c: colour, s: segs, k: t.route });
  });
  return { routes: routes, stations: stations, entrances: entrances };
}

function drawMetro(city, data) {
  data.routes.forEach(rt => {
    // one multi-polyline per route (not per way): solid colour on a white casing
    const w = rt.k === "tram" ? 3 : 4.5;
    L.polyline(rt.s, { pane: "metroCasing", color: "#fff", weight: w + 3, opacity: 1, interactive: false })
      .addTo(metroLayers[city]);
    L.polyline(rt.s, { pane: "metro", color: rt.c, weight: w, opacity: 1 })
      .bindTooltip(rt.n, { sticky: true })
      .addTo(metroLayers[city]);
  });
  (data.stations || []).forEach(st => {
    L.circleMarker([st.a, st.o], { pane: "metro", radius: 4, color: "#222", weight: 2, fillColor: "#fff", fillOpacity: 1 })
      .bindTooltip(st.n)
      .addTo(metroStations[city]);
  });
  precomputeConnectors(data);
  metroData[city] = data;
  updateStations(city);
}

// exits: numbered amber boxes + dashed connector to their station.
const ENTR_ZOOM = 0.89 * 19; // exit boxes visible from zoom 89%+ (first step that qualifies: zoom 17 ≈ 89%)
const metroView = {};

// one-time: find each exit's station (within 300 m) for the connector line
function precomputeConnectors(data) {
  (data.entrances || []).forEach(en => {
    if ("t" in en) return;
    let best = null, bd = Infinity;
    data.stations.forEach(st => {
      const dx = (st.o - en.o) * 88900, dy = (st.a - en.a) * 111320;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = st; }
    });
    en.t = (best && bd < 300 * 300) ? [best.a, best.o] : null;
  });
}

function refreshEntrances(city) {
  const lyr = metroEntrances[city], map = maps[city];
  if (!lyr || !map) return;
  const data = metroData[city];
  if (!data || !metroOn || map.getZoom() < ENTR_ZOOM) {
    if (map.hasLayer(lyr)) { lyr.clearLayers(); map.removeLayer(lyr); }
    metroView[city] = null;
    return;
  }
  const view = map.getBounds();
  // already built a padded area that still covers the screen → nothing to do
  if (metroView[city] && map.hasLayer(lyr) && metroView[city].contains(view)) return;
  const built = view.pad(0.6);
  lyr.clearLayers();
  (data.entrances || []).forEach(en => {
    if (!built.contains([en.a, en.o])) return;
    if (!en._mk) { // build each exit's marker once, reuse forever
      en._mk = L.marker([en.a, en.o], {
        pane: "metro", keyboard: false,
        icon: L.divIcon({ className: "", html: "<div class='exbox'>" + (en.r || "·") + "</div>", iconSize: [18, 18], iconAnchor: [9, 9] })
      }).bindTooltip(en.n);
      en._ln = en.t ? L.polyline([[en.a, en.o], en.t],
        { pane: "metro", color: "#b7791f", weight: 1.3, opacity: 0.55, dashArray: "3,4", interactive: false }) : null;
    }
    if (en._ln) en._ln.addTo(lyr);
    en._mk.addTo(lyr);
  });
  metroView[city] = built;
  if (!map.hasLayer(lyr)) lyr.addTo(map);
}

// stations appear past city-overview zoom; exit boxes only when zoomed right in
function updateStations(city) {
  if (!maps[city]) return;
  const show = metroOn && maps[city].getZoom() >= 12;
  const lyr = metroStations[city];
  if (lyr) {
    if (show && !maps[city].hasLayer(lyr)) lyr.addTo(maps[city]);
    if (!show && maps[city].hasLayer(lyr)) maps[city].removeLayer(lyr);
  }
  refreshEntrances(city);
}

async function fetchMetro(city) {
  const bbox = METRO_BBOX[city];
  const q = "[out:json][timeout:120];" +
    'relation["route"~"^(' + TRANSIT_MODES[city].join("|") + ')$"](' + bbox + ");out geom(" + bbox + ");" +
    '(node["railway"="station"]["station"="subway"](' + bbox + ");" +
    'node["railway"="station"]["station"="light_rail"](' + bbox + ");" +
    'node["railway"="station"]["subway"="yes"](' + bbox + ");" +
    'node["railway"="subway_entrance"](' + bbox + "););out;";
  let lastErr = "no mirror reachable";
  for (const ep of OVERPASS) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 90000);
    try {
      const res = await fetch(ep + "?data=" + encodeURIComponent(q), { signal: ctl.signal });
      if (!res.ok) throw new Error("HTTP " + res.status + " from " + ep);
      const data = simplifyMetro(await res.json());
      if (!data.routes.length) throw new Error("empty answer from " + ep);
      clearTimeout(timer);
      return data;
    } catch (e) {
      lastErr = String(e && e.message || e);
      console.warn("Metro fetch failed:", ep, lastErr);
    } finally { clearTimeout(timer); }
  }
  throw new Error(lastErr);
}

async function loadMetro(city) {
  if (!METRO_BBOX[city]) return;
  if (!metroLayers[city]) {
    metroLayers[city] = L.layerGroup();
    metroStations[city] = L.layerGroup();
    metroEntrances[city] = L.layerGroup();
    if (metroOn) metroLayers[city].addTo(maps[city]);
  }
  if (metroLayers[city].getLayers().length) return; // already drawn
  // cache in IndexedDB — metro data is a few MB, too big for localStorage's quota.
  // Entries expire after 24 h → refetched once a day; stale copy kept as fallback if the refetch fails.
  const cacheKey = "metro-" + TRIP.id + "-" + city + "-v5"; // v5: per-trip keys + route type (tram) per line
  const DAY_MS = 24 * 60 * 60 * 1000;
  const cached = await idbGet(cacheKey);
  let data = null, fallback = null;
  if (cached) {
    const d = cached.data || cached; // new {ts, data} format vs legacy bare object
    if (d && d.routes && d.routes.length) {
      if (cached.ts && Date.now() - cached.ts < DAY_MS) data = d; // fresh — use it
      else fallback = d; // stale (or legacy, no timestamp) — refetch, keep as backup
    }
  }
  if (!data) {
    try {
      data = await fetchMetro(city); // throws on failure
      await idbSet(cacheKey, { ts: Date.now(), data: data });
    } catch (e) {
      if (!fallback) throw e; // nothing to fall back to — surface the error
      data = fallback; // refetch failed — reuse yesterday's copy
    }
  }
  drawMetro(city, data);
}

// minimal IndexedDB key-value helpers (never throw — resolve null/false instead)
function idbOpen() {
  return new Promise((res, rej) => {
    const rq = indexedDB.open("metro-cache", 1);
    rq.onupgradeneeded = () => rq.result.createObjectStore("kv");
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => rej(rq.error);
  });
}
async function idbGet(key) {
  try {
    const db = await idbOpen();
    return await new Promise(res => {
      const g = db.transaction("kv", "readonly").objectStore("kv").get(key);
      g.onsuccess = () => res(g.result || null);
      g.onerror = () => res(null);
    });
  } catch (e) { return null; }
}
async function idbSet(key, val) {
  try {
    const db = await idbOpen();
    return await new Promise(res => {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(val, key);
      tx.oncomplete = () => res(true);
      tx.onerror = () => res(false);
    });
  } catch (e) { return false; }
}

async function loadAllMetro() {
  if (!HAS_TRANSIT) return;
  const lbl = document.getElementById("metro-lbl");
  lbl.textContent = TRANSIT_LBL + " ⏳";
  metroChip.classList.remove("off");
  metroOn = true;
  // housekeeping: drop stale localStorage caches from the old approach
  ["v1", "v2", "v3", "v4"].forEach(v => ["seoul", "busan"].forEach(ct => { try { localStorage.removeItem("metro-" + ct + "-" + v); } catch (e) {} }));
  try {
    for (const c of CITIES) await loadMetro(c.id); // sequential — parallel queries trip Overpass rate limits
    lbl.textContent = TRANSIT_LBL;
    metroChip.title = TRANSIT_TITLE;
  } catch (e) {
    metroFailed = true;
    lbl.textContent = TRANSIT_LBL + " failed — click to retry";
    metroChip.title = "Error: " + String(e && e.message || e);
  }
}

const hint = document.createElement("div");
hint.className = "chip hint";
hint.innerHTML = "★ = popularity (★★★★★ = 8+ sources) · <span class='ring'></span> everyone goes · <span class='ring dashed'></span> locals go = local gem · ⚠️ = closure/caveat &nbsp;|&nbsp; click chips to filter · re-validated 2026-07-22";

// mobile-only ⓘ chip that pops the legend as an overlay card
const infoChip = document.createElement("div");
infoChip.className = "chip infochip";
infoChip.textContent = "ⓘ legend";
infoChip.onclick = e => { e.stopPropagation(); hint.classList.toggle("show"); };
chipsEl.appendChild(infoChip);
chipsEl.appendChild(hint);
document.addEventListener("click", e => {
  if (hint.classList.contains("show") && !hint.contains(e.target) && e.target !== infoChip) hint.classList.remove("show");
});

// mobile bottom sheet: tap the handle OR drag it with a finger to slide the list up/down
const sideEl = document.querySelector(".side");
const sheetHandle = document.getElementById("sheet-handle");
let shDrag = false, shMoved = false, shStartY = 0, shStartOff = 0, shTravel = 0;

sheetHandle.onclick = () => {
  if (shMoved) { shMoved = false; return; } // this click was the tail of a drag — ignore
  sideEl.classList.toggle("open");
};
sheetHandle.addEventListener("touchstart", e => {
  shDrag = true; shMoved = false;
  shStartY = e.touches[0].clientY;
  shTravel = sideEl.offsetHeight - 48; // distance between open and closed positions
  shStartOff = sideEl.classList.contains("open") ? 0 : shTravel;
  sideEl.style.transition = "none"; // sheet follows the finger 1:1 while dragging
}, { passive: true });
sheetHandle.addEventListener("touchmove", e => {
  if (!shDrag) return;
  const dy = e.touches[0].clientY - shStartY;
  if (Math.abs(dy) > 6) shMoved = true;
  const off = Math.min(shTravel, Math.max(0, shStartOff + dy));
  sideEl.style.transform = "translateY(" + off + "px)";
}, { passive: true });
sheetHandle.addEventListener("touchend", e => {
  if (!shDrag) return;
  shDrag = false;
  sideEl.style.transition = ""; // restore the snap animation
  sideEl.style.transform = "";
  if (shMoved) {
    const dy = e.changedTouches[0].clientY - shStartY;
    if (dy < -60) sideEl.classList.add("open");        // flicked/dragged up
    else if (dy > 60) sideEl.classList.remove("open"); // flicked/dragged down
    // small wiggle (< 60px): snap back to whatever state it was in
  }
});

// measure header + tabs + chips so map height uses the real remaining space (--chrome)
function setChromeVar() {
  const tb = document.querySelector(".topbar").offsetHeight;
  const h = tb + chipsEl.offsetHeight;
  document.documentElement.style.setProperty("--chrome", (h + 2) + "px");
  document.documentElement.style.setProperty("--topbar", (tb + 1) + "px");
}
window.addEventListener("resize", () => {
  setChromeVar();
  Object.values(maps).forEach(m => { try { m.invalidateSize(); } catch (e) {} });
});

// --- my location: always-on blue dot (if permitted); target button zooms to it ---
// On load: if permission is already granted, tracking starts silently — no prompt.
// Button click: zooms to the dot; if there's no permission yet, THIS triggers the browser ask.
let locWatch = null, locLast = null, locCenterNext = false;
const locMarkers = {}, locCircles = {};

function curCity() { return document.querySelector(".mapbox.on").id.slice(4); }

function startLocate(centerOnFix) {
  if (!navigator.geolocation) return;
  locCenterNext = locCenterNext || centerOnFix;
  if (locWatch !== null) return;
  locWatch = navigator.geolocation.watchPosition(onLocFix, onLocErr,
    { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
  // compass beam: start immediately where no permission gate exists (Android/desktop);
  // iOS waits for a tap on the target button (requestHeading there)
  if (!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function")) startHeading();
}

function locateClick() {
  requestHeading(); // iOS only grants compass access from a user tap — this is that tap
  if (locLast) {
    const m = maps[curCity()];
    m.flyTo(locLast, Math.max(m.getZoom(), 16), { duration: 0.8 });
  } else {
    startLocate(true); // prompts for permission if needed, zooms once the first fix lands
  }
}

// --- compass beam: shows which way the phone is facing, like Google Maps ---
let headingOn = false;

// diagnostics: open the site with ?compass to see live sensor readings,
// or ?beamtest to force the cone visible at 45° (tests rendering without sensors)
const dbgEl = (() => {
  if (!new URLSearchParams(location.search).has("compass")) return null;
  const d = document.createElement("div");
  d.style.cssText = "position:fixed;bottom:4px;left:4px;z-index:99999;background:rgba(0,0,0,0.8);color:#0f0;font:11px/1.4 monospace;padding:4px 8px;border-radius:4px;pointer-events:none";
  d.textContent = "compass: waiting for events…";
  document.body.appendChild(d);
  return d;
})();
function dbg(t) { if (dbgEl) dbgEl.textContent = t; }
if (new URLSearchParams(location.search).has("beamtest")) {
  const t = setInterval(() => { if (Object.keys(locMarkers).length) { setBeam(45); clearInterval(t); } }, 500);
}
function setBeam(h) {
  for (const ct in locMarkers) {
    const el = locMarkers[ct].getElement();
    if (!el) continue;
    const beam = el.querySelector(".mybeam");
    if (beam) { beam.style.display = "block"; beam.style.transform = "rotate(" + h + "deg)"; }
  }
}
let absSeen = false; // an absolute compass source is delivering — ignore relative readings
function applyHeading(h) {
  h = (h + (screen.orientation && screen.orientation.angle || 0) + 360) % 360;
  setBeam(h);
}
function onHeadingAbs(e) {
  dbg("abs event · alpha=" + e.alpha + " · markers=" + Object.keys(locMarkers).length);
  if (typeof e.alpha === "number") { absSeen = true; applyHeading(360 - e.alpha); }
}
function onHeadingAny(e) {
  dbg("rel event · alpha=" + e.alpha + " · webkit=" + e.webkitCompassHeading + " · markers=" + Object.keys(locMarkers).length);
  if (typeof e.webkitCompassHeading === "number") { absSeen = true; applyHeading(e.webkitCompassHeading); return; } // iOS
  if (absSeen) return;
  if (typeof e.alpha === "number") applyHeading(360 - e.alpha); // relative fallback — better a slightly-off beam than none
}
function startHeading() {
  if (headingOn) return;
  headingOn = true;
  // listen to both: some Androids only fire one of the two
  window.addEventListener("deviceorientationabsolute", onHeadingAbs);
  window.addEventListener("deviceorientation", onHeadingAny);
}
function requestHeading() {
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") {
    DeviceOrientationEvent.requestPermission().then(s => { if (s === "granted") startHeading(); }).catch(() => {});
  } else {
    startHeading(); // Android / desktop: no permission gate
  }
}

function onLocFix(pos) {
  locLast = [pos.coords.latitude, pos.coords.longitude];
  const acc = pos.coords.accuracy || 0;
  for (const ct in maps) {
    if (!locMarkers[ct]) {
      locMarkers[ct] = L.marker(locLast, {
        icon: L.divIcon({ className: "", html: "<div class='myloc'><div class='mybeam'></div><div class='mydot'></div></div>", iconSize: [18, 18], iconAnchor: [9, 9] }),
        interactive: false, zIndexOffset: 10000
      }).addTo(maps[ct]);
      locCircles[ct] = L.circle(locLast, { radius: acc, weight: 1, color: "#1a73e8", fillColor: "#1a73e8", fillOpacity: 0.12, interactive: false }).addTo(maps[ct]);
    } else {
      locMarkers[ct].setLatLng(locLast);
      locCircles[ct].setLatLng(locLast).setRadius(acc);
    }
  }
  if (locCenterNext) {
    locCenterNext = false;
    const m = maps[curCity()];
    m.flyTo(locLast, Math.max(m.getZoom(), 16), { duration: 0.8 });
  }
}

function onLocErr(e) {
  const wasUserAsk = locCenterNext;
  locCenterNext = false;
  if (locWatch !== null) { navigator.geolocation.clearWatch(locWatch); locWatch = null; }
  for (const ct in locMarkers) {
    maps[ct].removeLayer(locMarkers[ct]); maps[ct].removeLayer(locCircles[ct]);
    delete locMarkers[ct]; delete locCircles[ct];
  }
  locLast = null;
  if (wasUserAsk) alert("Couldn't get your location: " + e.message);
}

// auto-start tracking on load if permission was already granted (never prompts by itself)
if (navigator.permissions && navigator.permissions.query) {
  navigator.permissions.query({ name: "geolocation" }).then(st => {
    if (st.state === "granted") startLocate(false);
    st.onchange = () => { if (st.state === "granted") startLocate(false); };
  }).catch(() => {});
}

// ---- Essentials page: trip knowledge base, tabbed (data in essentials-data.js) ----
function essBlock(b) {
  if (b.t === "h")     return "<h3>" + b.h + "</h3>";
  if (b.t === "p")     return "<p>" + b.h + "</p>";
  if (b.t === "warn" || b.t === "ok" || b.t === "tip")
                       return "<div class='essnote " + b.t + "'>" + b.h + "</div>";
  if (b.t === "list")  return "<ul>" + b.items.map(x => "<li>" + x + "</li>").join("") + "</ul>";
  if (b.t === "check") return "<ul class='esscheck'>" + b.items.map(x => "<li>" + x + "</li>").join("") + "</ul>";
  if (b.t === "table")
    return "<div class='esstablewrap'><table><thead><tr>" +
      b.head.map(x => "<th>" + x + "</th>").join("") + "</tr></thead><tbody>" +
      b.rows.map(r => "<tr>" + r.map(c => "<td>" + c + "</td>").join("") + "</tr>").join("") +
      "</tbody></table></div>";
  return "";
}

function showEssTab(id) {
  document.querySelectorAll(".esstab").forEach(t => t.classList.toggle("on", t.dataset.id === id));
  document.querySelectorAll(".esspane").forEach(p => p.classList.toggle("on", p.dataset.id === id));
  document.getElementById("essbody").scrollTop = 0;
}

function buildEssentials() {
  if (!TRIP.essentials || typeof ESSENTIALS === "undefined") return;
  const tabs = document.getElementById("esstabs"), body = document.getElementById("essbody");
  ESSENTIALS.forEach((sec, i) => {
    const t = document.createElement("button");
    t.className = "esstab" + (i === 0 ? " on" : "");
    t.dataset.id = sec.id;
    t.textContent = sec.icon + " " + sec.title;
    t.onclick = () => showEssTab(sec.id);
    tabs.appendChild(t);

    const pane = document.createElement("div");
    pane.className = "esspane" + (i === 0 ? " on" : "");
    pane.dataset.id = sec.id;
    pane.innerHTML = "<h2>" + sec.icon + " " + sec.title + "</h2>" +
                     sec.blocks.map(essBlock).join("");
    body.appendChild(pane);
  });
}

CITIES.forEach(c => buildMap(c.id));
CITIES.forEach(c => buildSidebar(c.id));
buildEssentials();
setChromeVar();
setTimeout(() => Object.values(maps).forEach(m => { try { m.invalidateSize(); } catch (e) {} }), 100);
loadAllMetro();
