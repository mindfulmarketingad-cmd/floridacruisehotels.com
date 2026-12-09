import type { Port } from "@/content/types";

const port: Port = {
  slug: "key-west",
  name: "Key West",
  shortName: "Key West",
  city: "Key West",
  lat: 24.5596,
  lng: -81.8075,
  mapLabel: "Key West cruise pier at Mallory Square",
  summary:
    "Ships that call use the pier at Mallory Square. Old Town is the hotel district. Large-ship access is limited, so confirm your ship is actually docking.",
  airportCode: "EYW",
  airportName: "Key West International Airport",
  driveSummary:
    "EYW is a small airport on the island. Most drive-in passengers come down US-1 from Miami, about four hours without stops.",
  cruiseLines: ["Smaller ships and seasonal calls"],
  terminals: [
    {
      name: "Mallory Square cruise pier",
      address: "Mallory Square, Key West",
      notes:
        "Cruise calls use the pier beside Mallory Square, at the north end of Duval Street. Key West limits larger cruise ships. Confirm your ship is scheduled to dock before you build a hotel plan around the pier.",
    },
  ],
  hotels: [
    {
      id: "ocean-key",
      name: "Ocean Key Resort & Spa",
      address: "Zero Duval Street, Key West",
      area: "Mallory Square",
      lat: 24.5606632,
      lng: -81.8067477,
      tags: ["terminal", "luxury"],
      note: "At the foot of Duval Street, beside the sunset pier and the cruise dock. The closest serious hotel to the ships. Old Town parking is the constraint. Ask what the hotel can actually do with a car before you drive down US-1.",
    },
    {
      id: "pier-house",
      name: "Pier House Resort & Spa",
      address: "One Duval Street, Key West",
      area: "Mallory Square",
      lat: 24.5612868,
      lng: -81.8057593,
      tags: ["terminal", "luxury"],
      note: "The other harbor resort at the top of Duval, next to the same sunset waterfront. You can walk to Mallory Square. You should not plan on a garage full of cruise-week cars.",
    },
    {
      id: "marker-kw",
      name: "The Marker Key West Harbor Resort",
      address: "200 William Street, Key West",
      area: "Historic Seaport",
      lat: 24.5604537,
      lng: -81.8017143,
      tags: ["terminal", "luxury"],
      note: "On the Historic Seaport, a short walk from Mallory Square in one direction and the harbor restaurants in the other. A strong Old Town base. Confirm parking before you arrive with a car.",
    },
    {
      id: "southernmost",
      name: "Southernmost Beach Resort",
      address: "South Street, Key West",
      area: "South end of Old Town",
      lat: 24.5471273,
      lng: -81.7948997,
      tags: ["beach", "family"],
      note: "Beach resort at the south end of Old Town, near the Southernmost Point. A longer walk to the cruise pier and a better beach. Parking is still an Old Town problem.",
    },
    {
      id: "casa-marina",
      name: "Casa Marina Key West",
      address: "Reynolds Street, Key West",
      area: "South of Old Town",
      lat: 24.5503361,
      lng: -81.7900309,
      tags: ["beach", "luxury", "family"],
      note: "The historic oceanfront hotel toward the Atlantic side, a walk or a short ride from Duval. Quieter than the pier hotels. Not a cruise-terminal hotel in the mainland sense.",
    },
    {
      id: "parrot-key",
      name: "Parrot Key Hotel & Resort",
      address: "Key West",
      area: "Toward Stock Island",
      lat: 24.5662646,
      lng: -81.773694,
      tags: ["parking", "family"],
      note: "A resort with more car-friendly geography than Old Town, toward the Stock Island side of the island. The reason to book it is space and a place for the vehicle, then a taxi or rideshare to Mallory Square.",
    },
    {
      id: "oceans-edge",
      name: "Oceans Edge Resort & Marina",
      address: "Stock Island",
      area: "Stock Island",
      tags: ["parking", "family"],
      note: "A Stock Island marina resort across the bridge from Old Town. This is where drivers often end up because Old Town garages are small. You will ride to the pier. Confirm the parking rules for the nights you are not in the room if that is your plan.",
    },
  ],
  restaurants: [
    {
      name: "El Meson de Pepe",
      area: "Mallory Square",
      note: "Cuban food on the square, as close to the cruise pier as a restaurant gets. Easy sunset timing.",
    },
    {
      name: "Blue Heaven",
      area: "Bahama Village",
      note: "The courtyard restaurant people book when they want one Key West dinner. Reserve. It is a walk from the pier hotels and a ride from Stock Island.",
    },
    {
      name: "Camille's",
      area: "Old Town",
      note: "A classic breakfast room. Go the morning you are not rushing for a gangway.",
    },
    {
      name: "Pepe's Cafe",
      area: "Old Town",
      note: "An old breakfast and lunch room. Fit it in the day before a tight departure.",
    },
    {
      name: "Half Shell Raw Bar",
      area: "Historic Seaport",
      note: "Casual oysters at the seaport, near The Marker. The unfussy dinner.",
    },
    {
      name: "Louie's Backyard",
      area: "South Roosevelt / ocean",
      note: "Oceanfront and a reservation. A night for people staying toward Casa Marina, not a quick bite before a ship.",
    },
    {
      name: "A&B Lobster House",
      area: "Harbor",
      note: "Waterfront special-occasion dinner near the harbor. Book it. Do not stack it against a boarding time.",
    },
  ],
  activities: [
    {
      name: "Mallory Square sunset",
      area: "At the cruise pier",
      note: "The free evening. Street performers, the harbor, and the reason the pier hotels cost what they cost. Go even if you are sailing the next day.",
    },
    {
      name: "Duval Street",
      area: "Old Town",
      note: "The main street from the pier to the Atlantic end. Walk it in the daytime if you want to see anything other than the bars.",
    },
    {
      name: "Ernest Hemingway Home",
      area: "Old Town",
      note: "The house and the cats. An hour or so, and the right size for a port day. Buy tickets ahead in season.",
    },
    {
      name: "Fort Zachary Taylor",
      area: "West end of the island",
      note: "The real public beach and a fort. A short ride or a warm walk from Mallory Square.",
    },
    {
      name: "Dry Tortugas",
      area: "A ferry or seaplane west",
      note: "A full-day trip. Do not book it on a day you also need to board or meet a ship. The ferry takes the day.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "Key West cruise pier hotels",
      description:
        "Hotels for a Key West cruise call: Mallory Square, Old Town, and Stock Island, plus why large ships are limited here.",
      h1: "Key West hotels for a cruise call",
      kicker: "Mallory Square pier",
      intro: [
        "Key West is not a turnaround port like Miami or Port Canaveral. Ships that call dock at the pier beside Mallory Square, at the north end of Duval Street. The island has also limited the largest cruise ships, so a plan built for a mega-ship may not match the schedule. Confirm that your ship is actually docking before you book a nonrefundable pier hotel around it.",
        "When the ship is real, the hotel decision is Old Town versus a place you can park. Ocean Key, Pier House, and The Marker put you beside the harbor. Southernmost Beach Resort and Casa Marina put you nearer the Atlantic. Parrot Key and Oceans Edge on Stock Island are where a car is less of a crisis. Key West International is a small airport. The Overseas Highway from Miami is about four hours when it is behaving, and longer when it is not.",
      ],
      sections: [
        {
          heading: "This is a walking port",
          paragraphs: [
            "From the Mallory Square hotels you can walk to the pier, the sunset celebration, and the top of Duval. You cannot treat the island like a Florida cruise terminal with a garage across the street. If you drove, decide where the car sleeps before you reach the last bridge.",
          ],
          links: [
            { href: "/key-west/hotels-near-the-cruise-pier", label: "Pier hotels" },
            { href: "/key-west/hotels-with-parking", label: "Where to put a car" },
            { href: "/key-west/getting-to-key-west", label: "Flying or driving down" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Harbor hotels",
      hotelIntro: "Closest to Mallory Square. Parking is a separate question.",
      showMap: true,
      faqs: [
        {
          q: "Do big cruise ships still dock in Key West?",
          a: "Key West restricted the largest ships. Smaller ships still call. Confirm your specific ship and date. Do not assume a Miami-style pier operation.",
        },
        {
          q: "Where is the cruise pier?",
          a: "Beside Mallory Square, at the north end of Duval Street. Ocean Key and Pier House are the hotels at that corner.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "Key West park-and-cruise reality",
      description:
        "Classic park-and-cruise does not fit Key West. Where drivers actually leave a car, and why Old Town is a bad week-long garage.",
      h1: "Park-and-cruise does not really exist in Key West",
      kicker: "A car is the hard part",
      intro: [
        "Park-and-cruise, the Cape Canaveral product of a hotel room plus a week of parking and a shuttle to a terminal garage, does not map onto Key West. There is no terminal garage of that kind. Old Town streets are narrow, hotel lots are small, and a ship call is often a day, not a week you are abandoning a car for. If you are a passenger on a ship that is only in port for the day, you do not need a car at all.",
        "If you are staying before or after a call and you drove the Overseas Highway, park at a Stock Island hotel that expects cars, or use a paid Old Town garage that states an overnight rate, and taxi to Mallory Square. Do not assume Ocean Key or Pier House can absorb a minivan for a week because they are next to the pier. Ask, and have a backup.",
      ],
      sections: [
        {
          heading: "The workable version",
          bullets: [
            "Ship day only: no car",
            "Overnight in Old Town: ask the hotel, then a public garage",
            "Drove down and need space: Stock Island",
            "Do not block a residential street and call it parking",
          ],
          paragraphs: [
            "Tow and ticketing are not theoretical in Old Town. Read the sign.",
          ],
          links: [
            { href: "/key-west/hotels-with-parking", label: "Hotels where a car is plausible" },
            { href: "/key-west/cruise-parking", label: "Parking, plainly" },
          ],
        },
      ],
      hotelTags: ["parking"],
      hotelTitle: "More realistic places to keep a car",
      hotelIntro: "Stock Island and the less cramped end of the island. Confirm the rules.",
      showMap: true,
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Getting to the pier",
      title: "Key West hotels and the cruise pier",
      description:
        "Key West pier hotels are walkable. Stock Island hotels are a ride. There is no mainland-style cruise shuttle to count on.",
      h1: "From a Key West hotel to the cruise pier",
      kicker: "Walk or take a short ride",
      intro: [
        "If you are at Ocean Key, Pier House, or The Marker, you walk to Mallory Square. That is the amenity. There is no coach loop, because the pier is the neighborhood. Wear the shoes you can stand in, and do not plan the walk with more luggage than a day ashore requires.",
        "From Southernmost, Casa Marina, Parrot Key, or Stock Island, you want a taxi, a rideshare, or the hotel's own shuttle if it runs one to Old Town. Ask. A resort shuttle to Duval is not the same promise as a timed cruise-terminal van, and Key West does not run on Canaveral's shuttle logic. On a ship day, leave earlier than the distance suggests. Old Town streets clog when a ship is in.",
      ],
      sections: [
        {
          heading: "Passengers going ashore",
          paragraphs: [
            "If you are only ashore for the day, you may not need a hotel at all. If you are staying the night before a departure from the island, sleep at the harbor and walk. Confirm the ship is boarding here and not merely cruising past.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Walkable harbor hotels",
      hotelIntro: "These are the walk. Everywhere else is a ride.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-cruise-pier",
      nav: "Near the pier",
      title: "Hotels near the Key West cruise pier",
      description:
        "Hotels beside the Key West cruise pier at Mallory Square: Ocean Key, Pier House, and The Marker on the harbor.",
      h1: "Hotels near the Key West cruise pier",
      kicker: "Mallory Square and the top of Duval",
      intro: [
        "The pier is at Mallory Square. Ocean Key Resort is at the zero end of Duval Street. Pier House is at One Duval. The Marker is at 200 William Street on the Historic Seaport, a few minutes' walk. Those three are the honest answer to 'near the ship.' Sunset is outside. Cruise traffic, when a ship is in, is also outside.",
        "Casa Marina and Southernmost Beach Resort are real hotels and they are not pier hotels. They are a walk or a ride toward the Atlantic. Use them if you want a beach morning more than you want to watch the lines at the dock.",
      ],
      sections: [
        {
          heading: "If the ship is only in for the day",
          paragraphs: [
            "You may be touring, not sleeping. The harbor hotels matter when you are on the island the night before or the night after. Day visitors should not rent a car to sit near Mallory Square.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Pier-adjacent hotels",
      hotelIntro: "Harbor addresses. Parking not included in the romance.",
      showMap: true,
    },
    {
      slug: "old-town-hotels",
      nav: "Old Town",
      title: "Old Town Key West hotels",
      description:
        "Old Town hotels for a Key West stay around a cruise call, from the harbor to the south end of Duval.",
      h1: "Old Town hotels around a cruise call",
      kicker: "Stay inside the walk",
      intro: [
        "Old Town is the island people mean. The harbor hotels face the cruise pier and the sunset. Farther down Duval and toward South Street, Southernmost Beach Resort puts you at a beach and still in town. You can do Hemingway's house, a gallery, and dinner without a vehicle. That is the luxury that matters here, more than thread count.",
        "The cost of Old Town is the car, if you brought one, and the noise, if your room faces Duval. Ask for a quiet room if you are boarding or flying early. Ask about luggage storage if the ship leaves before hotel checkout or arrives after check-in. Those hours rarely match.",
      ],
      sections: [
        {
          heading: "A night that works",
          paragraphs: [
            "Sunset at Mallory Square, dinner at El Meson, Blue Heaven, or Half Shell, and an early enough walk home that you are not crossing Duval at its loudest if you have a morning. Save the all-island bar crawl for a night you do not have a ship.",
          ],
          links: [
            { href: "/key-west/restaurants", label: "Where to eat" },
          ],
        },
      ],
      hotelTags: ["terminal", "beach"],
      hotelTitle: "Old Town and near-Old Town hotels",
      hotelIntro: "Harbor and south-end resorts. Stock Island is on the parking page.",
      showMap: true,
      map: { lat: 24.5565, lng: -81.8015, label: "Old Town Key West", zoom: 14 },
    },
    {
      slug: "hotels-with-parking",
      nav: "Parking",
      title: "Key West hotels with parking",
      description:
        "Where to stay in Key West if you drove: Stock Island and resorts with real lots, not a wishful Old Town garage.",
      h1: "Key West hotels where a car can actually sit",
      kicker: "Stock Island and space",
      intro: [
        "If you drove US-1, the hotel needs a lot more than it needs a sunset view. Parrot Key Hotel & Resort, toward the Stock Island side, and Oceans Edge on Stock Island are the practical answers on this site. You give up the ability to step out of bed onto Duval. You gain a place to put the vehicle that is not a tow zone.",
        "Old Town hotels sometimes have a handful of spaces and a valet operation that fills. Call and ask whether a space exists for your dates, what it costs per night, and whether the car can stay if you leave on a ship for a day. If the answer is fuzzy, book Stock Island and take a taxi to Mallory Square for sunset. That taxi is cheaper than a bad parking decision.",
      ],
      sections: [
        {
          heading: "Overnight rules",
          paragraphs: [
            "A space for registered guests is not a promise that the car can remain after checkout. If you are sailing away and coming back, say so. If you are only ashore from a ship, you did not need this page.",
          ],
          links: [
            { href: "/key-west/cruise-parking", label: "Parking without a hotel lot" },
          ],
        },
      ],
      hotelTags: ["parking"],
      hotelTitle: "More car-friendly stays",
      hotelIntro: "Confirm availability. Lots are finite even here.",
      showMap: true,
      map: { lat: 24.57, lng: -81.73, label: "Stock Island and east Key West", zoom: 13 },
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels in Key West",
      description:
        "Spending less in Key West before or after a cruise call, without pretending Old Town has mainland prices.",
      h1: "Budget hotels for a Key West cruise stay",
      kicker: "The island sets the price",
      intro: [
        "Key West does not have a cheap season that feels like a mainland highway hotel. Lower rates show up in smaller inns, in the off-weeks, and farther from Duval, including toward Stock Island. The map will show what is actually bookable. Filter for parking if you drove, and for a short ride to Mallory Square if the ship is the point.",
        "A bargain that requires a scooter you do not want, or a parking hunt at 9 p.m., is not a bargain. Pay for a known lot or stay somewhere that includes one. Day visitors from a cruise ship should spend the money on lunch and a museum ticket, not on a hotel they will not sleep in.",
      ],
      sections: [
        {
          heading: "What to cut",
          paragraphs: [
            "Cut the oceanfront view before you cut the ability to get to the pier. Southernmost and Casa Marina are nicer and not required. A clean room with a clear ride to Mallory Square is enough for one night.",
          ],
        },
      ],
      showMap: true,
      hotelIntro: "Use the map for current lower-priced rooms. Old Town rates move with festivals and ship days.",
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Luxury Key West hotels near the pier",
      description:
        "Luxury Key West hotels for a cruise overnight: Ocean Key, Pier House, The Marker, and Casa Marina.",
      h1: "Luxury hotels near the Key West pier",
      kicker: "Harbor or ocean",
      intro: [
        "Ocean Key and Pier House are the luxury hotels that share a sunset with the cruise pier. The Marker is the harbor resort a few blocks toward the seaport. Casa Marina is the historic oceanfront hotel if you would rather hear waves than Mallory Square's crowd. All four are special-occasion rooms. None of them include a private gangway.",
        "Book the harbor pair if the ship is why you are on the island. Book Casa Marina if Key West is why you are on the island and the ship is a departure. Ask about parking as a separate sentence in the same phone call. A beautiful room with nowhere to put the car is how nice trips start badly.",
      ],
      sections: [
        {
          heading: "Sunset",
          paragraphs: [
            "You do not need a ticket for Mallory Square's sunset celebration. You need to walk over from the harbor hotel in time to stand there. That is the luxury you already bought.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "Luxury hotels",
      hotelIntro: "Harbor first for a ship. Ocean for a longer stay.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels in Key West",
      description:
        "Family hotels for a Key West overnight around a cruise: space, a beach, and a sane plan for the car.",
      h1: "Family hotels for a Key West cruise stay",
      kicker: "Room for people, a plan for the car",
      intro: [
        "Families do better with space and a predictable ride than with the loudest corner of Duval. Southernmost Beach Resort and Casa Marina have the resort feel and a beach. Parrot Key and Oceans Edge have an easier relationship with a car. The harbor hotels are wonderful and tight if you are traveling with children and suitcases.",
        "Hemingway's house, Fort Zachary Taylor, and the sunset at Mallory Square are the right size. Dry Tortugas is not, unless it is its own day with no ship attached. Confirm whether the room is really a suite or a standard room with a cot.",
      ],
      sections: [
        {
          heading: "Getting around with children",
          paragraphs: [
            "Old Town is walkable until someone is hot, small, and done. A taxi back from the south end is a normal family choice. Do not rent bikes for people who did not ask for bikes.",
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Easier family stays",
      hotelIntro: "Beach resorts and car-friendly resorts. The pier hotels are better for couples.",
      showMap: true,
    },
    {
      slug: "getting-to-key-west",
      nav: "Getting there",
      title: "Getting to Key West for a cruise",
      description:
        "Fly into EYW, drive US-1 from Miami, or arrive by ship. How to reach the Mallory Square pier without a parking crisis.",
      h1: "Getting to Key West",
      kicker: "A small airport, one road, or a ship",
      intro: [
        "Key West International is on the island and has limited flights, often via Miami or other Florida cities. If you can fly in and taxi to Old Town, do that and do not rent a car. If you drive, US-1 from the Miami area is the only road, about three and a half to four and a half hours before you count stops, drawbridges, and the moment everyone else had the same idea. There is no secret faster route.",
        "The cruise pier is Mallory Square. Tell a taxi that, not just Key West. If your ship is a day call, you are already there and the rest of this page is for the people meeting you or staying the night. If your documents show a different Florida port for embarkation, Key West may only be a port of call in the middle of the week. Pack for that, and sleep in Miami or Fort Lauderdale the night before the cruise starts.",
      ],
      sections: [
        {
          heading: "From Miami or Fort Lauderdale",
          paragraphs: [
            "Those airports are the big-flight options. You then either connect to EYW or drive. Driving is the scenic choice and a full day. Do not drive it on the morning you also need to be at a Mallory Square boarding, if you are among the passengers who embark here at all.",
          ],
          links: [
            { href: "/portmiami", label: "If the cruise actually starts in Miami" },
            { href: "/key-west/hotels-with-parking", label: "If you are driving anyway" },
          ],
        },
      ],
      showMap: true,
      viator: [
        {
          label: "Key West tours",
          path: "/Key-West/d661",
          detail: "Snorkel and sailing trips are for a free day. Dry Tortugas takes the whole day.",
        },
      ],
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "Key West cruise and hotel parking",
      description:
        "Parking in Key West for a cruise overnight: Old Town garages, hotel lots, and why the port-garage model does not apply.",
      h1: "Parking in Key West around a cruise",
      kicker: "No terminal garage",
      intro: [
        "There is no PortMiami-style cruise garage at Mallory Square. Parking is Old Town public garages, hotel valet, or a lot on Stock Island. Rates are high in season and the spaces go. If you are on a ship for the day only, do not rent a car to park it. Walk off the pier.",
        "If you are spending the night and you drove, pay for a known space. Hotel valet at the harbor hotels is limited. Stock Island resorts are the pressure valve. Read the sign on any street space. Residential permits are enforced. A cruise week is a long time to be wrong about a curb.",
      ],
      sections: [
        {
          heading: "Compare the real options",
          bullets: [
            "Day ashore from the ship: no car",
            "One night in Old Town: hotel space or a public garage, reserved if you can",
            "Several nights with a car: Stock Island",
            "Embarking in Miami and visiting Key West mid-cruise: this parking page does not apply",
          ],
          paragraphs: [
            "Height and length still matter. A large van is harder to place than a rental compact. Say what you are driving when you call.",
          ],
          links: [
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "How this differs from a mainland port" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a Key West cruise",
      description:
        "Mallory Square, Duval, Hemingway's house, Fort Zach, and the Dry Tortugas trip you should not stack on sailing day.",
      h1: "Things to do around a Key West cruise call",
      kicker: "The island is the excursion",
      intro: [
        "If the ship gives you a day, you already have the best geography: you wake up at Mallory Square. Sunset is the event, whether or not you are staying the night. Duval Street, the Hemingway Home, and the Southernmost Point marker fill a walk. Fort Zachary Taylor is the beach with a fort attached, at the west end.",
        "A snorkel or sail trip fits a free day if the boat returns with a margin before all-aboard. Dry Tortugas National Park does not fit any day you also need a ship. The ferry is the whole day. Book it when Key West is the destination, not when it is a port of call with a deadline.",
      ],
      sections: [
        {
          heading: "If you are embarking here",
          paragraphs: [
            "Do the walking the day before. Sailing morning is breakfast at Camille's or Pepe's only if the boarding time allows it. Otherwise eat at the harbor hotel and walk to the pier.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Key West snorkel, sail, and history tours",
          path: "/Key-West/d661",
          detail: "Pick a return time that respects all-aboard. Skip Dry Tortugas on a ship day.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near the Key West pier",
      description:
        "Where to eat near the Key West cruise pier and in Old Town, from Mallory Square to the Historic Seaport.",
      h1: "Restaurants near the Key West cruise pier",
      kicker: "Harbor first",
      intro: [
        "El Meson de Pepe is the meal on Mallory Square itself. Half Shell Raw Bar and A&B Lobster House cover the Historic Seaport near The Marker. Blue Heaven is the reservation people want in Bahama Village. Camille's and Pepe's Cafe are breakfast. Louie's Backyard is the oceanfront dinner if you are staying toward the south shore and you booked ahead.",
        "Cruise days fill these rooms. If you care, reserve. If you are off a ship for six hours, eat near the pier so you are not sprinting Duval when the ship calls. Kermit's on Duval is a slice of key lime, not a meal, and that is fine.",
      ],
      sections: [
        {
          heading: "Sunset timing",
          paragraphs: [
            "Eat before the square fills or after you have watched the sun. Trying to sit down at the exact peak is how parties lose each other. The harbor hotels are the easy fallback.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Pier and ships",
      title: "Key West cruise pier and ships",
      description:
        "Key West cruise ships use the Mallory Square pier. Large ships are limited. Confirm a call before you book the harbor hotel.",
      h1: "The Key West cruise pier",
      kicker: "Mallory Square, when a ship is actually due",
      intro: [
        "Cruise ships that call in Key West use the pier at Mallory Square. It is a working waterfront at the head of Duval Street, shared with the sunset celebration and the harbor hotels. It is not a multi-terminal homeport. The city has restricted the largest ships, and which vessels call changes by season. Your ship's itinerary is the document. A general promise that Key West is a cruise port is not enough.",
        "Passengers starting a cruise in Miami, Port Everglades, or Tampa may see Key West as a port of call and need no hotel here at all. Passengers who embark or stay over need the harbor hotels or a Stock Island room plus a ride. There is one pier to know, and a great many hotel brochures that imply they are next to it.",
      ],
      sections: [
        {
          heading: "If your cruise starts elsewhere",
          paragraphs: [
            "Sleep near that embarkation port. Use this page for a shore day, or for a night you added on the island before flying home from EYW.",
          ],
          links: [
            { href: "/portmiami", label: "PortMiami hotels" },
            { href: "/port-everglades", label: "Port Everglades hotels" },
            { href: "/key-west/hotels-near-the-cruise-pier", label: "Pier hotels if you are staying" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "Key West cruise hotel FAQ",
      description:
        "FAQ on Key West cruise hotels, Mallory Square, parking, large-ship limits, and whether you can walk to the pier.",
      h1: "Key West cruise hotel FAQ",
      kicker: "A pier, not a terminal complex",
      intro: [
        "Key West questions are about whether the ship is really coming, and what to do with a car if you are really staying.",
      ],
      sections: [
        {
          heading: "Read next",
          paragraphs: ["Pier hotels and parking are the two decisions."],
          links: [
            { href: "/key-west/hotels-near-the-cruise-pier", label: "Pier hotels" },
            { href: "/key-west/hotels-with-parking", label: "Parking" },
            { href: "/key-west/getting-to-key-west", label: "Getting to the island" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "What is the closest hotel to the cruise ships?",
          a: "Ocean Key Resort and Pier House, at the north end of Duval Street beside Mallory Square. The Marker is a short walk away on the Historic Seaport.",
        },
        {
          q: "Can I walk to the pier?",
          a: "Yes, from those harbor hotels. From Stock Island or the south beach resorts, plan a ride.",
        },
        {
          q: "Where do I park?",
          a: "Not in a cruise-terminal garage, because there isn't one like the mainland ports. Use a hotel lot that confirmed a space, a public Old Town garage, or stay on Stock Island. Day visitors from a ship should not rent a car.",
        },
        {
          q: "Do all cruise ships stop in Key West?",
          a: "No. The island limits the largest ships, and many Florida itineraries never call here. Read your itinerary.",
        },
        {
          q: "Is Key West a homeport?",
          a: "It is mainly a port of call. Some smaller ships embark here on some seasons. Confirm before you book the night as if it were PortMiami.",
        },
        {
          q: "How do I get to the island?",
          a: "Fly into EYW, connect through a larger Florida airport, or drive US-1. The drive from the Miami area is roughly four hours before delays.",
        },
      ],
    },
  ],
};

export default port;
