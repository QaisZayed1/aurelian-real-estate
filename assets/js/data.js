/* Aurelian — site data (concept project) */
window.AUR = {
  agents: [
    { id: "eleanor-vance", name: "Eleanor Vance", role: "Founding Partner", area: "Gold Coast", langs: ["English", "French"], phone: "(312) 555-0142", years: 27, sold: "$640M", deals: 312, rating: 4.9,
      bio: "Eleanor founded Aurelian in 1999 after a decade at a Paris auction house. She represents the Gold Coast's most private buyers and has closed more penthouse sales above $5M than any agent in the city." },
    { id: "marcus-hale", name: "Marcus Hale", role: "Senior Partner", area: "Streeterville", langs: ["English", "Spanish"], phone: "(312) 555-0187", years: 19, sold: "$410M", deals: 248, rating: 4.9,
      bio: "A former structural engineer, Marcus reads a building like a blueprint. Clients rely on him for new developments, pre-construction contracts and lakefront towers in Streeterville." },
    { id: "sofia-reyes", name: "Sofia Reyes", role: "Partner", area: "Lincoln Park", langs: ["English", "Spanish", "Portuguese"], phone: "(312) 555-0119", years: 14, sold: "$265M", deals: 196, rating: 5.0,
      bio: "Sofia specializes in historic greystones and family homes around Lincoln Park. She grew up two blocks from the zoo and knows every school boundary by heart." },
    { id: "daniel-okafor", name: "Daniel Okafor", role: "Associate Partner", area: "West Loop", langs: ["English", "Igbo"], phone: "(312) 555-0163", years: 11, sold: "$188M", deals: 154, rating: 4.8,
      bio: "Daniel covers the West Loop's converted warehouses and new glass lofts. Before real estate he ran restaurant openings on Randolph Street, so he knows the neighborhood from the inside." },
    { id: "hana-mori", name: "Hana Mori", role: "Senior Advisor", area: "River North", langs: ["English", "Japanese"], phone: "(312) 555-0105", years: 9, sold: "$142M", deals: 121, rating: 4.9,
      bio: "Hana advises international buyers relocating to Chicago, handling everything from remote viewings to closing. Her calm process is the reason most of her clients come from referrals." },
    { id: "julian-brandt", name: "Julian Brandt", role: "Rentals Director", area: "Streeterville", langs: ["English", "German"], phone: "(312) 555-0174", years: 12, sold: "$96M", deals: 410, rating: 4.8,
      bio: "Julian leads Aurelian's luxury rental desk, matching executives and families with furnished residences on flexible terms, often within a week of first contact." }
  ],

  listings: [
    { id: "astor-penthouse", title: "The Astor Penthouse", address: "1300 N Astor St, PH", area: "Gold Coast", type: "Penthouse", mode: "buy", price: 5450000, beds: 4, baths: 5, sqft: 6200, year: 2019, tag: "Exclusive", agent: "eleanor-vance", imgs: ["p299", "p1078", "p1008", "p378", "p42", "p546"], days: 3,
      text: "A full-floor penthouse above the Gold Coast with 360° views from the lake to the Loop. Private elevator, 14-foot ceilings, a chef's kitchen in Italian marble and a 1,800 sq ft wraparound terrace." },
    { id: "lakeview-42", title: "Lakeview Tower, Residence 42", address: "400 E Randolph St, 42A", area: "Streeterville", type: "Condo", mode: "buy", price: 2890000, beds: 3, baths: 3, sqft: 3100, year: 2021, tag: "New", agent: "marcus-hale", imgs: ["p1031", "p378", "p1008", "p42", "p1067"], days: 6,
      text: "Corner residence on the 42nd floor with floor-to-ceiling glass on two sides, a private lake-facing balcony and full access to the tower's spa, pool and residents' lounge." },
    { id: "oak-street-loft", title: "Oak Street Loft", address: "71 E Oak St, 5", area: "Gold Coast", type: "Loft", mode: "buy", price: 2150000, beds: 2, baths: 2, sqft: 2400, year: 1928, tag: "Price drop", agent: "eleanor-vance", imgs: ["p410", "p504", "p42", "p1008"], days: 12,
      text: "A converted 1928 department store, now a boutique building of eight lofts. Original steel columns, oak floors and oversized arched windows above Oak Street's boutiques." },
    { id: "burton-greystone", title: "Burton Place Greystone", address: "1436 N Burton Pl", area: "Gold Coast", type: "Townhouse", mode: "buy", price: 4275000, beds: 5, baths: 4, sqft: 5400, year: 1891, tag: "Exclusive", agent: "eleanor-vance", imgs: ["p308", "p42", "p546", "p1008"], days: 21,
      text: "A landmark 1891 greystone restored over four years. Five floors, a private garden, a two-car coach house and an elevator hidden behind the original library panelling." },
    { id: "river-north-sky", title: "River North Sky Residence", address: "1 W Superior St, 3801", area: "River North", type: "Penthouse", mode: "buy", price: 3650000, beds: 3, baths: 4, sqft: 3800, year: 2022, tag: "New", agent: "hana-mori", imgs: ["p1048", "p378", "p1008", "p504"], days: 2,
      text: "A sky residence on the 38th floor with a double-height living room, a private terrace facing the river and direct elevator access from the tower's motor court." },
    { id: "lincoln-park-manor", title: "Lincoln Park Manor", address: "2150 N Lincoln Park W", area: "Lincoln Park", type: "Single-family", mode: "buy", price: 6200000, beds: 6, baths: 6, sqft: 7900, year: 1907, tag: "Exclusive", agent: "sofia-reyes", imgs: ["p164", "p546", "p42", "p1008"], days: 9,
      text: "One of the few freestanding manors facing the park, set on a double lot with a walled garden, a carriage house and views across the lagoon to the skyline." },
    { id: "armitage-row", title: "Armitage Row House", address: "1022 W Armitage Ave", area: "Lincoln Park", type: "Townhouse", mode: "buy", price: 1895000, beds: 4, baths: 3, sqft: 3300, year: 1899, tag: "", agent: "sofia-reyes", imgs: ["p441", "p504", "p42"], days: 15,
      text: "A Victorian row house on a quiet stretch of Armitage with a renovated kitchen, a roof deck and a garden that backs onto a private alley garage." },
    { id: "fulton-market-loft", title: "Fulton Market Loft", address: "1000 W Fulton Market, 4C", area: "West Loop", type: "Loft", mode: "buy", price: 1325000, beds: 2, baths: 2, sqft: 2100, year: 1912, tag: "Open house", agent: "daniel-okafor", imgs: ["p371", "p504", "p0", "p1008"], days: 4,
      text: "A timber loft in a former cold-storage building, steps from Fulton Market's restaurants. Exposed brick, 13-foot ceilings and a private deck facing the skyline." },
    { id: "morgan-glass-house", title: "Morgan Street Glass House", address: "180 N Morgan St", area: "West Loop", type: "Single-family", mode: "buy", price: 3150000, beds: 4, baths: 4, sqft: 4600, year: 2020, tag: "New", agent: "daniel-okafor", imgs: ["p952", "p378", "p1008", "p42"], days: 7,
      text: "An architect-designed glass and steel house with a central courtyard, a green roof and a heated garage, built on one of the last single-family lots in the West Loop." },
    { id: "kinzie-river-condo", title: "Kinzie Riverfront Condo", address: "333 W Kinzie St, 1704", area: "River North", type: "Condo", mode: "buy", price: 985000, beds: 2, baths: 2, sqft: 1650, year: 2016, tag: "", agent: "hana-mori", imgs: ["p826", "p1008", "p504"], days: 18,
      text: "A bright two-bedroom on the river with a split floor plan, a wide balcony over the water taxi stop and a building with a 24-hour doorman and fitness center." },
    { id: "streeterville-pied", title: "Streeterville Pied-à-Terre", address: "500 N Lake Shore Dr, 2210", area: "Streeterville", type: "Condo", mode: "buy", price: 1240000, beds: 1, baths: 2, sqft: 1500, year: 2014, tag: "Price drop", agent: "marcus-hale", imgs: ["p1029", "p378", "p1008"], days: 26,
      text: "A refined one-bedroom with a den on Lake Shore Drive, finished in walnut and brass, with direct views of Navy Pier and the lake from every room." },
    { id: "gold-coast-tower-18", title: "Gold Coast Tower, 18th Floor", address: "1100 N Dearborn St, 1801", area: "Gold Coast", type: "Condo", mode: "buy", price: 1680000, beds: 3, baths: 3, sqft: 2600, year: 2008, tag: "", agent: "eleanor-vance", imgs: ["p945", "p1008", "p42"], days: 31,
      text: "A full-service building on Dearborn with a three-bedroom corner unit, two balconies and a kitchen redone in 2024 with Gaggenau appliances." },
    /* rentals */
    { id: "lakefront-furnished", title: "Lakefront Furnished Residence", address: "800 N Lake Shore Dr, 3105", area: "Streeterville", type: "Condo", mode: "rent", price: 12500, beds: 3, baths: 3, sqft: 2800, year: 2018, tag: "Furnished", agent: "julian-brandt", imgs: ["p1067", "p378", "p1008", "p42"], days: 1,
      text: "A fully furnished lakefront residence with hotel-style services, weekly housekeeping and flexible 6 to 24-month terms." },
    { id: "west-loop-studio-loft", title: "West Loop Studio Loft", address: "900 W Randolph St, 6", area: "West Loop", type: "Loft", mode: "rent", price: 4200, beds: 1, baths: 1, sqft: 1100, year: 1915, tag: "", agent: "daniel-okafor", imgs: ["p315", "p504", "p0"], days: 5,
      text: "An open loft in a brick warehouse conversion with a mezzanine bedroom, original timber beams and Randolph Street's restaurant row at the door." },
    { id: "astor-townhouse-rent", title: "Astor Street Townhouse", address: "1520 N Astor St", area: "Gold Coast", type: "Townhouse", mode: "rent", price: 18000, beds: 5, baths: 5, sqft: 5200, year: 1895, tag: "Exclusive", agent: "julian-brandt", imgs: ["p308", "p546", "p42", "p1008"], days: 8,
      text: "A historic townhouse available for a one-year lease, with a garden, a library, staff quarters and a two-car garage." },
    { id: "river-north-2br-rent", title: "River North Two-Bedroom", address: "11 W Erie St, 2902", area: "River North", type: "Condo", mode: "rent", price: 6800, beds: 2, baths: 2, sqft: 1600, year: 2019, tag: "New", agent: "hana-mori", imgs: ["p1048", "p1008", "p504"], days: 3,
      text: "A new two-bedroom high on Erie Street with a skyline balcony, a rooftop pool and a building concierge." },
    { id: "lincoln-park-garden-rent", title: "Lincoln Park Garden Flat", address: "2240 N Cleveland Ave, 1", area: "Lincoln Park", type: "Condo", mode: "rent", price: 5200, beds: 3, baths: 2, sqft: 1900, year: 1902, tag: "", agent: "sofia-reyes", imgs: ["p164", "p42", "p1008"], days: 14,
      text: "A garden-level flat in a restored greystone, with a private patio, a fireplace and the park two blocks away." },
    { id: "streeterville-penthouse-rent", title: "Streeterville Sky Penthouse", address: "60 E Grand Ave, PH2", area: "Streeterville", type: "Penthouse", mode: "rent", price: 24000, beds: 4, baths: 5, sqft: 4800, year: 2023, tag: "Furnished", agent: "julian-brandt", imgs: ["p1031", "p378", "p1008", "p546"], days: 2,
      text: "A furnished penthouse with a private rooftop, a plunge pool and panoramic views, leased with full concierge and car service." }
  ],

  areas: [
    { id: "gold-coast", name: "Gold Coast", img: "p945", median: 2450000, change: 6.2, walk: 98, homes: 46, text: "Mansions, Astor Street greystones and penthouses a block from Oak Street Beach." },
    { id: "streeterville", name: "Streeterville", img: "p1029", median: 1380000, change: 4.8, walk: 97, homes: 38, text: "Lakefront towers, Navy Pier and the city's highest concentration of full-service buildings." },
    { id: "river-north", name: "River North", img: "p826", median: 1150000, change: 5.1, walk: 99, homes: 29, text: "Galleries, restaurants and new glass towers along the north bank of the river." },
    { id: "lincoln-park", name: "Lincoln Park", img: "p164", median: 1720000, change: 7.4, walk: 92, homes: 34, text: "Tree-lined streets, Victorian row houses and 1,200 acres of park along the lake." },
    { id: "west-loop", name: "West Loop", img: "p371", median: 980000, change: 8.9, walk: 96, homes: 27, text: "Warehouse lofts, Fulton Market's dining scene and the city's fastest-growing skyline." }
  ],

  developments: [
    { id: "aurora-lakeshore", name: "Aurora Lakeshore", area: "Streeterville", img: "p1031", floors: 62, units: 240, done: 78, completion: "Q3 2026", from: 1450000,
      steps: ["Land acquired", "Permits approved", "Structure topped out", "Interiors", "Move-in"], step: 3 },
    { id: "the-kinzie", name: "The Kinzie", area: "River North", img: "p1048", floors: 41, units: 128, done: 45, completion: "Q2 2027", from: 890000,
      steps: ["Land acquired", "Permits approved", "Structure topped out", "Interiors", "Move-in"], step: 2 },
    { id: "fulton-yards", name: "Fulton Yards", area: "West Loop", img: "p1078", floors: 24, units: 86, done: 96, completion: "Q1 2026", from: 1120000,
      steps: ["Land acquired", "Permits approved", "Structure topped out", "Interiors", "Move-in"], step: 4 }
  ],

  units: {
    "aurora-lakeshore": [["1801", 2, 1420, 18, 1450000, "Available"], ["2403", 2, 1580, 24, 1620000, "Reserved"], ["3102", 3, 2240, 31, 2380000, "Available"], ["4405", 3, 2610, 44, 2950000, "Available"], ["5801", 4, 3900, 58, 4800000, "Sold"], ["PH62", 5, 6100, 62, 9200000, "Available"]],
    "the-kinzie": [["0904", 1, 920, 9, 890000, "Available"], ["1502", 2, 1350, 15, 1240000, "Available"], ["2201", 2, 1480, 22, 1390000, "Reserved"], ["3003", 3, 2050, 30, 1980000, "Available"], ["PH41", 4, 3600, 41, 4100000, "Available"]],
    "fulton-yards": [["301", 2, 1500, 3, 1120000, "Sold"], ["704", 2, 1620, 7, 1260000, "Available"], ["1202", 3, 2100, 12, 1690000, "Sold"], ["1801", 3, 2300, 18, 1940000, "Reserved"], ["PH24", 4, 3400, 24, 3350000, "Available"]]
  },

  posts: [
    { id: "q4-market-report", cat: "Market reports", title: "Chicago luxury market, Q4 2026: inventory tightens above $3M", date: "Dec 2, 2026", read: 8, img: "p1067", feat: true,
      text: "Sales above $3M rose 14% year over year while active listings fell to their lowest level since 2015. Here is what that means for buyers planning a spring move." },
    { id: "gold-coast-greystones", cat: "Neighborhoods", title: "Inside the Gold Coast's last unrenovated greystones", date: "Nov 24, 2026", read: 6, img: "p308",
      text: "Fewer than thirty remain. We walked the blocks between Astor and State to see what's left and what restoration really costs." },
    { id: "pre-construction-guide", cat: "Buying guides", title: "Buying pre-construction: deposits, timelines and what to negotiate", date: "Nov 15, 2026", read: 9, img: "p1031",
      text: "Pre-construction can mean better prices and floor choice, but the contract is different. A partner's checklist before you sign." },
    { id: "staging-that-sells", cat: "Selling", title: "Staging that sells: what buyers notice in the first 30 seconds", date: "Nov 3, 2026", read: 5, img: "p42",
      text: "Light, scent and a clear path through the home. Our stylists share the small changes that moved properties within two weeks." },
    { id: "west-loop-next", cat: "Neighborhoods", title: "West Loop after the boom: is it still a buyer's neighborhood?", date: "Oct 27, 2026", read: 7, img: "p371",
      text: "Prices have climbed 9% in a year. We look at which blocks still offer value and where the next wave of development is headed." },
    { id: "mortgage-rates-2027", cat: "Market reports", title: "Jumbo mortgage rates going into 2027: three scenarios", date: "Oct 18, 2026", read: 6, img: "p1029",
      text: "Our lending partners break down the likely paths for jumbo rates next year and how each one changes your buying power." },
    { id: "relocating-to-chicago", cat: "Buying guides", title: "Relocating to Chicago: a first-month guide for international buyers", date: "Oct 9, 2026", read: 10, img: "p826",
      text: "Banking, schools, neighborhoods and remote closings. Everything our international clients ask in their first four weeks." }
  ],

  /* median $ price index, 2019–2026 (quarterly averages, thousands) */
  index: { labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    "Gold Coast": [1820, 1760, 1940, 2080, 2150, 2240, 2310, 2450], "Streeterville": [1090, 1040, 1120, 1210, 1240, 1290, 1320, 1380], "West Loop": [690, 700, 760, 820, 860, 900, 940, 980] },

  reviews: [
    { by: "James & Claire W.", where: "Bought in Gold Coast", stars: 5, text: "Eleanor found us a home that never reached the market. Three viewings, one offer, and she handled every detail of a very complex closing." },
    { by: "Arjun P.", where: "Sold in West Loop", stars: 5, text: "Our loft sold in nine days, above asking. The photography, the staging advice and the weekly reports were on a different level." },
    { by: "Mei L.", where: "Relocated from Tokyo", stars: 5, text: "I bought my apartment without flying in until closing. Hana's video tours were so thorough that nothing surprised me on move-in day." }
  ]
};
