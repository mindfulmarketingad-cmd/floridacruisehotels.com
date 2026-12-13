import type { CruiseLine } from "@/content/types";

const lines: CruiseLine[] = [
  {
    slug: "royal-caribbean",
    name: "Royal Caribbean",
    title: "Royal Caribbean hotels in Florida",
    description:
      "Where to stay before a Royal Caribbean sailing from Miami, Port Canaveral, Port Everglades, or Tampa. Terminal letters change. Hotels should not.",
    h1: "Royal Caribbean hotels at Florida ports",
    kicker: "Royal Caribbean",
    portSlugs: ["portmiami", "port-canaveral", "port-everglades", "port-tampa-bay"],
    intro: [
      "Royal Caribbean uses more than one Florida port, and the hotel that fits a Miami sailing is the wrong hotel for a Canaveral sailing. In Miami, the county identifies Terminal A, the Crown of Miami at 2000 North Cruise Boulevard, with the line, and a future Terminal G has been under construction. Ships still move. Read the letter on your documents.",
      "At Port Canaveral the line is one of several homeport customers, and you need Exit 54A or 54B to match the terminal number. At Port Everglades, know whether you are at the 17th Street terminals or the south complex on Eller Drive. Tampa sailings use the Channel District terminals on Channelside Drive.",
    ],
    sections: [
      {
        heading: "Start with the port, then the hotel",
        paragraphs: [
          "Pick the port on your booking first. Then use that port's hotel cluster. A South Beach hotel does not help a Canaveral passenger, and a Cocoa Beach hotel does not help a Miami passenger.",
        ],
        links: [
          { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels near PortMiami" },
          { href: "/port-canaveral/park-and-cruise-hotels", label: "Canaveral park-and-cruise" },
          { href: "/port-everglades/hotels-on-17th-street", label: "Everglades 17th Street" },
          { href: "/port-tampa-bay/channelside-and-water-street-hotels", label: "Tampa Channelside" },
        ],
      },
    ],
  },
  {
    slug: "carnival",
    name: "Carnival Cruise Line",
    title: "Carnival cruise hotels in Florida",
    description:
      "Carnival hotels by Florida port: Miami terminals D, E, and F, plus Canaveral, Tampa, Jacksonville, and Port Everglades.",
    h1: "Carnival hotels at Florida cruise ports",
    kicker: "Carnival Cruise Line",
    portSlugs: ["portmiami", "port-canaveral", "port-tampa-bay", "jaxport", "port-everglades"],
    intro: [
      "Carnival is the line that shows up at the most Florida ports on this site. Miami-Dade identifies Terminals D, E, and F at PortMiami with Carnival. Port Canaveral is a major Carnival homeport, with south-side and north-side terminals depending on the ship. Port Tampa Bay is a Carnival town, with terminals on Channelside Drive. JAXPORT says Carnival sails year-round from the single terminal at 9810 August Drive.",
      "The hotel logic changes with the port. Cape Canaveral and Tampa let you sleep near the ship. Jacksonville does not have a hotel at the gate. Miami is a downtown ride onto the island. Book the port you are actually sailing from.",
    ],
    sections: [
      {
        heading: "Port by port",
        paragraphs: ["Each of these is a full hotel guide, not a single booking link."],
        links: [
          { href: "/port-canaveral", label: "Port Canaveral" },
          { href: "/portmiami", label: "PortMiami" },
          { href: "/port-tampa-bay", label: "Port Tampa Bay" },
          { href: "/jaxport", label: "JAXPORT" },
          { href: "/jaxport/carnival-cruise-hotels", label: "Carnival at JAXPORT: address and parking" },
          { href: "/port-everglades", label: "Port Everglades" },
        ],
      },
    ],
  },
  {
    slug: "disney-cruise-line",
    name: "Disney Cruise Line",
    title: "Disney Cruise Line hotels in Florida",
    description:
      "Disney Cruise Line hotels in Florida: Port Canaveral is the main homeport, and Port Everglades sailings need the right terminal.",
    h1: "Disney Cruise Line hotels in Florida",
    kicker: "Disney Cruise Line",
    portSlugs: ["port-canaveral", "port-everglades"],
    intro: [
      "Port Canaveral is Disney Cruise Line's Florida home. Families book Cape Canaveral suite hotels on Astronaut Boulevard and Shorewood Drive so the morning is short and the car can stay if the hotel confirms a park-and-cruise package. North-side terminals on Charles Rowland Drive, via Exit 54A, have long been part of Disney sailings. Your documents still name the terminal. Do not drive to Terminal 3 because a previous trip used the north side.",
      "Disney also sails from Port Everglades. Terminal 4, at the SE 17th Street end of the port, has been used for those sailings. A Fort Lauderdale beach resort is a fun night and a worse morning than a 17th Street hotel. Kennedy Space Center belongs on the day before a Canaveral sailing, not the morning the ship boards.",
    ],
    sections: [
      {
        heading: "Family nights",
        paragraphs: [
          "Suites matter more than a theme. Residence Inn, Homewood Suites, SpringHill, TownePlace, and Ron Jon Cape Caribe are the Canaveral space. Embassy Suites on 17th Street is the Everglades version. Confirm shuttle seats per child if a van is part of the plan.",
        ],
        links: [
          { href: "/port-canaveral/family-hotels", label: "Canaveral family hotels" },
          { href: "/port-everglades/family-hotels", label: "Everglades family hotels" },
          { href: "/port-canaveral/things-to-do", label: "Space Center timing" },
        ],
      },
    ],
  },
  {
    slug: "norwegian",
    name: "Norwegian Cruise Line",
    title: "Norwegian Cruise Line hotels in Florida",
    description:
      "Hotels before a Norwegian sailing from Miami's Pearl of Miami terminal, Port Canaveral, or a seasonal JAXPORT trip.",
    h1: "Norwegian hotels at Florida ports",
    kicker: "Norwegian Cruise Line",
    portSlugs: ["portmiami", "port-canaveral", "jaxport"],
    intro: [
      "At PortMiami, Norwegian's terminal is the Pearl of Miami, Terminal B. You still sleep downtown or in Brickell and ride onto the island. There is no NCL hotel at the curb. At Port Canaveral, Norwegian is one of the homeport lines, and the terminal number decides Exit 54A or 54B. JAXPORT says Norwegian has offered seasonal Bahamas cruises from the August Drive terminal, alongside Carnival's year-round sailings.",
      "Use the port guide that matches the reservation. An Orlando airport hotel is only a Canaveral strategy when the flight lands late. A Miami airport hotel is the same idea for an NCL sailing out of Terminal B.",
    ],
    sections: [
      {
        heading: "Where to read next",
        paragraphs: ["Terminal geography matters more than the logo on the ship."],
        links: [
          { href: "/portmiami/cruise-lines-and-terminals", label: "PortMiami terminals" },
          { href: "/port-canaveral/hotels-with-cruise-shuttle", label: "Canaveral shuttles to ask about" },
          { href: "/jaxport/getting-to-the-port", label: "Finding the Jacksonville terminal" },
        ],
      },
    ],
  },
  {
    slug: "msc-cruises",
    name: "MSC Cruises",
    title: "MSC Cruises hotels in Florida",
    description:
      "MSC sailings from Florida use PortMiami and Port Canaveral. Stay near the terminal your documents name, not a generic port pin.",
    h1: "MSC Cruises hotels in Florida",
    kicker: "MSC Cruises",
    portSlugs: ["portmiami", "port-canaveral"],
    intro: [
      "MSC sails from PortMiami and from Port Canaveral. Miami passengers should stay downtown or in Brickell and ride to the terminal letter on the boarding pass. The port's directory has given MSC its own terminal space. Treat that as a reason to read the letter, not as a reason to ignore a last-minute change.",
      "Canaveral passengers should stay in Cape Canaveral, not Orlando, unless the flight arrives late. MSC ships use the same two-sided port as everyone else. Exit 54A and Exit 54B are not interchangeable. Park-and-cruise is a Cape Canaveral question to ask the hotel, not a rate you can assume from the cruise line.",
    ],
    sections: [
      {
        heading: "Hotels",
        paragraphs: ["Use the port hub that matches the embarkation city on your confirmation."],
        links: [
          { href: "/portmiami", label: "PortMiami hotels" },
          { href: "/port-canaveral", label: "Port Canaveral hotels" },
        ],
      },
    ],
  },
  {
    slug: "celebrity",
    name: "Celebrity Cruises",
    title: "Celebrity Cruises hotels in Florida",
    description:
      "Celebrity's main Florida homeport is Port Everglades. Here is how the north and south terminals should change your hotel.",
    h1: "Celebrity Cruises hotels at Port Everglades",
    kicker: "Celebrity Cruises",
    portSlugs: ["port-everglades", "port-tampa-bay"],
    intro: [
      "Celebrity's Florida home is Port Everglades. Newer ships have used the south terminal complex, on Eisenhower Boulevard and Eller Drive, rather than the 17th Street gate. That split should decide the hotel. A 17th Street room is still the closest well-known cluster, and it is a drive, not a walk, to the south berths. An airport hotel can be just as rational for a south-terminal sailing because FLL sits beside that side of the port.",
      "Celebrity also appears on Tampa schedules. Those passengers want Channelside and Water Street, not Fort Lauderdale. Confirm the embarkation city before you fall in love with a beach photo.",
    ],
    sections: [
      {
        heading: "Everglades hotels",
        paragraphs: ["Read the terminal number, then pick the cluster."],
        links: [
          { href: "/port-everglades/hotels-near-the-terminals", label: "Terminals and hotels" },
          { href: "/port-everglades/hotels-on-17th-street", label: "17th Street" },
          { href: "/port-tampa-bay", label: "If the sailing is Tampa" },
        ],
      },
    ],
  },
  {
    slug: "princess",
    name: "Princess Cruises",
    title: "Princess Cruises Fort Lauderdale Port Hotels and Parking",
    description:
      "Princess departure details for Fort Lauderdale: Terminal 2 address, Heron Garage parking, FLL taxi fares, and the 17th Street hotels closest to the ship.",
    h1: "Princess Cruises port details and hotels in Fort Lauderdale",
    kicker: "Princess Cruises",
    portSlugs: ["port-everglades", "portmiami", "port-canaveral"],
    updated: "2026-12-11",
    cta: [
      { href: "#fort-lauderdale", label: "Fort Lauderdale port details" },
      { href: "#fort-lauderdale-hotels", label: "Compare Fort Lauderdale hotels" },
      { href: "/port-everglades/cruise-and-snooze-hotels", label: "Cruise and snooze hotels" },
    ],
    intro: [
      "Princess sails from three Florida ports: Fort Lauderdale's Port Everglades, PortMiami, and Port Canaveral. Fort Lauderdale is the one most Princess passengers use, and Princess calls Terminal 2 its preferred terminal there. Below are the terminal address, the closest airport, where to park, what the airport ride costs, and the hotels that fit a Terminal 2 morning.",
      "Terminal 2 is at the north end of the port, reached through the SE 17th Street entrance, so the 17th Street hotels are the shortest ride. Princess says terminal assignments can change, so check the terminal on your boarding documents before you set the GPS. If your booking says Miami or Port Canaveral, use the port guides linked at the bottom of this page instead.",
    ],
    sections: [],
    portDetails: [
      {
        id: "fort-lauderdale",
        portSlug: "port-everglades",
        label: "Fort Lauderdale",
        role: "Main Florida homeport",
        terminalIntro:
          "Princess most often uses Terminal 2 at Port Everglades, beside the Broward County Convention Center at the north end of the port. Its ships can be moved to another terminal, so read the number on your boarding pass the night before.",
        terminals: [{ name: "Terminal 2", address: "1801 SE 20th Street, Fort Lauderdale, FL" }],
        addressNote:
          "Use this address for navigation. The port's main address, 1850 Eller Drive, is the south side of the port, not the Princess terminal.",
        airport: {
          code: "FLL",
          name: "Fort Lauderdale-Hollywood International Airport",
          address: "100 Terminal Drive, Fort Lauderdale, FL 33315",
        },
        parking: [
          "Park in the port's Heron Parking Garage, which serves Terminals 2 and 4. An air-conditioned bridge on the garage's fifth floor leads straight into Terminal 2.",
          "In December 2026 the port listed a $25 daily maximum for cruise parking and $35 per 24 hours for oversized vehicles. It does not take reservations or prepayment, and the garage clearance is 7 feet.",
        ],
        parkingLink: { href: "/guides/florida-cruise-port-parking-costs", label: "Compare parking at every Florida port" },
        luggage:
          "Neither Princess nor the port lists luggage storage at the terminal. If you check out of your hotel early, ask the front desk to hold your bags until you leave for the ship.",
        transfer: {
          route: "FLL airport to Terminal 2",
          distance: "About 2 miles, a short drive in normal traffic",
          fare: "About $15 to $20 for a taxi, before tip",
          options:
            "Taxis wait at the airport curb, and Uber and Lyft pick up at FLL. Princess also sells an airport-to-ship transfer, where a representative meets you at FLL, even if you did not book your flight through Princess.",
          note: "Fares are estimates from Princess and move with demand and traffic. Check the app or ask the driver before you go.",
        },
        otherTransport: [
          "Broward County Transit buses stop at the Northport section of the port on SE 17th Street, the same end of the port as Terminal 2. The bus works best if you are traveling light.",
          "Brightline trains connect Miami, Fort Lauderdale, and West Palm Beach. The Fort Lauderdale station is downtown, so you still need a short taxi or rideshare to the port.",
          "Princess Cruise Plus Hotel packages bundle a hotel night with transfers between the airport, the hotel, and the pier.",
        ],
        hotelIds: [
          "hilton-marina-fll",
          "embassy-17th",
          "hie-17th",
          "hyatt-place-17th",
          "esa-17th",
          "renaissance-17th",
          "pier-66",
          "riverside-fll",
        ],
        hotelTitle: "Fort Lauderdale hotels for a Princess sailing",
        hotelIntro:
          "The 17th Street hotels are a few minutes from the Terminal 2 entrance. Pick the marina hotels for a nicer last night, or Las Olas if dinner matters more than the morning.",
        map: {
          lat: 26.0965,
          lng: -80.1215,
          label: "Port Everglades Terminal 2, Fort Lauderdale",
          zoom: 14,
        },
        links: [
          { href: "/port-everglades/cruise-and-snooze-hotels", label: "Cruise and snooze hotels" },
          { href: "/port-everglades/hotels-on-17th-street", label: "17th Street hotels" },
          { href: "/port-everglades/park-and-cruise-hotels", label: "Park-and-cruise hotels" },
          { href: "/port-everglades/getting-to-the-port", label: "Getting to Port Everglades" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which Port Everglades terminal does Princess use?",
        a: "Princess calls Terminal 2, at 1801 SE 20th Street, its preferred terminal in Fort Lauderdale. Assignments can change, so the terminal on your boarding documents is the one to follow.",
      },
      {
        q: "Where do I park for a Princess cruise in Fort Lauderdale?",
        a: "The Heron Parking Garage serves Terminals 2 and 4 and connects to Terminal 2 by a fifth-floor bridge. The port listed a $25 daily maximum in December 2026 and does not take reservations.",
      },
      {
        q: "Are there park-and-cruise hotels for Princess sailings?",
        a: "The hotels on SE 17th Street, a few minutes from the Terminal 2 entrance, are the ones to ask about a room-and-parking package. Get the number of parking days, the vehicle height limit, and the ride to Terminal 2 in writing before you book.",
      },
      {
        q: "How far is FLL airport from the Princess terminal?",
        a: "About 2 miles. Princess puts a typical taxi fare at $15 to $20, depending on traffic.",
      },
      {
        q: "Does Princess sail from other Florida ports?",
        a: "Yes. Princess also lists PortMiami and Port Canaveral as Florida departure ports. Check the port on your booking, because the hotels for each port are hours apart.",
      },
    ],
  },
  {
    slug: "virgin-voyages",
    name: "Virgin Voyages",
    title: "Virgin Voyages hotels in Miami",
    description:
      "Virgin Voyages sails from PortMiami. Stay downtown or in Brickell and ride to the terminal letter on your documents.",
    h1: "Virgin Voyages hotels at PortMiami",
    kicker: "Virgin Voyages",
    portSlugs: ["portmiami"],
    intro: [
      "Virgin Voyages uses PortMiami. The line has a terminal on the port's west side in the county's layout, and you should still follow the letter on your boarding pass if it differs. There is no Sailor-only hotel on the island. Downtown Bayfront and Brickell are the nights that match a Miami embarkation.",
      "Miami Beach is a longer morning. The airport hotel inside MIA is the right call for a late flight. Skip a rental car if you do not need it for anything but the port. A transfer or rideshare to the terminal address is the whole ground plan.",
    ],
    sections: [
      {
        heading: "Hotels",
        paragraphs: ["Use the PortMiami cluster rather than a generic Miami beach list."],
        links: [
          { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels near the port" },
          { href: "/portmiami/brickell-hotels", label: "Brickell" },
          { href: "/portmiami/getting-to-the-port", label: "Tunnel, bridge, and terminal letter" },
        ],
      },
    ],
  },
  {
    slug: "holland-america",
    name: "Holland America Line",
    title: "Holland America Cruise Port Hotels in Florida",
    description:
      "Holland America departure details for Fort Lauderdale and Miami: terminal addresses, nearest airport, parking, taxi fares, and hotels that fit each terminal.",
    h1: "Holland America cruise port details and hotels in Florida",
    kicker: "Holland America Line",
    portSlugs: ["port-everglades", "portmiami"],
    updated: "2026-12-11",
    cta: [
      { href: "#fort-lauderdale", label: "Fort Lauderdale port details" },
      { href: "#fort-lauderdale-hotels", label: "Compare Fort Lauderdale hotels" },
      { href: "#miami", label: "Miami port details" },
    ],
    intro: [
      "Most Holland America sailings from Florida leave from Port Everglades in Fort Lauderdale. The line also runs a smaller set of Caribbean cruises from PortMiami. Below are the terminal addresses, the closest airport, where to park, what the airport ride costs, and the hotels that make sense for each port.",
      "In Fort Lauderdale, Holland America ships use the south terminals on Eller Drive, which are a separate entrance from the 17th Street side of the port and only a few minutes from FLL. Your boarding documents name the terminal, and signs inside the port show which ship is at which berth.",
    ],
    sections: [],
    portDetails: [
      {
        id: "fort-lauderdale",
        portSlug: "port-everglades",
        label: "Fort Lauderdale",
        role: "Main Florida homeport",
        terminalIntro:
          "Holland America lists three Port Everglades terminals for its ships, all in the south cluster off Eller Drive. Which one you get depends on the ship and the day, so check the number on your boarding pass before you set the GPS.",
        terminals: [
          { name: "Terminal 26", address: "2026 Eller Drive, Fort Lauderdale, FL 33316" },
          { name: "Terminal 19", address: "2019 Eller Drive, Fort Lauderdale, FL 33316" },
          { name: "Terminal 21", address: "2021 Eller Drive, Hollywood, FL 33316" },
        ],
        addressNote:
          "These are drop-off addresses for navigation. Nothing is delivered by mail to the terminals.",
        airport: {
          code: "FLL",
          name: "Fort Lauderdale-Hollywood International Airport",
          address: "100 Terminal Drive, Fort Lauderdale, FL 33315",
        },
        parking: [
          "Park inside the port at the Palm Parking Garage, which serves Terminals 19, 21, 25, 26, and 29. Follow the green palm-frond signs. Surface Lot A, near Terminals 19 and 26, is another option.",
          "In December 2026 the port listed a $25 daily maximum for cruise parking. It does not take reservations or prepayment, and the garage clearance is 7 feet.",
        ],
        parkingLink: { href: "/port-everglades/cruise-parking", label: "Port parking vs. a park-and-cruise hotel" },
        luggage: "The pier has no luggage storage. If you arrive early, ask your hotel to hold bags until you leave for the ship.",
        transfer: {
          route: "FLL airport to the Eller Drive terminals",
          distance: "About 3 miles, roughly 10 minutes with normal traffic",
          fare: "Around $20 for a taxi or rideshare, before tip",
          options:
            "Taxis wait at the airport curb, and Uber and Lyft pick up at FLL. On a busy Saturday the port roads back up, so leave extra time even though the distance is short.",
          note: "Fares are estimates and move with demand and traffic. Check the app or ask the driver before you go.",
        },
        otherTransport: [
          "Broward County Transit buses stop at the Northport side of the port on SE 17th Street, just north of the convention center. That stop is on the opposite end of the port from the Eller Drive terminals, so the bus works best if you are traveling light and have time to spare.",
          "Some hotels on 17th Street and near the airport run a port shuttle. Ask whether it goes to the south terminals, because a shuttle to the 17th Street side is not the same stop.",
        ],
        hotelIds: [
          "embassy-17th",
          "hie-17th",
          "esa-17th",
          "hyatt-place-17th",
          "hilton-marina-fll",
          "pier-66",
          "lago-mar",
          "riverside-fll",
        ],
        hotelTitle: "Fort Lauderdale hotels for a Holland America sailing",
        hotelIntro:
          "The 17th Street hotels are the shortest ride to Eller Drive. Pick the marina or a Harbor Beach resort if you want a nicer last night, or Las Olas if dinner matters more than the morning.",
        map: {
          lat: 26.0905,
          lng: -80.1225,
          label: "Port Everglades south cruise terminals, Eller Drive, Fort Lauderdale",
          zoom: 13,
        },
        links: [
          { href: "/port-everglades/hotels-near-the-terminals", label: "Hotels near the terminals" },
          { href: "/port-everglades/park-and-cruise-hotels", label: "Park-and-cruise hotels" },
          { href: "/port-everglades/getting-to-the-port", label: "Getting to Port Everglades" },
          { href: "/port-everglades/restaurants", label: "Dinner near the port" },
        ],
      },
      {
        id: "miami",
        portSlug: "portmiami",
        label: "Miami",
        role: "Select Caribbean sailings",
        terminalIntro:
          "Holland America's Miami departures use the terminals on the north side of Dodge Island. Your documents say which one, and a downtown hotel puts you a short ride over the bridge.",
        terminals: [
          { name: "Terminal D", address: "1435 N. Cruise Boulevard, Miami, FL 33132" },
          { name: "Terminal E", address: "1265 N. Cruise Boulevard, Miami, FL 33132" },
        ],
        addressNote: "Use these for navigation only. The terminals do not receive mail.",
        airport: {
          code: "MIA",
          name: "Miami International Airport",
          address: "2100 NW 42nd Avenue, Miami, FL 33142",
        },
        parking: [
          "Terminal D has Garage D and a surface lot. Terminal E uses an open surface lot that also has spaces for oversized vans and RVs.",
          "Miami-Dade listed $28 a day for overnight cruise parking in December 2026. The county takes cash and major credit cards but not debit cards.",
        ],
        parkingLink: { href: "/portmiami/cruise-parking", label: "PortMiami parking options" },
        luggage: "There is no luggage storage at the pier, so plan on hotel bag storage if you have time to fill.",
        transfer: {
          route: "MIA airport to Terminals D and E",
          distance: "About 10 miles, roughly 25 minutes without heavy traffic",
          fare: "Usually from about $24 for a taxi or rideshare, before tip",
          options:
            "Taxis, Uber, and Lyft are easy to find at MIA. Leave more time at weekday rush hour and on Saturday mornings, when several big ships board at once.",
          note: "Fares are estimates. Confirm before you ride.",
        },
        otherTransport: [],
        hotelIds: [
          "holiday-inn-pom",
          "intercontinental-miami",
          "hyatt-regency-miami",
          "yve-miami",
          "hilton-downtown-miami",
          "epic-miami",
        ],
        hotelTitle: "Miami hotels for a Holland America sailing",
        hotelIntro:
          "Downtown hotels near Biscayne Boulevard are the shortest ride onto the island. Brickell is a few minutes farther and better for dinner.",
        map: {
          lat: 25.7751,
          lng: -80.1687,
          label: "PortMiami cruise terminals, Miami, Florida",
          zoom: 13,
        },
        links: [
          { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels near PortMiami" },
          { href: "/portmiami/getting-to-the-port", label: "Getting to PortMiami" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which Florida port does Holland America sail from?",
        a: "Mostly Port Everglades in Fort Lauderdale. Holland America also runs some Caribbean cruises from PortMiami. Check your booking, because the hotels for the two ports are roughly 25 miles apart.",
      },
      {
        q: "Which Port Everglades terminal does Holland America use?",
        a: "Holland America lists Terminals 19, 21, and 26, all on Eller Drive in the south part of the port. The exact terminal is on your boarding documents and can change by ship.",
      },
      {
        q: "Where do I park for a Holland America cruise in Fort Lauderdale?",
        a: "The Palm Parking Garage inside the port serves the Eller Drive terminals. The port listed a $25 daily maximum in December 2026 and does not take reservations. Many 17th Street hotels also sell park-and-cruise packages.",
      },
      {
        q: "How far is FLL airport from the Holland America terminals?",
        a: "About 3 miles, or around 10 minutes by taxi or rideshare in normal traffic. Expect a fare of roughly $20 before tip.",
      },
      {
        q: "Can I store luggage at the cruise terminal?",
        a: "No. Neither Port Everglades nor PortMiami offers luggage storage at the pier. Ask your hotel to hold bags if you check out early.",
      },
    ],
  },
  {
    slug: "margaritaville-at-sea",
    name: "Margaritaville at Sea",
    title: "Margaritaville at Sea hotels",
    description:
      "Margaritaville at Sea uses Riviera Beach and Tampa Terminal 6. The hotels are not interchangeable. Check which port is on your documents.",
    h1: "Margaritaville at Sea hotels in Florida",
    kicker: "Margaritaville at Sea",
    portSlugs: ["port-of-palm-beach", "port-tampa-bay"],
    intro: [
      "Margaritaville at Sea sails from two Florida ports, and the hotels do not transfer. The Port of Palm Beach terminal is 1 East 11th Street in Riviera Beach. Singer Island, immediately east, is the beach that matches it. Palm Beach International is close. The Breakers is a different trip.",
      "In Tampa the line uses Terminal 6 at 1333 McKay Street, in the Channel District but not the same curb as Terminal 3. Water Street and Channelside hotels are the right neighborhood. The line assigns arrival windows at both ports. The window is the schedule. The ship's poster time is not.",
    ],
    sections: [
      {
        heading: "Pick the port on the ticket",
        paragraphs: ["Then use that port's pages for parking, dinner, and the morning ride."],
        links: [
          { href: "/port-of-palm-beach", label: "Port of Palm Beach" },
          { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island" },
          { href: "/port-tampa-bay/hotels-near-the-terminals", label: "Tampa terminals, including Terminal 6" },
        ],
      },
    ],
  },
];

export default lines;
