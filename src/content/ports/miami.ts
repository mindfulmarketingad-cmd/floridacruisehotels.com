import type { Port } from "@/content/types";

const port: Port = {
  slug: "portmiami",
  name: "PortMiami",
  shortName: "PortMiami",
  city: "Miami",
  lat: 25.7751,
  lng: -80.1687,
  mapLabel: "PortMiami cruise terminals, Miami, Florida",
  summary:
    "The busiest cruise port in the world sits on Dodge Island. The hotels are downtown and in Brickell, a short ride over the bridge or through the tunnel.",
  airportCode: "MIA",
  airportName: "Miami International Airport",
  driveSummary:
    "Often 15 to 25 minutes from MIA, longer at rush hour. Downtown hotels are a short ride to the island.",
  cruiseLines: [
    "Royal Caribbean",
    "Norwegian Cruise Line",
    "Carnival Cruise Line",
    "MSC Cruises",
    "Virgin Voyages",
  ],
  terminals: [
    {
      name: "Terminal AA",
      address: "2200 North Cruise Boulevard, Miami, FL",
      notes:
        "MSC Cruises' terminal, opened in 2025. Garage AA shares the address.",
    },
    {
      name: "Terminal A",
      address: "2000 North Cruise Boulevard, Miami, FL",
      notes:
        "Royal Caribbean's Crown of Miami terminal. Garage A shares the address. Confirm the letter on your documents, because Royal Caribbean also uses other terminals.",
    },
    {
      name: "Terminal B",
      address: "1761 North Cruise Boulevard, Miami, FL",
      notes:
        "Norwegian Cruise Line's Pearl of Miami. Garage B is at 1756 North Cruise Boulevard.",
    },
    {
      name: "Terminal C",
      address: "1741 and 1751 North Cruise Boulevard, Miami, FL",
      notes: "Used by several lines. The boarding pass names it when it is yours. Garage C is at 1648 North Cruise Boulevard.",
    },
    {
      name: "Terminals D and E",
      address: "1435 (D) and 1265 (E) North Cruise Boulevard, Miami, FL",
      notes:
        "Carnival's terminals, expanded in 2018 for larger ships. Garage D is at 1400 North Cruise Boulevard.",
    },
    {
      name: "Terminal F",
      address: "1103 North Cruise Boulevard, Miami, FL",
      notes: "Carnival's third terminal here, renovated in 2022. Read the letter on your documents before you park.",
    },
    {
      name: "Terminal G",
      address: "909 North Cruise Boulevard, Miami, FL",
      notes:
        "A Royal Caribbean terminal the county expects to open in 2027. Do not navigate there unless your documents name it. Garage G is at 921 North America Way.",
    },
    {
      name: "Terminal J",
      address: "1120 Caribbean Way, Miami, FL",
      notes: "A small terminal for boutique and luxury ships. Garage J is at 1122 Caribbean Way.",
    },
    {
      name: "Terminal V",
      address: "718 West Cruise Boulevard, Miami, FL",
      notes: "Virgin Voyages' terminal, opened in 2022.",
    },
  ],
  hotels: [
    {
      id: "intercontinental-miami",
      name: "InterContinental Miami",
      address: "100 Chopin Plaza, Miami",
      area: "Downtown, at Bayfront Park",
      lat: 25.772449,
      lng: -80.1854687,
      tags: ["terminal", "luxury", "downtown", "park"],
      note: "Full-service hotel on Biscayne Bay beside Bayfront Park, as close as a downtown hotel gets to the port bridge. Ask whether the garage will hold a car for the whole cruise or only for the night you sleep there. Most guests rideshare or take a transfer onto the island.",
    },
    {
      id: "yve-miami",
      name: "YVE Hotel Miami",
      address: "146 Biscayne Boulevard, Miami",
      area: "Downtown Miami",
      lat: 25.7760699,
      lng: -80.1882533,
      tags: ["terminal", "downtown"],
      note: "Downtown tower on Biscayne Boulevard, a short ride from the port. A practical pre-cruise night if you want to be near Bayfront rather than deeper in Brickell. Confirm parking before you plan to leave a car.",
    },
    {
      id: "holiday-inn-pom",
      name: "Holiday Inn Port of Miami Downtown",
      address: "Downtown Miami, near Biscayne Boulevard",
      area: "Downtown Miami",
      lat: 25.7778597,
      lng: -80.1887861,
      tags: ["terminal", "downtown", "budget", "park"],
      note: "The downtown limited-service hotel that uses the port in its name. Useful when Brickell luxury is more hotel than you need. Treat cruise parking as a question, not a feature, until the hotel confirms the number of days.",
    },
    {
      id: "citizenm-miami",
      name: "citizenM Miami Worldcenter",
      address: "700 Northeast 2nd Avenue, Miami",
      area: "Downtown / Worldcenter",
      lat: 25.7815262,
      lng: -80.1907614,
      tags: ["downtown"],
      note: "Compact downtown hotel near Miami Worldcenter. Efficient for a couple and a short stay. It is a few minutes farther from the port bridge than the Biscayne Bay hotels. You will want a car service or rideshare with luggage.",
    },
    {
      id: "hilton-downtown-miami",
      name: "Hilton Miami Downtown",
      address: "1601 Biscayne Boulevard, Miami",
      area: "Downtown, north of the port bridge",
      lat: 25.791193,
      lng: -80.1882508,
      tags: ["downtown", "family"],
      note: "Large downtown Hilton on Biscayne Boulevard, north of the main bridge approach. More room than a boutique room when you are traveling with family. The port is a short ride south, not a walk with suitcases.",
    },
    {
      id: "hyatt-regency-miami",
      name: "Hyatt Regency Miami",
      address: "400 SE 2nd Avenue, Miami",
      area: "Downtown, by the river",
      lat: 25.7706845,
      lng: -80.19052,
      tags: ["terminal", "downtown", "family", "park"],
      note: "Convention hotel by the Miami River, a few blocks inland from Bayfront. Straightforward for families who want a full-service hotel without Brickell prices. Ask the garage about multi-day cruise parking before you rely on it.",
    },
    {
      id: "epic-miami",
      name: "Kimpton EPIC Hotel",
      address: "270 Biscayne Boulevard Way, Miami",
      area: "Brickell edge, on the river",
      lat: 25.7706352,
      lng: -80.18913,
      tags: ["luxury", "brickell"],
      note: "Riverfront Kimpton where downtown meets Brickell. A comfortable night if you want a proper hotel and you are fine paying for a short ride to the ship. Not a walk-to-the-gangway property.",
    },
    {
      id: "east-miami",
      name: "EAST Miami",
      address: "788 Brickell Plaza, Miami",
      area: "Brickell",
      lat: 25.7666577,
      lng: -80.1927661,
      tags: ["luxury", "brickell"],
      note: "Brickell high-rise hotel. Quiet and central if you are spending the extra day in Brickell or at the river. Add ten to twenty minutes in a car to reach the cruise terminals.",
    },
    {
      id: "mandarin-miami",
      name: "Mandarin Oriental, Miami",
      address: "Brickell Key, Miami",
      area: "Brickell Key",
      lat: 25.7653603,
      lng: -80.1852863,
      tags: ["luxury", "brickell"],
      note: "The classic luxury hotel on Brickell Key, on its own small island south of the port. You are close to the channel and still not inside the port. The morning is a car, not a stroll, and the room is the reason to book it.",
    },
    {
      id: "jw-brickell",
      name: "JW Marriott Miami",
      address: "1109 Brickell Avenue, Miami",
      area: "Brickell",
      lat: 25.7605675,
      lng: -80.1909762,
      tags: ["luxury", "brickell", "family"],
      note: "Large Brickell Marriott with the space families use when a downtown room feels tight. Farther from the port than the Bayfront hotels. Leave a cushion for Brickell traffic.",
    },
    {
      id: "four-seasons-miami",
      name: "Four Seasons Hotel Miami",
      address: "1435 Brickell Avenue, Miami",
      area: "Brickell",
      lat: 25.7587627,
      lng: -80.1915139,
      tags: ["luxury", "brickell"],
      note: "Brickell's full luxury hotel. Book it for the hotel, then take a arranged car to the terminal. It is the wrong place to experiment with walking luggage onto Dodge Island.",
    },
    {
      id: "mia-hotel",
      name: "Miami International Airport Hotel",
      address: "Miami International Airport",
      area: "Inside MIA",
      lat: 25.7950032,
      lng: -80.2789563,
      tags: ["airport"],
      note: "The hotel inside the airport. The right room when you land late or fly out early and do not want to cross downtown at night. In the morning you still need a transfer or rideshare to the cruise terminal.",
    },
  ],
  restaurants: [
    {
      name: "Garcia's Seafood Grille",
      area: "Miami River",
      note: "Casual seafood on the river, close to downtown hotels. A sensible dinner when you do not want to cross to South Beach.",
    },
    {
      name: "La Mar",
      area: "Mandarin Oriental, Brickell Key",
      note: "The hotel restaurant on Brickell Key. Worth it if you are already staying there. Not a detour if your room is at the airport.",
    },
    {
      name: "Perricone's Marketplace & Café",
      area: "Brickell",
      note: "An easy Brickell dinner in a courtyard setting. Book ahead on Friday nights before weekend sailings.",
    },
    {
      name: "Bayside Marketplace",
      area: "Bayfront, downtown",
      note: "The closest casual cluster to the port bridge. Useful for a simple meal and a look at the bay. It is touristy on purpose.",
    },
    {
      name: "Joe's Stone Crab",
      area: "South Beach",
      note: "Famous, and not a quick pre-cruise stop. South Beach is a ride, the wait can be long, and you do not want to be there with ship luggage.",
    },
    {
      name: "Versailles",
      area: "Little Havana",
      note: "The Cuban restaurant people mean when they say they want one Miami meal. It is a rideshare from downtown, so do it the afternoon you arrive, not embarkation morning.",
    },
  ],
  activities: [
    {
      name: "Bayfront Park and Bayside",
      area: "Downtown",
      note: "The walkable version of Miami if your hotel is on Biscayne Bay. Do it without luggage.",
    },
    {
      name: "Pérez Art Museum and the Frost Museum of Science",
      area: "Museum Park",
      note: "Both sit at Museum Park, next to the downtown waterfront. A good half-day if the weather is hot and you want air conditioning.",
    },
    {
      name: "Little Havana",
      area: "Calle Ocho",
      note: "A short ride west. Domino park, coffee, and Versailles. Not a morning-of plan.",
    },
    {
      name: "Wynwood",
      area: "North of downtown",
      note: "Murals and warehouses. Go the day before. It is the wrong neighborhood to be searching for a parking garage at boarding time.",
    },
    {
      name: "Everglades airboat",
      area: "West of the city",
      note: "A half-day at least, once you add the drive out and back. Book it only if you have the day before the cruise free. Do not connect it to a noon all-aboard.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "PortMiami hotels for cruise night",
      description:
        "Where to stay before a PortMiami cruise: downtown and Brickell hotels, terminal letters, and why you should not plan to walk onto Dodge Island.",
      h1: "PortMiami hotels for the night before your cruise",
      kicker: "Dodge Island cruise port",
      intro: [
        "PortMiami is on Dodge Island, across a bridge and a tunnel from downtown. Royal Caribbean, Norwegian, Carnival, MSC, and Virgin Voyages all use it, in lettered terminals rather than one shared hall. There is no hotel on the island to walk to with a suitcase. The night before is a downtown or Brickell hotel, then a short car ride in the morning.",
        "Miami International is the convenient airport, often 15 to 25 minutes from the port when traffic cooperates and longer when it does not. Fort Lauderdale is the backup airport and a longer morning. If you already have a hotel on the beach in Miami Beach, you are choosing a scenic night and a slower embarkation. Bayfront and Brickell are the practical silos.",
        "Terminal letters change by ship. Miami-Dade describes Terminal A as Royal Caribbean's Crown of Miami, Terminal B as Norwegian's Pearl of Miami, Terminal C as a shared terminal, and Terminals D, E, and F as Carnival's. A further Royal Caribbean terminal, G, has been in construction. MSC and Virgin sail here too. The letter on your boarding pass is the one that matters, and the entrance you use can be the tunnel or the bridge depending on that letter.",
      ],
      sections: [
        {
          heading: "Where to sleep",
          paragraphs: [
            "InterContinental, YVE, and the Holiday Inn sit on the downtown side closest to the port. Hyatt Regency Miami and Hilton Miami Downtown are the full-service workhorses. Brickell, including the Mandarin Oriental on Brickell Key, EAST, EPIC, the JW Marriott, and the Four Seasons, is the better neighborhood if the hotel itself is the treat. None of them remove the morning ride.",
          ],
          links: [
            { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels nearest the port" },
            { href: "/portmiami/downtown-miami-hotels", label: "Downtown Miami" },
            { href: "/portmiami/brickell-hotels", label: "Brickell hotels" },
          ],
        },
        {
          heading: "Parking is a different decision",
          paragraphs: [
            "The port has terminal garages. Downtown hotel garages are built for overnight guests, not always for a seven-night cruise. If you are flying, skip the car. If you are driving, compare the port garage with a hotel that will put multi-day parking in writing. Classic park-and-cruise is a weaker product here than it is in Cape Canaveral.",
          ],
          links: [
            { href: "/portmiami/cruise-parking", label: "PortMiami parking" },
            { href: "/portmiami/park-and-cruise-hotels", label: "What park-and-cruise means in Miami" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Downtown hotels closest to the port",
      hotelIntro:
        "Closest means a short ride, not a walk. Confirm garage rules if the car is staying longer than you are.",
      showMap: true,
      faqs: [
        {
          q: "Can I walk from a downtown hotel to the ship?",
          a: "Not in any way you will enjoy with luggage. The terminals are on Dodge Island. Plan a rideshare, taxi, hotel car, or a prebooked transfer, and use the terminal named on your documents.",
        },
        {
          q: "Which airport should I use?",
          a: "Miami International is the close one. Fort Lauderdale is a reasonable fare and a worse morning. If the flight lands after dinner, the hotel inside MIA is simpler than crossing downtown at night.",
        },
        {
          q: "Do Miami hotels run free cruise shuttles?",
          a: "Do not count on it. A few packages include a van. Most people use rideshare or a booked transfer. Ask the hotel which product they actually sell for your terminal letter.",
        },
      ],
      viator: [
        {
          label: "Miami tours, including Everglades trips",
          path: "/Miami/d662",
          detail: "Schedule any Everglades or city tour for the day before embarkation, with a return that is not tight against boarding.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "PortMiami park-and-cruise hotels",
      description:
        "Park-and-cruise is uncommon at PortMiami. How downtown parking really works, and when the port garage is the cleaner choice.",
      h1: "Park-and-cruise hotels near PortMiami",
      kicker: "Get the parking days in writing",
      intro: [
        "PortMiami does not have a Cape Canaveral-style row of hotels selling park-and-cruise as the default product. The port is on an island. The hotels are in downtown garages built for people who are sleeping upstairs, not for a week of cruise parking. Some will agree to keep the car. Many will not, or they will price it like a daily garage.",
        "If you are driving the East Coast to a Miami sailing, price the port's terminal parking first. Then ask one downtown hotel, in writing, whether the car can stay through debarkation day, what the height limit is, and how you get from that garage to your terminal letter. If the hotel only includes parking on nights you occupy the room, you do not have park-and-cruise. You have a one-night stay and a problem.",
      ],
      sections: [
        {
          heading: "When to skip the car entirely",
          paragraphs: [
            "Fly into MIA, sleep downtown or at the airport hotel, and take a transfer both ways. That is the trip PortMiami is built for. A rental car you drive twice, from the airport to the hotel and from the hotel to the port, is the expensive version of a rideshare.",
          ],
          links: [
            { href: "/portmiami/cruise-parking", label: "How port parking works" },
            { href: "/guides/park-and-cruise-explained", label: "Park-and-cruise, explained" },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "Downtown hotels to ask about multi-day parking",
      hotelIntro:
        "Ask. A Bayfront address does not mean the garage wants your car for a week.",
      showMap: true,
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "PortMiami hotels and cruise shuttles",
      description:
        "Why most PortMiami hotel nights use a transfer or rideshare instead of a cruise shuttle, and what to ask if a van is offered.",
      h1: "Hotels with a ride to PortMiami",
      kicker: "A van is a package, not a neighborhood feature",
      intro: [
        "Do not shop PortMiami the way you shop Port Canaveral. There is no strip of hotels running a morning loop to a terminal across the street. The island is a security zone. The usual morning is a rideshare, a taxi, a hotel car, or a transfer you booked with the cruise line or a ground operator.",
        "If a hotel advertises a cruise shuttle, pin down the details. Which terminal letters, what time, how many people, how many bags, and whether the vehicle comes back to that hotel after the cruise. A shuttle to Terminal A does not help a Carnival sailing at Terminal F. If the hotel is really handing you a phone number for a car service, price that service against a normal rideshare from Biscayne Boulevard before you pay extra for the room.",
      ],
      sections: [
        {
          heading: "The reliable version",
          paragraphs: [
            "Stay downtown, at InterContinental, YVE, the Holiday Inn, or Hyatt Regency Miami, and leave with a driver who has the terminal address. Brickell hotels work the same way with a few more minutes of traffic. South Beach hotels work if you enjoy the beach enough to accept a longer, more congested morning.",
          ],
          links: [
            { href: "/portmiami/getting-to-the-port", label: "Tunnel, bridge, and rideshare" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Hotels a short ride from the island",
      hotelIntro:
        "Listed for proximity. Confirm any van directly. Most of these stays are a rideshare morning.",
      showMap: true,
    },
    {
      slug: "hotels-near-port-of-miami",
      nav: "Near the port",
      title: "Hotels near the Port of Miami",
      description:
        "The downtown hotels closest to PortMiami, on Biscayne Bay and the Miami River, and how long the morning ride actually is.",
      h1: "Hotels near the Port of Miami",
      kicker: "Bayfront and the river",
      intro: [
        "Near, at PortMiami, means downtown Miami on the mainland side of the bridge. InterContinental Miami at 100 Chopin Plaza faces the bay at Bayfront Park. YVE Hotel Miami is at 146 Biscayne Boulevard. Holiday Inn Port of Miami Downtown is in that same downtown grid. Hyatt Regency Miami is a few blocks in, at 400 SE 2nd Avenue by the river.",
        "From those doors to a cruise terminal is a short drive and an unpredictable one. Ship mornings stack cars at the tunnel and the bridge. Leave earlier than a quiet Tuesday map suggests. You cannot Uber to the wrong letter and stroll along the island to the right one with four suitcases. Match the pin to the terminal on the boarding pass.",
      ],
      sections: [
        {
          heading: "Brickell is near, with an asterisk",
          paragraphs: [
            "Brickell Key and the Brickell Avenue hotels are close on a map and a neighborhood away in traffic. Stay there for the hotel. Stay on Biscayne Bay if the only goal is the shortest morning. The airport hotel is the third category: closest to the flight, not to the ship.",
          ],
          links: [
            { href: "/portmiami/brickell-hotels", label: "Brickell, if the hotel is the point" },
            { href: "/portmiami/hotels-near-miami-airport", label: "Sleeping at MIA" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Closest mainland hotels",
      hotelIntro: "A short ride to Dodge Island. Not a walk.",
      showMap: true,
    },
    {
      slug: "downtown-miami-hotels",
      nav: "Downtown",
      title: "Downtown Miami cruise hotels",
      description:
        "Downtown Miami hotels for a PortMiami sailing: Bayfront, the river, and Worldcenter, and who each one suits.",
      h1: "Downtown Miami hotels before a cruise",
      kicker: "The practical neighborhood",
      intro: [
        "Downtown is the right Miami neighborhood for embarkation. You can walk Bayfront Park and Bayside without committing to South Beach traffic, eat on the river, and still be a short ride from the port in the morning. The InterContinental is the bayfront full-service hotel. Hilton Miami Downtown, farther north on Biscayne, has the bigger rooms families use. Hyatt Regency Miami is the convention-hotel version by the river. citizenM at Worldcenter is the smaller, design-forward room.",
        "YVE and the Holiday Inn are the simpler downtown stays when you mostly need a bed near the bridge. Use downtown if you are flying in, taking a transfer, and do not need a beach. Use Brickell if you want a nicer hotel and will pay for it with a slightly longer morning.",
      ],
      sections: [
        {
          heading: "A downtown evening",
          paragraphs: [
            "Museum Park, Bayside, and a river dinner are enough. Save Little Havana and Wynwood for the day you arrive, while it is still light and you are not watching a boarding window. Put the terminal letter in the rideshare note before you go to sleep.",
          ],
        },
      ],
      hotelTags: ["downtown"],
      hotelTitle: "Downtown hotels",
      hotelIntro: "Mainland hotels between the river, Biscayne Boulevard, and Worldcenter.",
      showMap: true,
      map: { lat: 25.775, lng: -80.19, label: "Downtown Miami", zoom: 14 },
    },
    {
      slug: "brickell-hotels",
      nav: "Brickell",
      title: "Brickell hotels near PortMiami",
      description:
        "Brickell and Brickell Key hotels before a PortMiami cruise, from the Mandarin Oriental to the Four Seasons, and the morning ride they add.",
      h1: "Brickell hotels near PortMiami",
      kicker: "Stay for the hotel",
      intro: [
        "Brickell is where Miami's nicer high-rise hotels are concentrated, just south of downtown. Mandarin Oriental sits on Brickell Key. Kimpton EPIC is on the river at the neighborhood's north edge. EAST Miami, JW Marriott, and Four Seasons Hotel Miami line the Brickell financial district. All of them are a credible night before a cruise. None of them are the port.",
        "Choose Brickell if you want the room, the restaurant, and the skyline, and you will book a car in the morning. Choose downtown Bayfront if you want to shave minutes off embarkation. The traffic difference is real on a Saturday when more than one ship is boarding.",
      ],
      sections: [
        {
          heading: "Who each hotel is for",
          bullets: [
            "Mandarin Oriental: the classic luxury night, on its own key",
            "EPIC: riverfront, slightly closer to downtown",
            "EAST: a Brickell high-rise without the resort feel",
            "JW Marriott: more space for a family",
            "Four Seasons: the splurge, with a car arranged ahead",
          ],
          paragraphs: [
            "Brickell Key looks close to the cruise channel on a map. You still leave by car. Do not plan to walk the bridge with luggage.",
          ],
        },
      ],
      hotelTags: ["brickell"],
      hotelTitle: "Brickell hotels",
      hotelIntro: "Luxury and upper-upscale stays south of downtown.",
      showMap: true,
      map: { lat: 25.76, lng: -80.191, label: "Brickell, Miami", zoom: 14 },
    },
    {
      slug: "hotels-near-miami-airport",
      nav: "Miami airport",
      title: "Miami airport hotels before PortMiami",
      description:
        "When to sleep at Miami International before a cruise, and when a downtown hotel is worth the extra ride from MIA.",
      h1: "Hotels near Miami International before a cruise",
      kicker: "MIA to the port is a short, uneven ride",
      intro: [
        "Miami International is the right airport for PortMiami. Off-peak, many passengers see something like 15 to 25 minutes to the cruise terminals. Peak and ship mornings stretch that. The hotel inside the airport is the correct room if you land late, leave early the next day, or do not want to deal with downtown on the night you get in.",
        "If you have an afternoon and an evening, go downtown or to Brickell. You will have a neighborhood instead of a concourse, and the morning ride to the ship is from a better starting point than the west side of the airport. Fort Lauderdale-Hollywood is the airport to avoid for a Miami ship unless the fare is the whole point. That drive can be 45 minutes or it can be much more.",
      ],
      sections: [
        {
          heading: "Skip the rental counter",
          paragraphs: [
            "A car you only need for the airport, the hotel, and the port is three rides you could have booked as transfers. Use a rental if you are going to the Everglades or the Keys on your own. Otherwise book the transfer and spend the morning in a vehicle that already knows the terminal.",
          ],
          links: [
            { href: "/portmiami/getting-to-the-port", label: "Getting from MIA to the terminal" },
          ],
        },
      ],
      hotelTags: ["airport"],
      hotelTitle: "At the airport",
      hotelIntro:
        "The in-terminal hotel is the one to know by name. The map shows the wider airport hotel cluster.",
      showMap: true,
      map: { lat: 25.7959, lng: -80.287, label: "Miami International Airport", zoom: 12 },
      viator: [
        {
          label: "Miami tours and private transport",
          path: "/Miami/d662",
          detail: "Look for port transfers if you would rather not rideshare at dawn with luggage.",
        },
      ],
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near PortMiami",
      description:
        "The realistic lower-cost nights before a PortMiami cruise: downtown limited-service hotels and the airport, not South Beach bargains.",
      h1: "Budget hotels near PortMiami",
      kicker: "Cheap and far is not cheap",
      intro: [
        "A bargain room in Doral, Homestead, or north Miami Beach can cost more than a downtown Holiday Inn once you add a morning car at surge prices with luggage. The budget play at this port is a limited-service downtown hotel, or the airport hotel if your flight dictates it. Holiday Inn Port of Miami Downtown is the obvious name. It will not feel like the Mandarin Oriental. It will be in the right part of the city.",
        "Brickell luxury is a different purchase. If the rate there is suddenly close to a downtown limited-service rate on a dead sailing, take the better hotel. If it is not, do not stretch into Brickell and then decline a transfer to save money. The transfer is the part that gets you on the ship.",
      ],
      sections: [
        {
          heading: "What the lower rate leaves out",
          paragraphs: [
            "Downtown budget rooms are smaller, and parking is the line item that surprises people. Ask for the cruise-length parking price before you book on room rate alone. If the answer is awkward, use the port garage or do not bring the car.",
          ],
        },
      ],
      hotelTags: ["budget"],
      hotelTitle: "The value night downtown",
      hotelIntro: "Limited-service, in the right neighborhood. Confirm parking separately.",
      showMap: true,
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Luxury hotels near PortMiami",
      description:
        "Luxury hotels that actually make sense before PortMiami: Mandarin Oriental, Four Seasons, EPIC, EAST, and the bayfront InterContinental.",
      h1: "Luxury hotels near PortMiami",
      kicker: "Brickell, Brickell Key, and Bayfront",
      intro: [
        "Miami is the Florida cruise port where a luxury hotel is a real category, not a renamed beach motel. Mandarin Oriental on Brickell Key and Four Seasons on Brickell Avenue are the top of the list. Kimpton EPIC and EAST Miami are the design-hotel tier just beside them. InterContinental Miami is the luxury-leaning choice if you would rather be on Bayfront Park than deeper in Brickell.",
        "South Beach luxury is a different vacation. It is a fine night if you are in Miami for the beach and the ship is an add-on. It is a self-imposed delay if you are only here to board. Book the room you want, then pay for a car to the terminal letter. Do not bolt a cheap transfer onto a expensive hotel and hope the driver knows the port.",
      ],
      sections: [
        {
          heading: "Morning from a nice hotel",
          paragraphs: [
            "Arrange the car the night before. Saturday sailings overlap. A luxury lobby does not have a secret road onto Dodge Island. You will use the same tunnel or bridge as everyone else, ideally with someone else handling the luggage.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "Luxury and upper-upscale hotels",
      hotelIntro: "Chosen for the hotel. The port is still a ride.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels near PortMiami",
      description:
        "Family-friendly hotels before a PortMiami cruise, where connecting rooms and a short ride matter more than a beach club.",
      h1: "Family hotels near PortMiami",
      kicker: "Space downtown, not a resort maze",
      intro: [
        "Families sailing from Miami usually need a room that can hold people and bags, and a morning that does not involve a beach shuttle plus a port shuttle. Hilton Miami Downtown and Hyatt Regency Miami are the full-service downtown options with more conventional space. JW Marriott in Brickell is the step up when you want a larger hotel and will leave extra time.",
        "A suite with a real door between the beds beats a stylish single room with a crib request. Ask about connecting rooms before you arrive. Miami hotels sell out around holidays and peak Caribbean sailings. Eat dinner somewhere walkable from the hotel so you are not loading car seats twice in one night.",
      ],
      sections: [
        {
          heading: "Documents and the morning",
          paragraphs: [
            "Cruise lines are strict about birth certificates and passports for children. Have them in a single folder before you leave the hotel. The rideshare needs space for the bags and the people. A standard car is often not enough for five. Book a larger vehicle the night before, not on the curb.",
          ],
          links: [
            { href: "/guides/night-before-cruise-checklist", label: "Night-before checklist" },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Hotels that work better for families",
      hotelIntro: "Larger downtown and Brickell hotels. Confirm bed counts for your party.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "PortMiami cruise parking guide",
      description:
        "PortMiami terminal garages, tunnel versus bridge entrances, and why a downtown hotel garage is not automatically cruise parking.",
      h1: "PortMiami cruise parking",
      kicker: "Park at the terminal, or do not bring the car",
      intro: [
        "PortMiami has parking at the cruise terminals. Which garage you use depends on the terminal letter, and the driving entrance can be the PortMiami Tunnel from I-395 or the bridge, again depending on the terminal. Follow the port's directions for the letter on your documents. A generic GPS pin for PortMiami is how drivers end up at the wrong gate on a morning when U-turns are miserable.",
        "Hotel parking downtown is a separate market. Ask whether a garage will store the car for the cruise or only while you are a registered guest. If the answer is nightly parking at a downtown rate, multiply it. Then compare it with the port's own cruise parking. Flying passengers should skip this decision and take a transfer.",
      ],
      sections: [
        {
          heading: "A simple rule",
          bullets: [
            "Flying, no plans inland: no rental car",
            "Driving the coast to the ship: price the port garage first",
            "Hotel park-and-cruise: only with the days and the height limit in writing",
            "Debarkation: know which garage you used, because the island has more than one",
          ],
          paragraphs: [
            "Rates change and are easy to misremember. Read them the week you sail, on the port's site, and include every day the car is in the lot.",
          ],
          links: [
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "Port parking versus hotel parking" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to PortMiami cruise terminals",
      description:
        "How to reach PortMiami from MIA, downtown, or Brickell, including the tunnel, the bridge, and why the terminal letter matters.",
      h1: "Getting to PortMiami",
      kicker: "Tunnel or bridge, then the right letter",
      intro: [
        "From Miami International, drivers typically use the Dolphin Expressway and I-395 toward the port. The PortMiami Tunnel is the modern entrance for many terminal trips. Some terminals are signed via the bridge instead. The port and the cruise line will tell you which approach matches your letter. Believe the document over a blog, including this one, if they disagree on the week you sail.",
        "From a downtown or Brickell hotel, it is a rideshare or a short drive, not a walk. Give the driver the terminal name and the cruise boulevard address if you have it. From Miami Beach, allow much more time. From Fort Lauderdale, allow a real drive, not a neighborly ten minutes. Weekend sailings and rain both add delay.",
      ],
      sections: [
        {
          heading: "Coming back off the ship",
          paragraphs: [
            "Arrivals use the same island, with a different kind of crowding. If someone is picking you up, agree on the terminal letter before the ship docks. If you are going to MIA, a prebooked transfer is calmer than hunting a car at the curb with customs behind you. If the car is in a specific garage, follow signs back to that garage.",
          ],
          links: [
            { href: "/portmiami/hotels-near-miami-airport", label: "Airport hotel on the way home" },
          ],
        },
      ],
      showMap: true,
      viator: [
        {
          label: "Miami shore excursions and transfers",
          path: "/Miami/d662",
          detail: "Filter for port transportation if you want a driver instead of rideshare.",
        },
      ],
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a PortMiami cruise",
      description:
        "Bayfront, museums, Little Havana, Wynwood, and Everglades airboats: what fits the day before a PortMiami sailing.",
      h1: "Things to do before a PortMiami cruise",
      kicker: "Stay on the near side of the clock",
      intro: [
        "If you have one afternoon, stay near the hotel. Bayfront Park, Bayside Marketplace, and Museum Park, with the Pérez Art Museum and the Frost Science museum, are the downtown set. They fit a cruise eve because you can walk back and pack. Little Havana and Wynwood are a short ride and a good use of the day you arrive, as long as you are back for dinner near the room.",
        "An Everglades airboat is the half-day people want, and it deserves a full half-day. The drive west, the tour, and the drive back do not belong on embarkation morning. South Beach is the same warning in a different direction. See it the day before, or skip it. Do not be on Ocean Drive when your boarding group is being called on Dodge Island.",
      ],
      sections: [
        {
          heading: "A clean split",
          bullets: [
            "Two hours: Bayfront and Bayside",
            "Half-day, weather hot: Museum Park",
            "Half-day, you want Miami: Little Havana or Wynwood, then back",
            "Full extra day: Everglades, not connected to all-aboard",
          ],
          paragraphs: [
            "Book the tour with an end time that leaves a buffer. Miami traffic is not a rounding error.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Miami and Everglades tours",
          path: "/Miami/d662",
          detail: "Pick a return that lands well before you need to be at the terminal.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near PortMiami",
      description:
        "Where to eat downtown and in Brickell the night before PortMiami, and which famous Miami restaurants are a bad embarkation plan.",
      h1: "Restaurants near PortMiami",
      kicker: "Dinner on the mainland",
      intro: [
        "Eat within a short ride of the hotel. Garcia's on the Miami River is the casual seafood answer. Perricone's is the easy Brickell courtyard. If you are at the Mandarin Oriental, La Mar is upstairs from the lobby in spirit if not in feet. Bayside Marketplace covers the night you want something simple and close to Bayfront.",
        "Joe's Stone Crab and a long South Beach evening are famous for a reason, and they are a poor plan with a boarding window the next morning. Versailles in Little Havana is worth a late lunch on arrival day. It is not worth a cross-town breakfast on sailing day.",
      ],
      sections: [
        {
          heading: "Embarkation morning",
          paragraphs: [
            "Use the hotel breakfast or a coffee you can carry. Downtown Miami is walkable until you add a deadline and four bags. The port is not a place you arrive early to eat. Eat first, then go.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "PortMiami cruise lines and terminals",
      description:
        "Which cruise lines use PortMiami, how the lettered terminals are organized, and why your boarding pass beats any standing assignment.",
      h1: "Cruise lines and terminals at PortMiami",
      kicker: "Follow the letter",
      intro: [
        "Miami-Dade's port pages describe a set of lettered terminals on Dodge Island. Terminal A is Royal Caribbean's Crown of Miami, at 2000 North Cruise Boulevard, opened in 2018. Terminal B is Norwegian's Pearl of Miami. Terminal C serves more than one line. Terminals D, E, and F are Carnival's, with D and E expanded for larger ships and F renovated later. Terminal G, at the west end, has been under construction for Royal Caribbean with an opening the county has put in 2027.",
        "MSC Cruises and Virgin Voyages also sail from PortMiami, and ships move between letters. Celebrity and other lines appear on some sailings. If a guide, a driver, or this page disagrees with your boarding pass, follow the pass. Tell the driver the letter and the approach the cruise line specifies, tunnel or bridge.",
      ],
      sections: [
        {
          heading: "How to use this on sailing morning",
          bullets: [
            "Read the terminal letter the night before",
            "Save the terminal address offline in case the map app misplaces the island",
            "Do not aim at Terminal G unless your documents name it",
            "Downtown hotels still require a car onto the island",
          ],
          paragraphs: [
            "The hotels for this port are on the mainland. Pick the neighborhood after you know you are definitely sailing from Miami and not from Port Everglades, which is a different county and a different morning.",
          ],
          links: [
            { href: "/guides/florida-cruise-terminal-addresses", label: "Every Florida cruise terminal address" },
            { href: "/cruise-lines/royal-caribbean", label: "Royal Caribbean in Florida" },
            { href: "/cruise-lines/carnival", label: "Carnival in Florida" },
            { href: "/cruise-lines/virgin-voyages", label: "Virgin Voyages" },
            { href: "/port-everglades", label: "Port Everglades is not this port" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "PortMiami cruise hotel FAQ",
      description:
        "Answers on the closest hotels to PortMiami, walking to the ship, MIA versus FLL, shuttles, and parking a car for the cruise.",
      h1: "PortMiami hotel FAQ",
      kicker: "The island and the mainland",
      intro: [
        "PortMiami questions are usually about the gap between a downtown hotel and an island terminal. The gap is small in miles and large if you treat it like a walk.",
      ],
      sections: [
        {
          heading: "Next pages",
          paragraphs: ["Use the cluster that matches the decision you are actually making."],
          links: [
            { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels near the port" },
            { href: "/portmiami/cruise-parking", label: "Parking" },
            { href: "/portmiami/getting-to-the-port", label: "Getting there" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "What is the closest hotel to the Port of Miami?",
          a: "On the mainland, InterContinental Miami at Bayfront Park, YVE on Biscayne Boulevard, and Holiday Inn Port of Miami Downtown are the names to start with. Hyatt Regency Miami is a few blocks inland at the river. You still need a ride onto Dodge Island.",
        },
        {
          q: "Can I walk to PortMiami?",
          a: "No, not as a luggage plan. The terminals are on the island. Use a rideshare, taxi, transfer, or the port's own directions if you are driving.",
        },
        {
          q: "Is the airport hotel a good idea?",
          a: "Yes if the flight is late or very early. No if you have a full evening and want a neighborhood. MIA is often 15 to 25 minutes from the port without heavy traffic.",
        },
        {
          q: "Which terminal does Royal Caribbean use?",
          a: "The county identifies Terminal A, the Crown of Miami at 2000 North Cruise Boulevard, with Royal Caribbean. Individual ships can be assigned differently, and Terminal G has been a future Royal Caribbean project. Read your documents.",
        },
        {
          q: "Where does Carnival sail from in Miami?",
          a: "Miami-Dade identifies Terminals D, E, and F with Carnival. Confirm the specific letter for your ship.",
        },
        {
          q: "Should I park at the hotel for the week?",
          a: "Only if the hotel confirms multi-day parking. Many downtown garages are priced and insured for overnight guests. The port garage is often the cleaner contract if you insist on bringing a car.",
        },
      ],
    },
  ],
};

export default port;
