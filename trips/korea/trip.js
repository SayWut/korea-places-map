// South Korea trip — map config, read by map.js (see README "Adding a trip").
window.TRIP = {
  id: "korea",
  title: "South Korea",
  short: "Korea",
  flag: "🇰🇷",
  country: "South Korea",   // appended to Google Maps queries
  nav: ["naver"],           // local nav-app links per place (Google Maps always shown)
  essentials: true,         // loads essentials.js → 📋 Essentials tab
  cities: [
    { id: "seoul", label: "Seoul", local: "서울", center: [37.55, 126.98], zoom: 12,
      transit: { bbox: "37.35,126.55,37.78,127.25", modes: ["subway", "light_rail"] } },
    { id: "busan", label: "Busan", local: "부산", center: [35.15, 129.06], zoom: 12,
      transit: { bbox: "34.98,128.80,35.35,129.30", modes: ["subway", "light_rail"] } },
    { id: "jeju",  label: "Jeju",  local: "제주", center: [33.38, 126.55], zoom: 10,
      transit: null }        // no metro on Jeju
  ]
};
