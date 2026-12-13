import type { Port } from "@/content/types";

const port: Port = {
  slug: "port-everglades",
  name: "Port Everglades",
  shortName: "Everglades",
  city: "Fort Lauderdale",
  lat: 26.0985,
  lng: -80.123,
  mapLabel: "Port Everglades north cruise terminals, Fort Lauderdale, Florida",
  summary:
    "Fort Lauderdale's cruise port has two terminal clusters. The hotels that matter line SE 17th Street, the beach, and the airport next door.",
  airportCode: "FLL",
  airportName: "Fort Lauderdale-Hollywood International Airport",
  driveSummary:
    "FLL is next to the port. Many passengers are at the ship in well under 20 minutes when traffic is light.",
  cruiseLines: [
    "Royal Caribbean",
    "Celebrity Cruises",
    "Princess Cruises",
    "Holland America",
    "Disney Cruise Line",
    "Carnival Cruise Line",
  ],
  terminals: [
    {
      name: "Terminal 2",
      address: "1801 SE 20th Street, Fort Lauderdale, FL 33316",
      notes:
        "North end, through the SE 17th Street entrance beside the convention center. Princess calls it its preferred terminal. Park in the Heron Parking Garage.",
    },
    {
      name: "Terminal 4",
      address: "1800 SE 20th Street, Fort Lauderdale, FL 33316",
      notes:
        "Across from Terminal 2 at the north end. Disney lists it for Port Everglades sailings. Park in the Heron Parking Garage.",
    },
    {
      name: "Terminal 19",
      address: "2019 Eller Drive, Fort Lauderdale, FL 33316",
      notes:
        "South complex, closer to the airport side of the port. Holland America lists it. Park in the Palm Parking Garage.",
    },
    {
      name: "Terminal 21",
      address: "2021 Eller Drive, Fort Lauderdale, FL 33316",
      notes:
        "South complex. Holland America lists it. Park in the Palm Parking Garage.",
    },
    {
      name: "Terminal 26",
      address: "2026 Eller Drive, Fort Lauderdale, FL 33316",
      notes:
        "South complex. Holland America and Disney both list it. Park in the Palm Parking Garage.",
    },
    {
      name: "Terminals 18, 25, and 29",
      address: "South complex, off Eisenhower Boulevard and Eller Drive",
      notes:
        "Other south-side terminals used by Celebrity, Royal Caribbean, and other lines depending on the ship. The Palm Parking Garage serves 25 and 29, with a shuttle to 29. Terminal 18 uses surface Lot 18. Use the address on your boarding documents. Not a walk from the 17th Street hotels.",
    },
  ],
  hotels: [
    {
      id: "hilton-marina-fll",
      name: "Hilton Fort Lauderdale Marina",
      address: "1881 SE 17th Street, Fort Lauderdale",
      area: "SE 17th Street",
      lat: 26.1019812,
      lng: -80.1201144,
      tags: ["terminal", "park", "shuttle", "luxury"],
      note: "On the Intracoastal at the 17th Street entrance to the north terminals. One of the closest full-service hotels to Terminals 2 and 4. Ask which terminals any shuttle or package actually serves. The south terminal group is a separate drive.",
    },
    {
      id: "embassy-17th",
      name: "Embassy Suites by Hilton Fort Lauderdale 17th Street",
      address: "1100 SE 17th Street, Fort Lauderdale",
      area: "SE 17th Street",
      lat: 26.0996354,
      lng: -80.131464,
      tags: ["terminal", "park", "shuttle", "family"],
      note: "All-suite hotel on the 17th Street corridor, a short distance from the north port entrance and the convention center. The suite layout suits families. Confirm whether parking for a full cruise is included or sold as its own package.",
    },
    {
      id: "hie-17th",
      name: "Holiday Inn Express Fort Lauderdale Cruise-Airport",
      address: "1500 SE 17th Street Causeway, Fort Lauderdale",
      area: "SE 17th Street",
      lat: 26.1000564,
      lng: -80.1271678,
      tags: ["terminal", "park", "shuttle", "budget"],
      note: "Limited-service hotel on the causeway between the airport area and the north terminals. The name is aimed at cruise passengers. Read the parking terms anyway. A cruise-airport name is not a contract.",
    },
    {
      id: "esa-17th",
      name: "Extended Stay America Premier Suites Fort Lauderdale Convention Center Cruise Port",
      address: "1450 SE 17th Street, Fort Lauderdale",
      area: "SE 17th Street",
      lat: 26.0998927,
      lng: -80.1280107,
      tags: ["terminal", "park", "budget", "family"],
      note: "Suite hotel on 17th Street for passengers who want a kitchen and a lower rate than the marina hotels. Ask about a park-and-cruise rate and which terminal group a transfer would use.",
    },
    {
      id: "hyatt-place-17th",
      name: "Hyatt Place Fort Lauderdale 17th Street Convention Center",
      address: "1851 SE 10th Avenue, Fort Lauderdale",
      area: "Just south of SE 17th Street",
      lat: 26.0979023,
      lng: -80.1332917,
      tags: ["terminal", "park", "shuttle"],
      note: "On SE 10th Avenue at the convention-center end of the 17th Street corridor. A modern limited-service option near the north entrance. Confirm any port shuttle, because the south terminals are not the same stop.",
    },
    {
      id: "renaissance-17th",
      name: "Renaissance Fort Lauderdale Cruise Port Hotel",
      address: "SE 17th Street, Fort Lauderdale",
      area: "SE 17th Street",
      tags: ["terminal", "park"],
      note: "A Renaissance hotel on the 17th Street cruise-port corridor. Match the current name on the booking site, because properties on this street have been renamed. Ask which terminals are a walk or a short ride, and which need a car.",
    },
    {
      id: "pier-66",
      name: "Pier Sixty-Six",
      address: "2301 SE 17th Street, Fort Lauderdale",
      area: "17th Street at the Intracoastal",
      lat: 26.1019084,
      lng: -80.1148576,
      tags: ["luxury", "terminal"],
      note: "The landmark marina resort on the 17th Street Causeway, between the beach and the port entrance. A more polished night than a limited-service cruise hotel. You are close to the north terminals and still not inside the gate.",
    },
    {
      id: "lago-mar",
      name: "Lago Mar Resort and Club",
      address: "Harbor Beach, Fort Lauderdale",
      area: "Harbor Beach",
      lat: 26.100518,
      lng: -80.1069271,
      tags: ["beach", "luxury", "family"],
      note: "Beach resort on Harbor Beach, south of the main beachfront strip and not far from the port as Fort Lauderdale distances go. Book it for the beach. Confirm how you will get to the south terminals versus the 17th Street gate.",
    },
    {
      id: "bahia-mar",
      name: "Bahia Mar Fort Lauderdale Beach, a DoubleTree by Hilton",
      address: "Fort Lauderdale beach",
      area: "Fort Lauderdale beach",
      lat: 26.1130268,
      lng: -80.1057795,
      tags: ["beach", "family"],
      note: "Beach hotel and marina on the barrier island. A reasonable split between sand and the port if you have a car or a transfer. Less ideal if you wanted to roll out of bed to the north gate.",
    },
    {
      id: "ritz-fll",
      name: "The Ritz-Carlton, Fort Lauderdale",
      address: "1 North Fort Lauderdale Beach Boulevard, Fort Lauderdale",
      area: "Fort Lauderdale beach",
      lat: 26.1228857,
      lng: -80.1047518,
      tags: ["beach", "luxury"],
      note: "Beachfront Ritz-Carlton on A1A. The right hotel if the night is about the beach and the ship can wait until you have had a proper morning. Leave earlier than the mileage suggests.",
    },
    {
      id: "w-fll",
      name: "W Fort Lauderdale",
      address: "Fort Lauderdale beach",
      area: "Fort Lauderdale beach",
      lat: 26.1286115,
      lng: -80.1039699,
      tags: ["beach", "luxury"],
      note: "Beach luxury north of the Ritz-Carlton. Same tradeoff: a better hotel, a longer ride to the south terminals in particular. Arrange the car the night before a weekend sailing.",
    },
    {
      id: "conrad-fll",
      name: "Conrad Fort Lauderdale Beach",
      address: "Fort Lauderdale beach",
      area: "Fort Lauderdale beach",
      lat: 26.1308181,
      lng: -80.1040988,
      tags: ["beach", "luxury"],
      note: "Another beachfront luxury hotel on the barrier island. Excellent if you are in Fort Lauderdale for more than the gangway. Not the closest door to Eller Drive.",
    },
    {
      id: "riverside-fll",
      name: "Riverside Hotel",
      address: "Las Olas Boulevard, Fort Lauderdale",
      area: "Las Olas",
      lat: 26.1187663,
      lng: -80.1363575,
      tags: ["downtown"],
      note: "The long-running hotel on Las Olas Boulevard. Stay here to walk to dinner. The port is a short drive east and south, not a stroll with luggage.",
    },
    {
      id: "fs-fll",
      name: "Four Seasons Hotel Fort Lauderdale",
      address: "Fort Lauderdale beach",
      area: "Fort Lauderdale beach",
      tags: ["beach", "luxury"],
      note: "Beach resort hotel. Confirm you are booking the hotel and not a private residence with a similar name. The north port entrance is a short car ride. The south terminals need their own pin.",
    },
  ],
  restaurants: [
    {
      name: "15th Street Fisheries",
      area: "Near the port, on the Intracoastal",
      note: "A classic seafood stop close to the 17th Street hotels. Practical the night before a north-terminal sailing.",
    },
    {
      name: "Gran Forno",
      area: "Las Olas",
      note: "Bakery and cafe for a real breakfast if your boarding window is not at dawn. Do not detour here if the ship is at the south terminals and you are already tight.",
    },
    {
      name: "Lester's Diner",
      area: "Fort Lauderdale, open late",
      note: "The local 24-hour diner. Useful when the flight lands late or you need eggs before an early north-terminal boarding.",
    },
    {
      name: "Casablanca Cafe",
      area: "Fort Lauderdale beach",
      note: "Beach dinner if you are staying on A1A. Skip it if the hotel is on 17th Street and you would be crossing the bridge twice.",
    },
    {
      name: "YOLO",
      area: "Las Olas",
      note: "A Las Olas dinner for the night you are staying at the Riverside or you have time to linger. Not an embarkation-morning stop.",
    },
    {
      name: "Shooters Waterfront",
      area: "Intracoastal",
      note: "Casual waterfront food. Fine when you want to be near the water without a tasting-menu pace.",
    },
  ],
  activities: [
    {
      name: "Fort Lauderdale Beach and Las Olas",
      area: "Barrier island and downtown",
      note: "The easy pre-cruise afternoon: beach, then Las Olas for a walk, as long as the hotel is not so far that you are commuting.",
    },
    {
      name: "Riverwalk and the water taxi",
      area: "Downtown Fort Lauderdale",
      note: "A low-effort look at the canals. Check the last boat if you are using it to get back to dinner.",
    },
    {
      name: "Everglades airboat",
      area: "Western Broward",
      note: "Sawgrass and other west-Broward airboat outfits are the usual half-day. Do it the day before. Do not book a return that lands on top of boarding.",
    },
    {
      name: "Hugh Taylor Birch State Park",
      area: "Between the beach and the Intracoastal",
      note: "A green break if you do not want a theme-park day. It sits behind the beach hotels.",
    },
    {
      name: "Bonnet House Museum and Gardens",
      area: "Near the beach",
      note: "A small historic house and garden. An hour or two, which is the right size for a cruise eve.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "Port Everglades hotels for cruise night",
      description:
        "Hotels for a Port Everglades cruise: the 17th Street corridor, the beach, the airport next door, and why the north and south terminals are different gates.",
      h1: "Port Everglades hotels for the night before your cruise",
      kicker: "Fort Lauderdale cruise port",
      intro: [
        "Port Everglades is Fort Lauderdale's cruise port, and it is two ports for anyone booking a hotel. The north terminals, including Terminals 2 and 4, sit just inside the SE 17th Street entrance by the convention center. The south terminals, including 18, 19, 21, 25, 26, and 29, are farther down Eisenhower Boulevard and Eller Drive, toward the airport side. A hotel can be a few minutes from one group and a confusing detour from the other.",
        "The hotel corridor that matches the north gate is SE 17th Street: Hilton Fort Lauderdale Marina, Embassy Suites, Holiday Inn Express, Extended Stay America, Hyatt Place, the Renaissance, and Pier Sixty-Six. The beach hotels on A1A are a nicer night and a longer morning. Fort Lauderdale-Hollywood International is next to the port, which is why this is the easiest airport-to-ship connection in Florida when you use the right gate.",
        "Royal Caribbean, Celebrity, Princess, Holland America, Disney, and Carnival all use the port, among others. Terminal numbers move with the ship. Disney sailings have used Terminal 4 at the north end. Your documents win. Set the GPS to that terminal, not to a pin that says Port Everglades and lands you at the wrong entrance.",
      ],
      sections: [
        {
          heading: "Pick the cluster that matches the terminal",
          paragraphs: [
            "North terminal: sleep on 17th Street. South terminal: 17th Street still works, but it is a drive, and an airport-area hotel can be just as logical. Beach hotel: only if you want the beach enough to manage the bridge in the morning.",
          ],
          links: [
            { href: "/port-everglades/hotels-on-17th-street", label: "17th Street hotels" },
            { href: "/port-everglades/hotels-near-the-terminals", label: "Which hotels fit which terminals" },
            { href: "/port-everglades/fort-lauderdale-beach-hotels", label: "Beach hotels" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Hotels on the port corridor",
      hotelIntro:
        "These are on or just off SE 17th Street. Confirm shuttle coverage and parking days. The south terminals are a separate destination.",
      showMap: true,
      faqs: [
        {
          q: "Is Fort Lauderdale airport close to the cruise port?",
          a: "Yes. FLL sits beside Port Everglades. Light-traffic trips are often under 20 minutes, and some terminal trips are shorter. You still need the correct entrance, north at 17th Street or south at Eller Drive.",
        },
        {
          q: "Can I walk to the ship?",
          a: "From a couple of 17th Street hotels, the north terminals are a long walk or a very short ride. The south terminals are not a walk. With luggage, plan a ride even for the north gate.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "Port Everglades park-and-cruise hotels",
      description:
        "17th Street hotels passengers compare for Port Everglades park-and-cruise, and the parking terms to confirm before you leave the car.",
      h1: "Park-and-cruise hotels at Port Everglades",
      kicker: "17th Street is the lot that makes sense",
      intro: [
        "Park-and-cruise works better at Port Everglades than it does in downtown Miami, because the hotels and the north gate share a street. You sleep on SE 17th Street, leave the car in that hotel's lot, and ride to the terminal. It is a good fit if you drove to Fort Lauderdale and want one less stop on debarkation day.",
        "It is still a contract, not a vibe. Confirm how many days of parking are included, whether return day counts, the vehicle height, and whether the ride goes to the south terminals or only to the north gate. A package aimed at Terminal 4 does not automatically cover a ship at Terminal 25. If the hotel will not write it down, use the port's own cruise parking and a one-night room.",
      ],
      sections: [
        {
          heading: "Beach hotels are a weak lot",
          paragraphs: [
            "A beachfront garage is an expensive place to store a car you will not see for a week, and you still have to cross to the port. Use Lago Mar, the Ritz-Carlton, the W, the Conrad, or the Four Seasons because you want those hotels. Use 17th Street because you want the car handled.",
          ],
          links: [
            { href: "/port-everglades/cruise-parking", label: "Port parking compared" },
            { href: "/guides/park-and-cruise-explained", label: "How the package should read" },
            { href: "/port-everglades/cruise-and-snooze-hotels", label: "Cruise and snooze packages" },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "17th Street hotels to ask about park-and-cruise",
      hotelIntro: "Confirm the park-and-cruise rate, the days included, and which terminals the ride serves.",
      showMap: true,
    },
    {
      slug: "cruise-and-snooze-hotels",
      nav: "Cruise and snooze",
      title: "Port Everglades cruise and snooze hotels",
      description:
        "What a cruise and snooze package at Port Everglades should include, how it compares with the port's $25-a-day garages, and which hotels to ask.",
      h1: "Cruise and snooze hotels at Port Everglades",
      kicker: "One night, one car, one ride to the ship",
      updated: "2026-12-11",
      intro: [
        "Cruise and snooze is a nickname for a hotel package sold to people who drive to the port: you sleep at the hotel the night before you sail, leave the car in its lot while you cruise, and ride to the terminal in the morning. Hotels also call it stay, park, and cruise, sleep and cruise, or park-and-cruise. The name changes. What you are buying does not.",
        "At Port Everglades it makes the most sense on SE 17th Street, where the hotels sit beside the north entrance to the port. Your package is only as good as its fine print: how many nights of parking it includes, whether the ride goes to your terminal, and what happens if the ship is late getting back.",
      ],
      sections: [
        {
          heading: "Check it against port parking",
          paragraphs: [
            "The fair comparison is a one-night room plus the port's own garage. In December 2026 Port Everglades listed a $25 daily maximum for cruise parking in its garages and lots, with no reservations or prepayment. A package is worth it when it costs less than that room plus the port parking for every day of your cruise, or when you value the hotel ride enough to pay a little more.",
            "Port parking also puts the car next to the ship on the day you return. With a hotel package you need the shuttle or a rideshare back to 17th Street before you can drive home.",
          ],
          links: [
            { href: "/guides/florida-cruise-port-parking-costs", label: "Parking costs at every Florida port" },
            { href: "/port-everglades/cruise-parking", label: "Port Everglades parking" },
          ],
        },
        {
          heading: "Match the hotel to your terminal",
          paragraphs: [
            "Port Everglades has two groups of cruise terminals. Terminals 2 and 4 are at the north end, through the SE 17th Street entrance, and the Heron Parking Garage serves them. Terminals 18, 19, 21, 25, 26, and 29 are on the south side along Eller Drive, and the Palm Parking Garage serves most of them. A 17th Street hotel is a short ride to either group, but a shuttle that only runs to the north entrance does not help a ship at Terminal 26.",
            "Princess calls Terminal 2 its preferred terminal. Holland America lists Terminals 19, 21, and 26. Other lines move between terminals by ship and by day, so read the number on your boarding documents before you book the package.",
          ],
          links: [
            { href: "/cruise-lines/princess", label: "Princess port details" },
            { href: "/cruise-lines/holland-america", label: "Holland America port details" },
            { href: "/port-everglades/cruise-lines-and-terminals", label: "Lines and terminals" },
          ],
        },
        {
          heading: "Questions to ask before you book",
          paragraphs: [
            "Ask the hotel these questions and keep the answers in writing. A package that cannot answer them is a room with a parking fee attached.",
          ],
          bullets: [
            "How many nights of parking does the price include, and what does each extra night cost?",
            "Does parking cover the day you come back, even if the ship is late?",
            "Is there a height limit for vans, trucks, or roof boxes?",
            "Does the shuttle go to your terminal number, at what times, and is it free?",
            "How do you get back to the hotel on return day: shuttle pickup, or a rideshare on your own?",
            "Are taxes and resort fees included in the quoted rate?",
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "17th Street hotels to ask about cruise and snooze",
      hotelIntro:
        "These hotels are on or near SE 17th Street, the shortest drive to the port. Confirm the package terms, the parking nights, and which terminals the ride serves.",
      showMap: true,
      faqs: [
        {
          q: "What does cruise and snooze mean?",
          a: "It is a hotel package for cruise passengers who drive: one night at the hotel, parking for the length of the cruise, and usually a ride to the port. Hotels also sell it as stay, park, and cruise or park-and-cruise.",
        },
        {
          q: "Is cruise and snooze cheaper than parking at Port Everglades?",
          a: "Sometimes. The port listed a $25 daily maximum for cruise parking in December 2026. Add that up for every day of your cruise, add a one-night room, and compare the total with the package price for the same dates.",
        },
        {
          q: "Which hotels are closest to the Port Everglades terminals?",
          a: "The hotels on SE 17th Street, such as the Hilton Fort Lauderdale Marina and the Embassy Suites, are the closest well-known group. They sit beside the north entrance used for Terminals 2 and 4.",
        },
        {
          q: "Can I reserve parking at Port Everglades instead?",
          a: "No. In December 2026 the port said it does not take reservations or prepayment for parking.",
        },
      ],
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "Port Everglades hotels with cruise shuttles",
      description:
        "Which Fort Lauderdale hotels to ask about a Port Everglades shuttle, and why the south terminals change the answer.",
      h1: "Hotels with a shuttle to Port Everglades",
      kicker: "North gate and south gate are not the same ride",
      intro: [
        "Shuttle claims on 17th Street are common and uneven. Some hotels include a ride in a cruise package, some sell seats, and some only cover the north terminals a few blocks away. Before you book, ask the terminal numbers, the morning departure, the price per person, the bag limit, and whether a vehicle is waiting when the ship returns.",
        "If your ship is at Terminal 18, 19, 21, 25, 26, or 29, say that number out loud. A five-minute hop to Terminal 4 is a different trip from a ride down to Eller Drive. If the hotel hesitates, take a rideshare or a taxi to the terminal address and do not pay a premium for a vague shuttle.",
      ],
      sections: [
        {
          heading: "Who should ask first",
          paragraphs: [
            "Start with Hilton Fort Lauderdale Marina, Embassy Suites on 17th Street, Holiday Inn Express, and Hyatt Place by the convention center. They are the properties positioned for this question. Extended Stay America is on the same street if a suite matters more than a lobby.",
          ],
        },
      ],
      hotelTags: ["shuttle"],
      hotelTitle: "Hotels to ask about a port ride",
      hotelIntro: "Proximity makes a shuttle plausible. It does not prove one is running for your sailing.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-terminals",
      nav: "Near the terminals",
      title: "Hotels near Port Everglades terminals",
      description:
        "The closest hotels to Port Everglades, split by the 17th Street north terminals and the south terminals on Eller Drive.",
      h1: "Hotels near the Port Everglades terminals",
      kicker: "Know which cluster your ship uses",
      intro: [
        "For Terminals 2 and 4, the closest rooms are on SE 17th Street. Hilton Fort Lauderdale Marina at 1881 SE 17th Street is the full-service hotel at the marina. Embassy Suites is at 1100 SE 17th Street. Holiday Inn Express and Extended Stay America sit on the same causeway. Pier Sixty-Six is at 2301 SE 17th Street, slightly toward the beach and still on the corridor.",
        "For the south terminals, those hotels are still the nearest recognizable cluster, and they are a drive, not a walk. Airport hotels on the south side of FLL can be as sensible as 17th Street once your documents say Eller Drive. Do not pick a beach hotel and assume both gates are equal.",
      ],
      sections: [
        {
          heading: "Put the terminal in the map pin",
          paragraphs: [
            "Search the terminal number the cruise line gave you. The port entrance at 17th Street and the entrance at Eller Drive are both Port Everglades, and only one of them has your ship.",
          ],
          links: [
            { href: "/port-everglades/hotels-on-17th-street", label: "The 17th Street list" },
            { href: "/port-everglades/hotels-near-fort-lauderdale-airport", label: "Airport hotels for a south-terminal ship" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "North-entrance hotels",
      hotelIntro: "Best matched to the 17th Street terminals. Still usable for the south complex if you allow the drive.",
      showMap: true,
    },
    {
      slug: "hotels-on-17th-street",
      nav: "17th Street",
      title: "Hotels on 17th Street at Port Everglades",
      description:
        "A guide to the SE 17th Street hotels beside Port Everglades, from the Hilton Marina and Embassy Suites to Pier Sixty-Six.",
      h1: "SE 17th Street hotels at Port Everglades",
      kicker: "The cruise-port street",
      intro: [
        "SE 17th Street Causeway is the road that carries you from the mainland and the airport toward the beach, and it is also the front door of the north cruise terminals. Staying on it is the Fort Lauderdale version of staying on Astronaut Boulevard in Cape Canaveral. You are not on vacation in a generic sense. You are in position.",
        "The mix is useful. Hilton Marina and Pier Sixty-Six are the more polished stays. Embassy Suites is the family suite. Holiday Inn Express and Extended Stay America are the practical rates. Hyatt Place is just south of the street at the convention center. The Renaissance sits in the same corridor. You can eat at 15th Street Fisheries without making a project of dinner.",
      ],
      sections: [
        {
          heading: "What the street is like",
          paragraphs: [
            "It is a causeway, not a garden district. You will hear traffic. You will be close to the convention center, the marina, and the port gate. That is the correct trade if the ship boards in the morning. If you wanted Las Olas boutiques outside the door, book the Riverside and drive in the morning.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "On the 17th Street corridor",
      hotelIntro: "The core Port Everglades hotel list.",
      showMap: true,
      map: { lat: 26.1005, lng: -80.1245, label: "SE 17th Street, Fort Lauderdale", zoom: 14 },
    },
    {
      slug: "fort-lauderdale-beach-hotels",
      nav: "Beach",
      title: "Fort Lauderdale beach hotels before a cruise",
      description:
        "When a Fort Lauderdale beach hotel is worth it before Port Everglades, and how much morning you give up to stay on A1A.",
      h1: "Fort Lauderdale beach hotels before a cruise",
      kicker: "A1A, then a ride to the gate",
      intro: [
        "The beach is a real reason to add a night in Fort Lauderdale. The Ritz-Carlton, the W, the Conrad, and the Four Seasons are on the barrier island. Bahia Mar is the marina hotel at the beach. Lago Mar is down on Harbor Beach, a bit closer to the port's latitude and still a resort, not a terminal hotel.",
        "Choose one of these if you will use the pool or the sand. Do not choose one because it looked closer on a zoomed-out map. You will cross back to the mainland in the morning, and a south-terminal ship adds another leg inside the port. Book the ride the night before. Weekend sailings do not have spare cars sitting at the beach.",
      ],
      sections: [
        {
          heading: "A beach night that still boards",
          paragraphs: [
            "Swim the day before. Eat on the beach or on Las Olas that evening. In the morning, leave the resort earlier than feels necessary and use the terminal pin, not the port's generic pin. If this sounds like more logistics than you want, sleep on 17th Street and visit the beach for two hours instead.",
          ],
          links: [
            { href: "/port-everglades/hotels-on-17th-street", label: "Stay on 17th Street instead" },
          ],
        },
      ],
      hotelTags: ["beach"],
      hotelTitle: "Beach and Harbor Beach hotels",
      hotelIntro: "Better hotels, longer mornings.",
      showMap: true,
      map: { lat: 26.12, lng: -80.105, label: "Fort Lauderdale beach", zoom: 13 },
    },
    {
      slug: "hotels-near-fort-lauderdale-airport",
      nav: "FLL airport",
      title: "Fort Lauderdale airport hotels for a cruise",
      description:
        "FLL hotels before Port Everglades: when the airport cluster beats 17th Street, and when it does not.",
      h1: "Hotels near Fort Lauderdale airport before a cruise",
      kicker: "The airport is beside the port",
      intro: [
        "Fort Lauderdale-Hollywood International is the rare cruise airport that is actually next to the ships. You do not need an airport hotel the way you might at a city whose port is an hour away. If the flight lands late, an airport room is still the calm choice, and the morning hop to either terminal group is short. If the flight lands at noon, you can be on 17th Street or even at the beach for the afternoon.",
        "Airport-branded hotels cluster around Griffin Road and the south side of the field. They are most logical when your terminal is on the Eller Drive side, or when you are flying out the morning after the ship returns and do not want to recross the city. For a north-terminal sailing and a normal evening, 17th Street is the more precise address.",
      ],
      sections: [
        {
          heading: "How to decide in one minute",
          bullets: [
            "Late landing or early flight home: airport hotel",
            "North terminals and a free evening: 17th Street",
            "South terminals and no interest in the beach: airport or 17th Street, whichever confirms parking",
            "You want sand: beach hotel, with a booked morning car",
          ],
          paragraphs: [
            "The map below is centered on the airport so the hotels you see are airport hotels, not the 17th Street list repeated.",
          ],
          links: [
            { href: "/port-everglades/hotels-on-17th-street", label: "17th Street, if you leave the airport" },
          ],
        },
      ],
      showMap: true,
      map: {
        lat: 26.0726,
        lng: -80.1527,
        label: "Fort Lauderdale-Hollywood International Airport",
        zoom: 13,
      },
      viator: [
        {
          label: "Fort Lauderdale tours and transfers",
          path: "/Fort-Lauderdale/d660",
          detail: "Private port transfers are optional here because the airport is close. They still help if the party is large.",
        },
      ],
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near Port Everglades",
      description:
        "Lower-rate hotels that are still near Port Everglades: Holiday Inn Express and Extended Stay on 17th Street, not a random highway exit.",
      h1: "Budget hotels near Port Everglades",
      kicker: "Spend less without leaving the port street",
      intro: [
        "You can spend less at this port without staying in the wrong city. Holiday Inn Express Fort Lauderdale Cruise-Airport and Extended Stay America on SE 17th Street are the limited-service pair on the correct road. Hyatt Place by the convention center is often in the same conversation, at a slightly higher rate. They will not feel like Pier Sixty-Six or the beach resorts. They will be near the north gate.",
        "A cheaper room by the Turnpike or in western Sunrise is how the savings disappear into a morning rideshare. If you need seven days of parking, ask for that number before you book the room. The room rate is not the parking rate.",
      ],
      sections: [
        {
          heading: "What you give up",
          paragraphs: [
            "Lobby presence, a waterfront view, and sometimes a useful shuttle. You do not give up the ability to reach Terminal 4. You might give up an easy ride to Terminal 25 unless you arrange it.",
          ],
        },
      ],
      hotelTags: ["budget"],
      hotelTitle: "Lower-rate hotels on the port corridor",
      hotelIntro: "Confirm cruise parking separately from the room rate.",
      showMap: true,
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Luxury hotels near Port Everglades",
      description:
        "Luxury hotels around Port Everglades: Pier Sixty-Six and the marina Hilton near the gate, and the beach resorts on A1A.",
      h1: "Luxury hotels near Port Everglades",
      kicker: "Marina or beach",
      intro: [
        "Two kinds of luxury sit near this port. Pier Sixty-Six and Hilton Fort Lauderdale Marina are on the 17th Street waterfront, close to the north terminals. The Ritz-Carlton, W, Conrad, and Four Seasons are on the beach, which is the night you remember and the morning you manage. Lago Mar, on Harbor Beach, sits between those ideas: a resort with sand, a bit nearer the port than the north A1A strip.",
        "Pick the marina hotels if the ship is the reason you are in town. Pick the beach if Fort Lauderdale itself is half the trip. Either way, a high rate does not include a south-terminal transfer unless the confirmation says so.",
      ],
      sections: [
        {
          heading: "Do not confuse a residence with a hotel",
          paragraphs: [
            "Fort Lauderdale's beach has branded residences next to branded hotels. Book the hotel if you want a front desk that will call you a car at 6 a.m. Confirm the property name on the reservation.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "Upscale stays",
      hotelIntro: "Marina hotels are closer. Beach hotels are the resort night.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels near Port Everglades",
      description:
        "Suite and resort hotels for families sailing from Port Everglades, including Embassy Suites on 17th Street and Lago Mar.",
      h1: "Family hotels near Port Everglades",
      kicker: "Suites on the port street",
      intro: [
        "Embassy Suites on SE 17th Street is the straightforward family answer: a suite, a location near the north terminals, and less temptation to spend the evening crossing town. Extended Stay America on the same street is the plainer version with a kitchen. Lago Mar and Bahia Mar are the choices when the children will actually swim and you will still make boarding.",
        "Beach resorts look better in photos and punish a slow morning. If the boarding window is early, the 17th Street suite is the kinder room. Ask about sofa beds and whether the cruise transfer charges per child. A package advertised per room is a different price from a package advertised per person.",
      ],
      sections: [
        {
          heading: "Keep the evening small",
          paragraphs: [
            "Dinner at 15th Street Fisheries or on Las Olas, then back. An Everglades airboat is for the previous day. Children and a late wildlife tour and a 7 a.m. terminal call is how embarkation becomes an argument.",
          ],
          links: [
            { href: "/port-everglades/things-to-do", label: "What fits the day before" },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Better rooms for families",
      hotelIntro: "Suites and resorts. Confirm occupancy and transfer pricing per person.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "Port Everglades cruise parking guide",
      description:
        "Where to park for Port Everglades, how the north and south terminals change the answer, and what a 17th Street hotel package must spell out.",
      h1: "Port Everglades cruise parking",
      kicker: "Port lot or 17th Street lot",
      intro: [
        "Port Everglades offers cruise parking, and the useful version is the lot that matches your terminal group. Parking at the north end does not help a ship berthed on Eller Drive if you cannot get back to that car without a tour of the port. Read the port's current map and rate for your terminal number. Rates change. Count every day the car is there, including the day you return if the port bills it.",
        "Hotel parking on 17th Street can be the better product when the room was already in the plan and the hotel states the days, the height limit, and a ride to your actual terminal. It is a worse product when you are paying resort parking at the beach for a car you could have left at the port. Compare the two numbers the week you sail.",
      ],
      sections: [
        {
          heading: "Debarkation",
          paragraphs: [
            "If the car is at the port, follow signs to the garage you used, which may not be the curb where passengers are being picked up. If the car is at the hotel, know whether the shuttle is meeting you at the terminal or whether you are on your own for a rideshare back to 17th Street. Ships slip. A pickup window that closes at noon is not a plan.",
          ],
          links: [
            { href: "/port-everglades/park-and-cruise-hotels", label: "Hotel packages" },
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "Compare the two contracts" },
            { href: "/guides/florida-cruise-port-parking-costs", label: "Parking costs at every Florida port" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to Port Everglades cruise terminals",
      description:
        "Drive to Port Everglades from FLL, 17th Street, or the beach, and which entrance matches the north terminals versus Eller Drive.",
      h1: "Getting to Port Everglades",
      kicker: "Two entrances",
      intro: [
        "From Fort Lauderdale-Hollywood International, you are already next to the port. Use the entrance your documents name. North terminals, including 2 and 4, are reached from SE 17th Street by the convention center. South terminals are reached from Eller Drive and Eisenhower Boulevard. GPS that only says Port Everglades is not specific enough on a ship morning.",
        "From a 17th Street hotel, the north gate is the neighborhood. The south gate is a short drive you should still rehearse. From the beach, you are crossing the Intracoastal and then choosing an entrance. From Miami or Palm Beach, this is a real highway drive, not a hop. I-595 is the east-west road most drivers use to reach US-1 and the port.",
      ],
      sections: [
        {
          heading: "Rideshare",
          paragraphs: [
            "Rideshare works well here because the distances are short, right up until several ships board and the port roads slow down. Prebook if your party fills more than one car. Tell the driver the terminal number. On the way home, the same instruction matters, because pickup zones are crowded and a driver circling the wrong gate will cancel.",
          ],
          links: [
            { href: "/port-everglades/hotels-near-fort-lauderdale-airport", label: "If you are sleeping at FLL" },
          ],
        },
      ],
      showMap: true,
      viator: [
        {
          label: "Fort Lauderdale transfers and tours",
          path: "/Fort-Lauderdale/d660",
          detail: "Worth a look for a large family. Solo travelers often do fine with rideshare.",
        },
      ],
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a Port Everglades cruise",
      description:
        "Beach, Las Olas, Riverwalk, and an Everglades airboat: what to do the day before a Fort Lauderdale cruise, and what to skip that morning.",
      h1: "Things to do before a Port Everglades cruise",
      kicker: "The day before the gate",
      intro: [
        "Fort Lauderdale is easy to enjoy in a short window. The beach and Las Olas Boulevard fill an afternoon. The Riverwalk and a water-taxi loop fill a slower one. Hugh Taylor Birch State Park and the Bonnet House are the smaller versions if you do not want to go far from a beach hotel.",
        "The Everglades airboat, often from western Broward, is the outing people cross the state for. Give it the day before the cruise and a return time with slack. Do not schedule it before a noon all-aboard. You will spend the ride doing mental math instead of looking at the marsh.",
      ],
      sections: [
        {
          heading: "Leave the morning alone",
          paragraphs: [
            "Embarkation morning is breakfast, the terminal pin, and the correct entrance. It is not a beach hour that turned into a traffic story. If you want one more look at the water, look at it from the hotel the evening before.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Fort Lauderdale and Everglades tours",
          path: "/Fort-Lauderdale/d660",
          detail: "Airboat tours are listed with Fort Lauderdale activities. Check the end time against your boarding window.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near Port Everglades",
      description:
        "Where to eat near Port Everglades the night before: 17th Street seafood, Las Olas, the beach, and a diner that is open early.",
      h1: "Restaurants near Port Everglades",
      kicker: "Dinner near the room you already booked",
      intro: [
        "Match dinner to the hotel. On 17th Street, 15th Street Fisheries is the seafood house that does not require a beach expedition. On Las Olas, Gran Forno covers breakfast and YOLO covers a sit-down night if you are at the Riverside. On the beach, Casablanca Cafe keeps you on the island. Shooters is the casual waterfront fallback.",
        "Lester's Diner is the unglamorous answer that saves an early boarding. It is open when hotel coffee has not started. Use it if the flight was late or the terminal call is early. Do not invent a food tour of Fort Lauderdale on the morning the ship closes the door.",
      ],
      sections: [
        {
          heading: "Reservations",
          paragraphs: [
            "Saturday sailings fill both the hotels and the restaurants that sit between them. If you care where you eat, book it. If you do not, the hotel restaurant is a legitimate choice the night before a cruise.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "Port Everglades cruise lines and terminals",
      description:
        "North versus south cruise terminals at Port Everglades, which lines sail from Fort Lauderdale, and how that should change your hotel.",
      h1: "Cruise lines and terminals at Port Everglades",
      kicker: "Two complexes, one port name",
      intro: [
        "Port Everglades is a major homeport for Royal Caribbean, Celebrity, Princess, Holland America, Disney, and Carnival, plus other lines on seasonal calls. The layout passengers feel is simple. North terminals, including 2 and 4, use the SE 17th Street entrance. Terminal 4 has been a Disney berth. South terminals, including 18, 19, 21, 25, 26, and 29, use Eisenhower Boulevard and Eller Drive. Celebrity's newer ships have used the south complex. None of those pairings are a promise for your sailing date.",
        "Book the hotel after you know the terminal number, not before. A 17th Street hotel is the default for the north gate and a short drive for the south gate. A beach hotel is independent of both. The airport is beside the south side of the port, which is why FLL is the easiest fly-in of the Florida cruise airports if you do not need a neighborhood.",
      ],
      sections: [
        {
          heading: "Lines and where to read next",
          paragraphs: [
            "If you are choosing a hotel for a specific line, start with that line's page and then come back to the terminal cluster. The line does not change the geography.",
          ],
          links: [
            { href: "/cruise-lines/celebrity", label: "Celebrity" },
            { href: "/cruise-lines/princess", label: "Princess" },
            { href: "/cruise-lines/holland-america", label: "Holland America" },
            { href: "/cruise-lines/disney-cruise-line", label: "Disney Cruise Line" },
            { href: "/cruise-lines/royal-caribbean", label: "Royal Caribbean" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "Port Everglades cruise hotel FAQ",
      description:
        "Port Everglades hotel questions: 17th Street versus the beach, FLL timing, shuttles, north and south terminals, and park-and-cruise.",
      h1: "Port Everglades hotel FAQ",
      kicker: "Fort Lauderdale, two gates",
      intro: [
        "Most mistakes at this port come from treating it as one entrance. These answers keep the north terminals and the south terminals separate.",
      ],
      sections: [
        {
          heading: "Keep going",
          paragraphs: ["The cluster pages go deeper on each choice."],
          links: [
            { href: "/port-everglades/hotels-on-17th-street", label: "17th Street" },
            { href: "/port-everglades/park-and-cruise-hotels", label: "Park-and-cruise" },
            { href: "/port-everglades/getting-to-the-port", label: "Getting there" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "What is the closest hotel to Port Everglades?",
          a: "For the north terminals, the 17th Street hotels are the closest, including Hilton Fort Lauderdale Marina, Embassy Suites, Holiday Inn Express, Extended Stay America, Hyatt Place, and Pier Sixty-Six. The south terminals are a drive from that street.",
        },
        {
          q: "How close is the Fort Lauderdale airport?",
          a: "FLL is adjacent to the port. Many trips take well under 20 minutes in light traffic. Use the entrance that matches your terminal, not a single airport-to-port estimate.",
        },
        {
          q: "Is there a free cruise shuttle?",
          a: "Sometimes a hotel package includes a ride, and sometimes it is a paid seat. Ask the terminal numbers, the time, and whether the south complex is included. Do not assume free.",
        },
        {
          q: "Should I stay on the beach?",
          a: "Yes if you will use the beach. The Ritz-Carlton, W, Conrad, Four Seasons, Bahia Mar, and Lago Mar are the names. Leave extra time in the morning, especially for a south-terminal ship.",
        },
        {
          q: "Does Disney sail from Port Everglades?",
          a: "Yes, Fort Lauderdale is a Disney homeport in addition to Port Canaveral. Terminal 4 at the north end has been used for Disney sailings. Confirm the terminal on your documents.",
        },
        {
          q: "Is park-and-cruise a real option here?",
          a: "Yes, particularly on 17th Street, if the hotel confirms the number of parking days, vehicle limits, and a ride to your terminal group. Compare it with the port's own cruise parking.",
        },
      ],
    },
  ],
};

export default port;
