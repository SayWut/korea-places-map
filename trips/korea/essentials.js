// Essentials — the trip knowledge base, rendered as the Essentials tab of map.html?trip=korea.
// Source of truth: korea/ apps.md / transport.md / good-to-know.md /
// jeju-car-rental.md. Keep in sync when those change.
// No personal data, no bookings, no dates — this is the generic "how Korea works" reference.
//
// Block types the renderer understands:
//   {t:"p",     h:"html"}                     paragraph
//   {t:"h",     h:"text"}                     sub-heading
//   {t:"warn"|"ok"|"tip", h:"html"}           callout box
//   {t:"list",  items:["html", ...]}          bullet list
//   {t:"check", items:["html", ...]}          checklist
//   {t:"table", head:[...], rows:[[...], ...]}

const ESSENTIALS = [

/* ─────────────────────────────  APPS  ───────────────────────────── */
{
  id: "apps", icon: "📱", title: "Apps",
  blocks: [
    { t: "warn", h: "<b>The constraint that decides everything:</b> without a Korean <b>010</b> number you can't pass <b>본인인증</b> (real-name identity verification — needs a Korean carrier account + ARC + Korean bank). Tourist SIMs and eSIMs do <b>not</b> pass it. Rule: only use apps that accept Google/Apple/email signup + a foreign card." },

    { t: "h", h: "Tier 1 — install and set up before flying" },
    { t: "table",
      head: ["App", "For", "No KR number?", "Notes"],
      rows: [
        ["<b>Naver Map</b> <span class='kn'>네이버지도</span>", "Primary navigation", "✅ no login", "Set language → English. Google Maps has <b>no walking/driving directions in Korea</b>. Shows subway exit numbers, platform, transfer walk time, and an “avoid stairs” option (good with luggage)."],
        ["<b>KakaoMap</b> <span class='kn'>카카오맵</span>", "Nav backup", "✅ no login", "Better real-time bus positions; tells you which subway car to board for the fastest transfer. Install both — that's the standard combo."],
        ["<b>Papago</b>", "Translation", "✅", "Naver-built, clearly better Korean than Google (honorifics, menu items). <b>Camera translation</b> on menus and signs is the killer feature. Download the offline KO pack."],
        ["<b>Google Translate / Lens</b>", "Translation fallback", "✅", "For what Papago misses; Lens is sometimes better on handwritten signs."],
        ["<b>k.ride</b>", "Taxi — main", "✅ Google/Apple + foreign card", "Kakao Mobility's foreigner version of Kakao T. Auto-translates driver chat, taps the full Kakao driver fleet. ⚠️ 20–30% pricier than Kakao T; Seoul-centric. Check the car class before confirming — it likes to push expensive vans."],
        ["<b>Kakao T</b>", "Taxi — cheapest", "⚠️ register with your home number incl. country code", "Same price as street-hailing, ~90% of Korean taxis. Kakao <b>Pay</b> won't work → choose <b>“pay driver directly”</b> and pay by card or cash in the car."],
        ["<b>Uber</b> (runs as UT)", "Taxi — 3rd fallback", "✅ existing account", "Licensed local taxis, not private cars. Active in Seoul / Busan / Incheon. Smoothest foreign-card handling of the three; smaller fleet."],
        ["<b>CatchTable Global</b>", "Restaurant booking + remote waitlist", "✅ + foreign Visa/MC/Amex", "The only booking app built for tourists with no KR number. 2,000+ vetted restaurants; lets you take a queue number remotely."],
        ["<b>Klook</b>", "KTX, tickets, tours, eSIM", "✅", "Official Korail partner → real-time KTX/ITX booking in-app, English, foreign cards work. Also a source for eSIMs and the Jeju rental car."],
        ["<b>Subway Korea</b>", "Subway offline", "✅", "Seoul, Busan, Daegu, Daejeon, Gwangju. Offline maps, first/last train times, fares — useful when data hiccups underground."],
        ["<b>KakaoTalk</b>", "Messaging", "✅", "Hotels, rental-car staff, guides and tour operators all message on Kakao. Register at home while your own SMS works."],
        ["<b>WOWPASS</b>", "Payment + transit", "✅", "Companion app for the WOWPASS prepaid FX card (T-money built in). Kiosk locations, balance, FX rate."],
        ["<b>Visit Korea</b> (KTO)", "Info + 1330", "✅", "Official tourism app. <b>1330</b> helpline does live English interpretation — genuinely useful for calling restaurants that don't speak English."]
      ]},

    { t: "h", h: "Tier 2 — nice to have" },
    { t: "list", items: [
      "<b>Shuttle Delivery</b> — food delivery built for foreigners, English end-to-end, all international cards. Smaller selection, mainly Seoul expat areas.",
      "<b>Baemin</b> <span class='kn'>배달의민족</span> — widest selection; English UI and Apple Pay with overseas cards now supported, but signup can still snag.",
      "<b>Coupang Eats</b> — switchable to English, single-order delivery (food arrives hotter). Card acceptance varies by issuer.",
      "<b>Kakao Navi</b> — driving backup for Jeju; quick live traffic.",
      "<b>Trazy</b> — Korea-focused alternative to Klook, sometimes cheaper on SIMs and day tours."
    ]},

    { t: "h", h: "❌ Don't bother — these will fail or waste your time" },
    { t: "list", items: [
      "<b>Kakao Pay / Naver Pay / Toss</b> — all need ARC + Korean 010 + Korean bank account. Dead ends.",
      "<b>KorailTalk app</b> — English UI exists but foreign cards fail and it crashes at payment. Book KTX on <b>letskorail.com</b> (guest checkout with passport) or <b>Klook</b>.",
      "<b>Google Maps for navigation</b> — no walking or driving routes in Korea. Fine only for saving pins.",
      "<b>Tabling</b> (waitlist app) — popular locally but effectively needs a Korean number. CatchTable Global replaces it.",
      "<b>T-map</b> — best nav engine in Korea, but Korean-first UI and verification-gated signup. Use Naver Map, or the rental car's built-in GPS switched to English.",
      "<b>Coupang</b>, <b>Karrot</b> <span class='kn'>당근</span>, Interpark / Melon Ticket — verification-gated."
    ]},

    { t: "h", h: "Pre-flight setup checklist" },
    { t: "check", items: [
      "Install <b>Naver Map + KakaoMap</b>, switch both to English, save your hotels as favourites",
      "Install <b>Papago</b> + download the offline Korean pack; install <b>Subway Korea</b> (map loads on first open)",
      "Register <b>KakaoTalk</b> and <b>Kakao T</b> with your home number — at home, while SMS works",
      "Create <b>k.ride</b> account (Google/Apple login) and add your card — verify it's accepted before you're standing on a curb",
      "Create <b>CatchTable Global</b> account + add card; test-book something to confirm the card clears deposits",
      "<b>Klook</b> account → KTX tickets, eSIM, Jeju car pricing",
      "iPhone: add <b>T-money to Apple Wallet</b>",
      "Install <b>Visit Korea</b>; save <b>1330</b> in contacts",
      "Install the <b>eSIM profile</b> at home on WiFi with the line toggled OFF",
      "Screenshot the essentials — eSIM QR, train ticket, hotel addresses <b>in Korean</b> — in case you land offline"
    ]},

    { t: "ok", h: "<b>The short list:</b> Naver Map · KakaoMap · Papago · k.ride (+ Kakao T as the cheaper fallback) · CatchTable Global · Klook · KakaoTalk · Subway Korea. Everything else is optional." }
  ]
},

/* ──────────────────────  GETTING AROUND (IN-CITY)  ────────────────────── */
{
  id: "around", icon: "🚇", title: "Getting Around",
  blocks: [
    { t: "ok", h: "<b>T-money card</b> — one rechargeable card for subway, bus and most taxis in <b>Seoul, Busan AND Jeju</b>. Buy at any convenience store (CU / GS25 / 7-Eleven) or at the airport: ₩2,500–4,000 for the card, load separately. Top up with cash anywhere; most subway kiosks now take foreign Visa/MC. Free or discounted transfers bus↔subway within 30 min — <b>always tap in AND out</b>." },

    { t: "h", h: "🏙️ Seoul" },
    { t: "list", items: [
      "<b>Subway is the default.</b> Fastest during the day, extensive, English signage everywhere. Base fare ₩1,550.",
      "<b>Climate Card Tourist Pass</b> — unlimited Seoul subway + bus: 1d ₩5,000 / 2d ₩8,000 / 3d ₩10,000 / 5d ₩15,000 (+₩3,000 for the card). Breaks even at ~3 rides/day. Seoul-only: no AREX to the airport, no KTX, useless in Busan/Jeju. Activates immediately on charging.",
      "<b>Taxis are cheap and legit.</b> Base ₩4,800 (1.6 km) then ₩100/131 m; night surcharge 20–40% (22:00–04:00). Most cross-town rides ₩10,000–20,000. No tipping.",
      "Use taxis for: late night (subway closes ~24:00), 3+ people, short awkward hops."
    ]},
    { t: "p", h: "<b>Verdict:</b> public transport by default, taxi at night or when lazy. Both are good here." },

    { t: "h", h: "🌊 Busan" },
    { t: "list", items: [
      "4 subway lines + light rail cover Busan Station – Seomyeon – Jagalchi – Haeundae. The <b>same T-money card works</b> (the local Cashbee card isn't needed).",
      "Day pass ₩5,000 = subway only, usually not worth it.",
      "Sights are more spread out and hilly than Seoul (Gamcheon, Huinnyeoul, Taejongdae). Buses fill the gaps, but <b>taxis are cheap</b> — base ₩4,800, most rides ₩7,000–15,000 — and locals use them freely.",
      "동백패스 (local transit refund pass) = residents only, ignore."
    ]},
    { t: "p", h: "<b>Verdict:</b> subway for the main axis, taxi for hillside and coastal spots. More taxi-heavy than Seoul." },

    { t: "h", h: "🌋 Jeju" },
    { t: "p", h: "Consensus, local and foreign: buses reach maybe half the island and slowly; summer heat makes waiting rough; taxis are scarce outside Jeju City and Seogwipo. <b>A rental car is the recommended option</b> → see the Car Rental tab." },
    { t: "list", items: [
      "<b>Express buses 101</b> (east coast) / <b>102</b> (west coast) loop the island — workable for coastal highlights, but slow.",
      "<b>Tourist shuttles 810-1</b> (east: Bijarim, oreums, Snoopy Garden area) / <b>820-1</b> (west: museums, Camellia Hill) — ₩1,150 per ride or ₩3,000 day ticket, hop-on-hop-off.",
      "<b>1-day bus tours</b> (east or west course, ~$50–70 with lunch and entries) — Korean forums call this the best value for car-free visitors.",
      "<b>Private taxi tour</b> — 8h driver, 3–4 spots in the east OR west per day. Comfortable, priciest.",
      "Kakao T works in Jeju City and Seogwipo; don't count on hailing in rural areas."
    ]},
    { t: "tip", h: "Realistic car-free plan: base in Jeju City, 2 day tours (east + west) + 1 bus/taxi day. Doable, but less freedom and more clock-watching." },

    { t: "h", h: "Taxi vs public transport — bottom line" },
    { t: "list", items: [
      "Seoul / Busan: transit first, taxis freely for nights and short hops — cheap, metered, honest.",
      "Jeju: rent a car, or structure days around tours and shuttles.",
      "Korean taxis are nothing to fear. Scams are rare and tipping doesn't exist."
    ]}
  ]
},

/* ────────────────────────  BETWEEN CITIES  ──────────────────────── */
{
  id: "legs", icon: "🚄", title: "Between Cities",
  blocks: [
    { t: "table",
      head: ["Leg", "Best option", "Time / price", "Notes"],
      rows: [
        ["<b>ICN airport → Seoul</b>", "AREX all-stop to Seoul Station", "~60 min · ~₩4,750 with T-money", "AREX Express: 43 min, ~₩11,000, nonstop. Limousine bus ₩17,000–18,000 door-to-hotel if you have heavy bags."],
        ["<b>Seoul ↔ Busan</b>", "<b>KTX</b> (Seoul Stn → Busan Stn)", "2h15–2h45 · ₩59,800 economy", "Booking opens 1 month ahead; summer trains sell out — book early. Flying saves nothing door-to-door."],
        ["<b>Busan ↔ Jeju</b>", "<b>Fly PUS ↔ CJU</b>", "~55 min · ₩20,000–60,000", "Air Busan / Jeju Air / Jin Air. The direct Busan–Jeju <b>ferry no longer runs</b>. Peak season fills up."],
        ["<b>Jeju ↔ Seoul</b>", "<b>Fly CJU ↔ GMP</b> (Gimpo)", "~1h10 · ₩20,000–65,000", "World's busiest domestic route — flights roughly every 15 min. GMP is <i>inside</i> Seoul (subway lines 5 / 9 / AREX), far closer than ICN."],
        ["<b>Seoul → ICN airport</b>", "AREX, or bus/taxi late at night", "AREX ~60 min · bus ~70 min · taxi ₩65,000–80,000 + tolls", "⚠️ Last AREX from Seoul Station is ~23:00 — too late for a post-midnight flight. Fall back on the late-night airport buses (N-routes) or a taxi."]
      ]},

    { t: "h", h: "Booking channels — what actually works" },
    { t: "list", items: [
      "<b>KTX:</b> book on <b>letskorail.com</b> (guest checkout with passport, Visa/MC accepted) or on <b>Klook</b> (official Korail partner, real-time seats, English).",
      "⚠️ <b>Don't use the KorailTalk app</b> — foreign cards fail and it crashes at payment.",
      "<b>Domestic flights:</b> book direct with Air Busan / Jeju Air / Jin Air, or via Klook/Trazy. Carry-on limits on the LCCs are strict — check before you pack a big bag.",
      "<b>Airport buses:</b> tickets from the kiosk or driver, T-money accepted."
    ]},

    { t: "h", h: "Airports cheat-sheet" },
    { t: "table",
      head: ["Code", "Airport", "Serves", "Getting in/out"],
      rows: [
        ["<b>ICN</b>", "Incheon Intl", "All international flights", "AREX to Seoul Station (43–60 min); limousine buses to most districts; taxi ~₩65–80k. T1 and T2 are far apart — check which is yours."],
        ["<b>GMP</b>", "Gimpo Intl", "Domestic (Jeju, Busan) + some regional intl", "Inside Seoul. Subway lines 5 and 9, plus AREX. ~30 min to central Seoul."],
        ["<b>PUS</b>", "Gimhae Intl (Busan)", "Domestic + regional intl", "Busan–Gimhae light rail → Sasang (Line 2), ~45 min to Seomyeon; taxi ~₩25,000."],
        ["<b>CJU</b>", "Jeju Intl", "Domestic hub", "5 km from Jeju City centre. Airport buses 600/800s across the island; rental-car houses via free shuttle from the Gate 3/5 area (~5 min)."]
      ]},

    { t: "tip", h: "<b>Luggage:</b> Korea's courier services move suitcases hotel→hotel or airport→hotel overnight for ~₩15,000–25,000 per bag. Ask at the hotel front desk or look for the airport's baggage-delivery counter — it beats dragging bags onto a KTX or a beach bus." },
    { t: "tip", h: "Every station has coin lockers (₩2,000–4,000/day, T-money payable). Big stations also have staffed left-luggage. Useful on checkout day." }
  ]
},

/* ──────────────────────  MONEY & PAYMENT  ────────────────────── */
{
  id: "money", icon: "💳", title: "Money & Pay",
  blocks: [
    { t: "p", h: "Currency: <b>Korean Won (KRW)</b>. Rough anchor: ₩1,000 ≈ $0.72. Korea is close to cashless, but not entirely." },

    { t: "h", h: "The four things you can pay with" },
    { t: "table",
      head: ["Method", "What it covers", "Verdict"],
      rows: [
        ["<b>T-money card</b>", "Subway, bus, most taxis (Seoul / Busan / Jeju) + convenience stores", "Essential. ₩2,500–4,000 for the card at any convenience store, load with cash."],
        ["<b>Apple Wallet T-money</b> (iPhone)", "Same as above, straight from the phone", "Works with <b>no identity verification</b>. Set it up as a backup so you're never stuck at a gate."],
        ["<b>WOWPASS card</b>", "Prepaid card loaded with cash foreign currency at kiosks (airport, subway stations, hotels). Acts as a Korean debit card <b>and</b> a T-money card", "Good if you want one card for everything plus decent FX. Skip it if you're happy tapping your own Visa."],
        ["<b>Your own Visa / Mastercard</b>", "Widely accepted — shops, restaurants, taxis", "Works nearly everywhere, but keep cash for the exceptions."]
      ]},

    { t: "warn", h: "Keep <b>₩30,000–50,000 in cash</b> at all times. Traditional markets, small eateries, some ticket kiosks and rural Jeju spots reject foreign cards outright." },

    { t: "h", h: "Dead ends — don't waste time" },
    { t: "list", items: [
      "<b>Kakao Pay / Naver Pay / Toss</b> — every one requires an ARC + Korean 010 number + Korean bank account.",
      "In-app payment inside <b>Kakao T</b> — choose “pay driver directly” instead and pay by card or cash in the car.",
      "<b>Alipay / WeChat Pay</b> — actually accepted at a surprising number of places if you already use them."
    ]},

    { t: "h", h: "Cash, ATMs and exchange" },
    { t: "list", items: [
      "Look for ATMs marked <b>“Global”</b> or <b>“Foreign Card”</b> — at convenience stores (GS25, CU, 7-Eleven), airports and subway stations. Regular Korean bank ATMs often reject foreign cards.",
      "Airport exchange counters have the worst rates; downtown private exchange booths (Myeongdong, Namdaemun) have the best.",
      "<b>WOWPASS kiosks</b> exchange cash notes directly onto the card at competitive rates.",
      "Always choose to be charged in <b>KRW</b>, not your home currency, when a terminal offers the choice."
    ]},

    { t: "h", h: "Tax refund + tipping" },
    { t: "list", items: [
      "<b>Tax refund:</b> spend ₩15,000+ at a store with a “Tax Free” sign, show your passport. Either instant refund at the till, or claim at the airport kiosks before check-in (keep purchases accessible in case of inspection).",
      "<b>Tipping does not exist</b> in Korea — not in restaurants, taxis or hotels. Don't do it; it causes confusion.",
      "Restaurants often have a water dispenser, self-serve side dishes (free refills), and you usually pay at the counter on the way out, not at the table."
    ]}
  ]
},

/* ────────────────────────  SIM & DATA  ──────────────────────── */
{
  id: "sim", icon: "📶", title: "SIM & Data",
  blocks: [
    { t: "p", h: "Coverage is excellent everywhere relevant: Seoul, Busan, Jeju, KTX lines, and inside subway tunnels." },

    { t: "h", h: "The three networks" },
    { t: "list", items: [
      "<b>SK Telecom (SKT)</b> — largest, best rural and Jeju coverage.",
      "<b>KT</b> — strong, the most common tourist SIM at the airport.",
      "<b>LG U+</b> — cheapest, fine in cities, best indoor 5G, weakest in mountains and remote coast."
    ]},
    { t: "p", h: "Every other brand resells one of these three. Don't overthink the brand — check which network it runs on." },

    { t: "h", h: "How much data" },
    { t: "list", items: [
      "Realistic usage: <b>0.5–1.5 GB/day</b> (maps, Papago, KakaoTalk, photo uploads).",
      "<b>10 GB</b> = enough if you're light and back up photos on hotel WiFi.",
      "<b>20 GB</b> = the safe pick for a two-week trip.",
      "<b>Unlimited</b> = worth it if you're driving Jeju — all-day turn-by-turn navigation burns data and there's no WiFi in the car."
    ]},
    { t: "warn", h: "<b>Check how validity is counted.</b> Some plans count <b>calendar days from activation</b> (a “15-day” plan can die at midnight on day 15); others count <b>rolling 24-hour blocks from first data use</b>. Buy a tier with several days of margin — 30-day plans are frequently <i>cheaper</i> than 15-day ones anyway." },

    { t: "h", h: "Option A — eSIM (recommended)" },
    { t: "p", h: "Buy online before flying, install at home on WiFi, activate on landing. No queue, no passport, and your home number stays active for WhatsApp and bank SMS." },
    { t: "list", items: [
      "<b>Airalo</b> — the default recommendation; most reliable, best app.",
      "<b>Saily</b> (by NordVPN) — currently the most-recommended overall; good app, built-in VPN.",
      "<b>Nomad / aloSIM</b> — similar tier; aloSIM can add a real phone number.",
      "<b>Jetpac / eSIM4 / Ezy eSIM</b> — cheapest per GB if you want budget over polish.",
      "<b>esimNB / esimkr</b> — local Korean resellers, full 5G on SKT/LG U+, often the best price for unlimited + hotspot.",
      "Compare live at <b>esimdb.com</b> (aggregates 180+ providers)."
    ]},
    { t: "list", items: [
      "Budget: roughly <b>$20–30 for 20 GB</b>, or <b>~$45–50 for true unlimited</b>.",
      "Confirm your phone is <b>carrier-unlocked and eSIM-capable</b> before buying — data-only tiers are often non-refundable, <i>including</i> for incompatibility.",
      "Check whether <b>hotspot/tethering</b> is allowed — many cheap eSIMs block it.",
      "⚠️ <b>Never delete an eSIM profile mid-trip — it's unrecoverable.</b> Save the QR and confirmation to your photos."
    ]},

    { t: "h", h: "Option B — physical SIM" },
    { t: "table",
      head: ["Where", "Price", "Verdict"],
      rows: [
        ["<b>Pre-order online (Klook/Trazy), collect at the airport desk</b>", "up to 30% off walk-up", "✅ Best. Same counter, QR code, about ten seconds."],
        ["Airport walk-up counter", "₩15,000–60,000", "Fine, just the most expensive way. Zero hassle, passport only. SKT / KT / LG U+ booths in arrivals; most ~07:00–22:00, some 24h."],
        ["Convenience store (GS25 / CU / 7-Eleven)", "slightly cheaper", "⚠️ Stock is hit-or-miss, some stores demand a Korean ID, and clerks can't help with activation."],
        ["Official carrier branch in the city", "—", "❌ Don't bother. Regular branches sell contracts needing an ARC + Korean bank account. Tourist prepaid isn't their product."]
      ]},
    { t: "p", h: "“Unlimited” on airport SIMs usually means <b>1 GB/day at full speed then throttled</b> — still usable for maps and chat. Fallback if you land after the counters close: the carrier <b>roaming centres</b> in central Seoul (e.g. Myeongdong) and tourist phone shops in Myeongdong/Hongdae do serve tourists." },

    { t: "h", h: "Option C — pocket WiFi" },
    { t: "p", h: "Only worth it for 3+ people sharing, or a laptop-heavy work trip. Otherwise it's another device to charge and carry. Skip." },

    { t: "h", h: "⚠️ The Korean-number problem" },
    { t: "p", h: "Many Korean apps require <b>본인인증</b> (real-name verification) tied to a Korean carrier account. Tourist SIMs and eSIMs fail this — even the versions that give you a real 010 number. Affects Kakao T, Naver, Coupang and most ticketing sites." },
    { t: "list", items: [
      "<b>Taxis:</b> use <b>k.ride</b> — Google/Apple login, foreign card, no KR number needed.",
      "<b>Kakao T:</b> register with your home number <i>before</i> the trip while you can still receive SMS.",
      "<b>Restaurants:</b> <b>CatchTable Global</b> books and takes remote queue numbers with no KR number.",
      "A Korean 010 number from a tourist SIM <i>does</i> enable simple SMS-code bookings (restaurants, pop-ups) and lets places call you back — it just won't pass full verification.",
      "Naver Map works fine with no login; only reviews and bookings need an account."
    ]},
    { t: "tip", h: "Keep your home line installed with <b>data roaming OFF</b> — you still want it for WhatsApp and bank SMS. Set the Korean line as the mobile-data line." }
  ]
},

/* ─────────────────────  JEJU CAR RENTAL  ───────────────────── */
{
  id: "car", icon: "🚗", title: "Jeju Car Rental",
  blocks: [
    { t: "warn", h: "Jeju accounts for <b>~44–50% of all rental-car consumer complaints in Korea</b>, and summer is peak complaint season. The risk is real — and almost entirely avoidable if you follow this page." },

    { t: "h", h: "1. Which company" },
    { t: "table",
      head: ["Company", "Rated by", "Notes"],
      rows: [
        ["<b>Lotte Rent-a-Car</b> <span class='kn'>롯데렌터카</span>", "★★★★★ tourists + locals", "Biggest fleet on Jeju. English site + English self-check-in kiosk, own airport shuttle, <b>full-to-full fuel</b> (not mileage-based), high liability limits, attraction coupons in the app. Most expensive of the majors. <b>Safest default for a foreigner.</b>"],
        ["<b>SK Rent-a-Car</b> <span class='kn'>SK렌터카</span>", "★★★★☆", "Same tier as Lotte, slightly cheaper. Free EV charging on their EVs. Runs the Budget desk at CJU."],
        ["<b>Red Cap</b> <span class='kn'>레드캡</span>", "★★★★☆ locals", "3rd biggest on Jeju, priced between the majors and budget. Korean forums praise clean cars and fast returns; offers 슈퍼자차. Weaker English."],
        ["<b>Billycar</b> <span class='kn'>빌리카</span>", "★★★★☆ locals", "SK's budget sub-brand — cheap, painless returns, slightly older cars. Korean-only booking flow."],
        ["<b>Orcar / Jeju Angel Car / Tamra</b>", "★★★☆☆ tourists", "Foreigner-focused, full English booking, some accept your own currency. Smaller fleets — read the insurance wording carefully."],
        ["Klook / Trazy / Rentalcars / DiscoverCars", "agency layer", "They resell the majors. Convenient English prepay, but <b>the binding T&C is the operator's</b> and disputes get slower with a middleman."],
        ["⚠️ <b>“전연령” (all-ages) budget outfits</b>", "AVOID", "Cheap headline price, low insurance limits — the source of most inflated-repair-bill horror stories."],
        ["⚠️ <b>SOCAR / carsharing</b>", "Not viable", "Needs Korean ID + Korean phone verification."]
      ]},
    { t: "ok", h: "<b>Bottom line:</b> Lotte (or SK) direct, in English. Pay the 20–30% premium for the English process, the kiosk, and the fact that a big company has no interest in fighting a tourist over a ₩300,000 bumper." },

    { t: "h", h: "2. What car" },
    { t: "list", items: [
      "<b>Solo or 2 people: compact</b> — Kia Morning, Ray, or Hyundai Avante/i30 class. Tourist alleys, oreum trailhead car parks and Seogwipo old town are tight; small is easier and cheaper.",
      "<b>Automatic</b> — assume it; manual is rare in Korea.",
      "<b>EV vs petrol:</b> Jeju has Korea's best charging network and EVs climb the hill roads well. <b>But</b> some chargers need a Korean RFID card or an app with Korean phone verification — only take an EV if the company hands you a working charge card <i>and</i> you confirm it works at non-branded chargers. Otherwise petrol is the low-friction choice.",
      "Do <b>not</b> rent big or premium — higher deductible tiers, harder parking, more to scratch."
    ]},

    { t: "h", h: "3. Booking and price" },
    { t: "list", items: [
      "<b>Peak-summer compact incl. full CDW: ₩60,000–120,000/day</b> (₩250,000–450,000 for 4 days). Off-season equivalents are ₩27,000–45,000/day — don't anchor on those.",
      "Book <b>months ahead</b> for August; the best-value cars go first and prices only climb.",
      "Compare: Korean sites are cheapest (jeju.com, dolharupang.com, carmore.kr) but expect a Korean phone number. English: Lotte's own site (lotterentacar.net/hp/eng), SK, Klook, Trazy, DiscoverCars.",
      "Register an account before booking — members get meaningfully lower rates plus attraction coupons.",
      "<b>Cancellation reality:</b> typically free until <b>72h before pickup</b>, then 10% (72h) / 30% (48h) / 50% (24h), and <b>₩0 refund after 18:00 the day before</b>. Early return = no refund at all, including the insurance portion.",
      "Pick up and return at <b>Jeju Airport (CJU)</b> — free shuttle from the Gate 3/5 area to the Rent-a-Car House, ~5 min."
    ]},

    { t: "h", h: "4. Documents required at the counter (all originals)" },
    { t: "check", items: [
      "<b>Passport</b>",
      "<b>International Driving Permit — the physical booklet.</b> Photocopies, PDFs and photos are explicitly rejected. Must be stamped for class <b>B, D or E</b>. Must come from your country's official issuer — private online “international licence” sellers are not accepted. Valid 1 year from your date of entry to Korea; they may ask for the passport stamp. <b>Cannot be issued inside Korea — get it before flying.</b>",
      "<b>Your home driver's licence</b> — the IDP is only a translation and is void without it. Must have been held ≥1 year.",
      "<b>Credit or debit card in the driver's name</b> — cash is not accepted. Also used to hold traffic-fine liability.",
      "<b>A local address in Korea + contact number</b> — i.e. your Jeju hotel name/address and your phone."
    ]},
    { t: "list", items: [
      "<b>Age 21–79.</b> Under-30 surcharges apply: under 26 ≈ ₩25,000/day, 26–29 ≈ ₩6,000/day.",
      "Only drivers <b>named on the rental agreement</b> are insured. An unnamed driver = zero cover.",
      "Extending the rental without authorisation <b>voids the insurance</b>."
    ]},

    { t: "h", h: "5. Insurance — the single most important choice" },
    { t: "table",
      head: ["Tier", "Korean", "Reality"],
      rows: [
        ["Basic CDW", "자차 / 일반자차", "Deductible (면책금) ≈ 20% of repair cost, always charged. Plus 휴차보상료. This is where the surprise bills come from."],
        ["Full CDW", "<b>완전자차</b>", "Deductible ₩0 <b>but with a repair cap of ₩2M–5M</b>, and the cap sometimes applies only to car-to-car accidents."],
        ["<b>Super CDW</b>", "<b>슈퍼자차</b>", "Deductible ₩0, no cap, covers single-vehicle accidents, waives 휴차보상료. Created specifically because of customer complaints."]
      ]},
    { t: "ok", h: "<b>Take 슈퍼자차 (Super CDW) if offered, otherwise 완전자차 with the highest cap.</b> The premium (~₩15,000–25,000/day) is cheap next to a ₩300,000 “bumper scuff” invoice. Korean brands are usually available at <b>Zero Excess</b>; foreign-brand cars often carry a ₩300,000 excess — another reason to rent Korean." },
    { t: "p", h: "<b>Ask and get in writing before paying:</b>" },
    { t: "list", items: [
      "Does the cover apply to <b>단독사고</b> (single-vehicle — hitting a wall or curb), not just car-to-car?",
      "Are <b>tires, wheels, glass, underbody and side mirrors</b> included? Frequently excluded.",
      "Is <b>휴차보상료</b> (loss-of-operation fee) waived? If not, how is it calculated? It's typically 50% of the daily rate per repair day, and it's the most commonly inflated line item.",
      "What is the repair cap, in ₩?"
    ]},

    { t: "h", h: "6. Red flags in the terms" },
    { t: "list", items: [
      "<b>Cheap headline price with a high 면책금.</b> The deductible is the actual price.",
      "<b>“완전자차” that only covers car-to-car.</b> A scrape against a stone wall on a farm road then falls entirely on you. Very common wording trap.",
      "<b>휴차보상료 with no formula stated.</b> A blank cheque. Documented case: a bumper scratch billed at ₩300,000 repair <i>plus</i> a loss-of-operation fee higher than the rental itself.",
      "<b>Lump-sum repair charges with no itemized estimate.</b> You're entitled to a written 수리견적서 + 정비내역서. Refuse to pay without it — many bills shrink the moment you ask.",
      "<b>Mileage-based fuel charging</b> instead of full-to-full. Prefer full-to-full.",
      "<b>Refuelling at the petrol stations next to the Rent-a-Car House</b> — notably overpriced. Fill up elsewhere before returning.",
      "<b>Pre-existing damage not written into the contract.</b> If it's not on the form, it becomes yours.",
      "<b>Traffic fines</b> get billed to the rental company, which passes them on <b>plus an admin fee</b>, often to your card weeks later."
    ]},

    { t: "h", h: "7. Non-negotiable habits at pickup and return" },
    { t: "check", items: [
      "<b>Video the entire car before driving off</b>, narrating: all four sides, close-ups of every scratch and dent, curb rash on the wheels, bumpers, roof",
      "<b>Film the dashboard</b> — fuel gauge + odometer",
      "<b>Film the interior</b> — seats, marks",
      "<b>Get pre-existing damage written onto the contract</b>, then sign",
      "Ask them to switch the built-in GPS to <b>English</b>",
      "<b>Repeat the identical video at return, with a staff member present.</b> Don't just drop the keys and run for the flight",
      "Keep the files until the credit-card statement clears",
      "<b>Pay by credit card</b> so a disputed charge can be contested with the issuer"
    ]},

    { t: "h", h: "8. If something goes wrong" },
    { t: "list", items: [
      "Accident: <b>112</b> police (get an official report), <b>119</b> for injuries. Notify the rental company immediately. Photograph positions, damage, plates.",
      "<b>Never sign a Korean-only document you don't understand.</b> Call <b>1330</b> (Korea Travel Hotline, free, 24/7, English) — they interpret live, on the spot.",
      "Overcharge: demand the itemized estimate in writing, dispute politely in writing, then escalate to the <b>Korea Consumer Agency, 1372</b>. You can pursue this after leaving Korea — which is exactly why the pickup video matters."
    ]},

    { t: "h", h: "9. Driving on Jeju" },
    { t: "list", items: [
      "Right-hand traffic. Roads are good and signage is bilingual.",
      "<b>Speed cameras everywhere</b> — fixed, average-speed sections, tunnels, and 30 km/h school/senior zones with heavy fines. Naver Map in English mode gives camera alerts; the built-in T-map does too. <b>Do not rely on Google Maps in Korea.</b>",
      "Jeju has a high accident rate for its size. Locals drive assertively; scooters and farm vehicles appear on rural roads.",
      "<b>Parking:</b> mostly pay-by-plate on exit in city garages. Jeju City and Seogwipo old-town alleys are tight. Keep the <b>phone-number plate</b> the rental gives you on the dashboard — it's expected in Korea.",
      "<b>1100 Road</b> is a great drive, but the 1100 Highland rest-area car park is tiny — arrive early or don't stop.",
      "<b>Summer is typhoon season.</b> Have a wet-weather plan; coastal and Hallasan roads get foggy and slick. Check the forecast before committing to a long east or west day."
    ]}
  ]
},

/* ─────────────────────  GOOD TO KNOW  ───────────────────── */
{
  id: "know", icon: "ℹ️", title: "Good to Know",
  blocks: [
    { t: "h", h: "🚨 Emergency + useful numbers" },
    { t: "table",
      head: ["Number", "What"],
      rows: [
        ["<b>112</b>", "Police"],
        ["<b>119</b>", "Ambulance / fire"],
        ["<b>1330</b>", "Korea Travel Hotline — free, 24/7, live English interpretation. Will phone a restaurant or a rental desk <i>for</i> you and translate on the line. The single most useful number in the country."],
        ["<b>1372</b>", "Korea Consumer Agency — for billing disputes (rental cars, overcharging)."],
        ["<b>120</b>", "Seoul Dasan call centre — city info, English available."]
      ]},
    { t: "p", h: "112 and 119 work from any phone regardless of SIM or carrier." },

    { t: "h", h: "🔌 Practical basics" },
    { t: "list", items: [
      "<b>Power:</b> 220V, 60Hz, plug type <b>C/F</b> (the round two-pin European type). Bring an adapter.",
      "<b>Tap water</b> is officially safe; most Koreans still drink filtered or bottled. Free water dispensers in every restaurant.",
      "<b>Public WiFi</b> is everywhere and free — subway, buses, cafés, most public spaces.",
      "<b>Convenience stores</b> (CU, GS25, 7-Eleven, Emart24) are on every corner and do far more than snacks: T-money top-ups, ATMs, hot food, umbrellas, phone charging.",
      "<b>Toilets</b> are clean, free and plentiful — subway stations, department stores, cafés. Carry tissues anyway."
    ]},

    { t: "h", h: "🙇 Etiquette" },
    { t: "list", items: [
      "<b>Two hands</b> when giving or receiving anything — money, cards, a glass, a business card. Or one hand with the other touching your forearm.",
      "<b>Shoes off</b> in homes, temples, guesthouses, traditional restaurants with floor seating, and some fitting rooms.",
      "<b>Pouring drinks:</b> never pour your own; pour for others, and hold your glass with two hands when someone pours for you. Turn slightly away when drinking with elders.",
      "<b>Don't tip.</b> Anywhere. It causes confusion.",
      "<b>Subway:</b> priority seats (pink/marked) stay empty even when the car is packed — don't sit in them. Keep voices low; nobody talks on the phone.",
      "<b>Chopsticks:</b> never stand them upright in rice (funeral imagery). The spoon is for rice and soup, chopsticks for everything else.",
      "<b>Side dishes (반찬) are free and refillable</b> — just ask.",
      "Blowing your nose at the table is rude; sniffing is fine. Loud slurping of noodles is completely normal.",
      "Wearing a mask when sick is normal and appreciated, not odd."
    ]},

    { t: "h", h: "☀️ Weather — Korean summer" },
    { t: "list", items: [
      "Peak summer is <b>hot and humid, ~26–34°C</b>, with high humidity that makes it feel worse. Air conditioning everywhere indoors.",
      "<b>Monsoon (장마)</b> tail-end can linger into early August; <b>typhoon season</b> runs through the summer and mainly threatens Jeju and the south coast.",
      "Plan outdoor sights and hikes for <b>early morning or evening</b>; museums, markets, malls and cafés for the 12:00–16:00 furnace.",
      "Carry: a compact umbrella (doubles as sun shade), sunscreen, a hand fan, and a change of shirt on hiking days.",
      "Build <b>flexibility into Jeju</b> — there's no weather buffer on an island in typhoon season."
    ]},

    { t: "h", h: "🎌 Holidays worth knowing" },
    { t: "list", items: [
      "<b>Gwangbokjeol / Liberation Day (Aug 15)</b> — national holiday. Most shops and attractions stay <b>open</b>; royal palaces are often <b>free</b>. Celebrations concentrate around <b>Gwanghwamun Square</b> (parade, performances), <b>Bosingak Pavilion</b> in Jongno (bell-ringing ceremony, 33 rings, ~11:30), <b>Seoul Plaza / City Hall</b> (outdoor performances) and <b>Seodaemun Prison History Hall</b>. The whole Gwanghwamun–Jongno–City Hall zone is walkable and flies the Taegeukgi.",
      "Expect heavier domestic travel and fuller trains/flights around any public holiday — book intercity legs earlier.",
      "Many museums close on <b>Mondays</b>; palaces close on <b>Mondays or Tuesdays</b> (Gyeongbokgung: Tue, Changdeokgung: Mon). Always check before building a day around one."
    ]},

    { t: "h", h: "🛂 Entry" },
    { t: "list", items: [
      "<b>K-ETA</b> — Korea's electronic travel authorisation. Whether it's required depends on your passport and on temporary exemption lists that change. Check the official site (k-eta.go.kr) well before flying; apply at least 72h ahead if needed.",
      "Fill in the <b>Q-CODE</b> health declaration online in advance if requested — it saves a queue on arrival.",
      "Have your first night's <b>accommodation address</b> written down (in Korean if possible) for the arrival card."
    ]},

    { t: "h", h: "🛡️ Safety" },
    { t: "list", items: [
      "Korea is one of the safest countries in the world — walking anywhere at 2am is normal, and people leave laptops on café tables to hold their seat.",
      "The main real risks are <b>heat</b>, <b>traffic</b> (scooters on pavements, drivers turning right on red) and <b>overcharging in tourist markets</b> — confirm prices before ordering at market stalls.",
      "Pharmacies (약국) are everywhere; pharmacists often speak some English. Larger hospitals have international clinics."
    ]}
  ]
}

];
