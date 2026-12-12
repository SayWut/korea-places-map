// All trips — drives the picker (index.html) and validates map.html?trip=<id>.
// Each id needs a folder trips/<id>/ with trip.js + places-<city>.js (+ optional essentials.js).
// Dates are YYYY-MM-DD; leave start/end empty while unknown (card shows "Planning").
window.TRIPS = [
  { id: "korea",  name: "South Korea", flag: "🇰🇷", cities: ["Seoul", "Busan", "Jeju"],
    start: "2026-07-31", end: "2026-08-15" },
  { id: "prague", name: "Czechia",     flag: "🇨🇿", cities: ["Prague"],
    start: "", end: "" }
];
