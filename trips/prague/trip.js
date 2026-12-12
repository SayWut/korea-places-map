// Prague trip — map config, read by map.js (see README "Adding a trip").
window.TRIP = {
  id: "prague",
  title: "Czechia",
  short: "Prague",
  flag: "🇨🇿",
  country: "Czechia",       // appended to Google Maps queries
  nav: ["mapy"],            // Mapy.com — the local favourite; Google Maps always shown too
  essentials: false,        // flip to true once trips/prague/essentials.js exists
  cities: [
    { id: "prague", label: "Prague", local: "Praha", center: [50.087, 14.421], zoom: 13,
      // trams are how you actually get around Prague; metro = 3 lines (A/B/C)
      transit: { bbox: "49.94,14.22,50.18,14.71", modes: ["subway", "tram"] } }
  ]
};
