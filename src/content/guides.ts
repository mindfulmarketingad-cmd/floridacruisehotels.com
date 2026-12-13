import type { Guide } from "@/content/types";

const guides: Guide[] = [
  {
    slug: "night-before-cruise-checklist",
    nav: "Night-before checklist",
    title: "Night-before cruise checklist",
    description:
      "A practical checklist for the night before a Florida cruise: documents, terminal pin, parking, boarding window, and what not to schedule.",
    h1: "The night before a Florida cruise",
    kicker: "Checklist",
    intro: [
      "The night before embarkation is when a Florida cruise either becomes easy or becomes a scramble on a bridge. The ship will not wait because breakfast ran long or the GPS pin said the port instead of your terminal. Do the boring things while you are still at the hotel.",
      "This list is the same at Port Canaveral, PortMiami, Port Everglades, Tampa, Jacksonville, and Palm Beach. The addresses change. The habits do not.",
    ],
    sections: [
      {
        heading: "Documents and the boarding window",
        paragraphs: [
          "Finish online check-in before you go to dinner if the line allows it. Save the boarding pass offline. Put passports, or the birth certificates and photo IDs your line accepts for closed-loop sailings, in one folder that is not in a checked bag. Children need their own documents. A photo on someone else's phone is a weak backup and better than nothing.",
        ],
        bullets: [
          "Boarding window, not the ship's departure time",
          "Terminal number and street address",
          "Set an alarm that assumes traffic",
          "Medication in a carry-on, not in a bag you plan to check at the pier",
        ],
      },
      {
        heading: "The pin in the map",
        paragraphs: [
          "Port Canaveral has two exits. PortMiami has a tunnel and a bridge. Port Everglades has a 17th Street entrance and an Eller Drive entrance. Tampa has Channelside Drive and McKay Street. Jacksonville's only cruise address is 9810 August Drive, and a JAXPORT pin can land on a cargo gate. Palm Beach is 1 East 11th Street in Riviera Beach, not on the island of Palm Beach.",
        ],
        links: [
          { href: "/port-canaveral/getting-to-the-port", label: "Port Canaveral directions" },
          { href: "/portmiami/getting-to-the-port", label: "PortMiami directions" },
          { href: "/port-everglades/getting-to-the-port", label: "Port Everglades directions" },
        ],
      },
      {
        heading: "Parking and the ride",
        paragraphs: [
          "If the car is going to the port garage, know which garage matches the terminal. If the car is staying at the hotel, have the parking terms in the confirmation: days included, height limit, and how you get back. If you are using rideshare, book a vehicle that fits the people and the bags the night before. A standard car is often too small for five people and a week's luggage.",
        ],
        links: [
          { href: "/guides/cruise-parking-vs-hotel-parking", label: "Port parking versus hotel parking" },
          { href: "/guides/park-and-cruise-explained", label: "Park-and-cruise, explained" },
        ],
      },
      {
        heading: "What not to book",
        paragraphs: [
          "Do not put Kennedy Space Center, an Everglades airboat, Busch Gardens, or a Dry Tortugas ferry on embarkation morning. Do them the day before, with a return that has slack. Eat near the hotel. Lay out what you will wear to the ship. Charge the phones. Tell your bank you are traveling if you want. Then stop optimizing.",
        ],
      },
    ],
    faqs: [
      {
        q: "How early should I leave the hotel?",
        a: "Early enough to make the start of your boarding window after traffic, a wrong exit, and a port checkpoint. Saturday sailings at Canaveral, Miami, and Everglades are the slow mornings. A 15-minute map estimate is not a promise.",
      },
      {
        q: "Should I check a bag at the terminal?",
        a: "Follow your line's current rule. Keep medication, documents, and anything you need for the first afternoon in a bag that stays with you. Do not pack the passports in the suitcase you hand to a porter.",
      },
    ],
  },
  {
    slug: "park-and-cruise-explained",
    nav: "Park-and-cruise explained",
    title: "Park-and-cruise, explained",
    description:
      "What a Florida park-and-cruise hotel package is supposed to include, which ports it fits, and the questions to ask before you leave the car.",
    h1: "What park-and-cruise actually means",
    kicker: "A room, a car, and a ride to the ship",
    intro: [
      "Park-and-cruise is a hotel product for people who drive to a Florida port. You stay the night before, leave the car at the hotel for the length of the cruise, and get to the terminal by shuttle, taxi, or rideshare. You pick the car up when you get back. It is popular at Port Canaveral and along SE 17th Street at Port Everglades because the hotels and the gates are in the same neighborhood.",
      "It is a weaker idea in downtown Miami, where garages are built for overnight guests, and it barely exists in Key West, where there is no terminal garage and Old Town cannot absorb a week of cars. Jacksonville and Palm Beach have port lots that are often simpler than persuading a hotel. Tampa can go either way because the hotels are next to the ships and the port has its own garage.",
    ],
    sections: [
      {
        heading: "The terms that matter",
        paragraphs: [
          "A headline rate is not the package. Before you book, get these in the confirmation. If the hotel will not write them down, you are buying a room and hoping.",
        ],
        bullets: [
          "How many parking days are included, and whether return day counts",
          "Whether you can get into the car, or the lot is closed while you sail",
          "Height and length limits, including cargo boxes",
          "Which terminal the ride serves",
          "What happens if the ship is late or you cancel",
        ],
      },
      {
        heading: "Where it fits",
        paragraphs: [
          "Start with Cape Canaveral hotels on Astronaut Boulevard, West Central Boulevard, and Shorewood Drive, and with the 17th Street hotels at Port Everglades. At Tampa, ask the Water Street hotels and also price the garage across from Terminal 3. At the other ports, price the port lot first.",
        ],
        links: [
          { href: "/port-canaveral/park-and-cruise-hotels", label: "Port Canaveral" },
          { href: "/port-everglades/park-and-cruise-hotels", label: "Port Everglades" },
          { href: "/port-tampa-bay/park-and-cruise-hotels", label: "Port Tampa Bay" },
          { href: "/portmiami/park-and-cruise-hotels", label: "Why Miami is different" },
        ],
      },
      {
        heading: "When the port garage wins",
        paragraphs: [
          "If you do not really want the hotel, do not buy a hotel to store a car. Port lots at Canaveral, Everglades, Tampa, JAXPORT, and Palm Beach exist for this. Rates change. Read them the week you sail and multiply by every billed day. Then compare that number with the hotel package minus a normal one-night rate.",
        ],
        links: [
          { href: "/guides/cruise-parking-vs-hotel-parking", label: "A side-by-side of the two contracts" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is park-and-cruise free parking?",
        a: "No. It is parking bundled with a room, or sold beside a room. Someone is paying for the days. Ask for the total.",
      },
      {
        q: "Does every hotel near a port offer it?",
        a: "No. Location makes it plausible. The hotel still has to agree. A beach resort and an airport hotel often will not, or will price it poorly.",
      },
    ],
  },
  {
    slug: "cruise-parking-vs-hotel-parking",
    nav: "Parking compared",
    title: "Cruise parking vs hotel parking",
    description:
      "Compare Florida port garage parking with leaving the car at a hotel: cost, shuttles, return day, and which ports favor which choice.",
    h1: "Cruise port parking versus hotel parking",
    kicker: "Two contracts",
    intro: [
      "You can leave a car in a port garage and walk or tram to the ship, or you can leave it at a hotel and ride to the ship. Both work. They fail in different ways. The port garage fails if you park at the wrong terminal. The hotel fails if the rate only covered the night you slept there.",
      "Flying passengers can ignore this page. A rental car you drive from the airport to the hotel to the port is three rides. Book a transfer instead, unless you need the car for the days before the cruise.",
    ],
    sections: [
      {
        heading: "Port garage",
        paragraphs: [
          "Canaveral, Everglades, Tampa, JAXPORT, Miami, and Palm Beach all have cruise parking of some kind. Canaveral tells drivers which exit matches which terminal group and says reservations are not required. Tampa points to the garage across from Terminal 3 and gives Terminal 6 its own notes. JAXPORT's lot is beside the only cruise terminal, at 9810 August Drive. Palm Beach parks cars at 1 East 11th Street. Miami's garage depends on the terminal letter and the entrance, tunnel or bridge.",
        ],
        bullets: [
          "You are already at the ship on debarkation day",
          "You pay the port, not a hotel",
          "You must use the garage that matches the terminal",
          "Rates change, so read them for your dates",
        ],
      },
      {
        heading: "Hotel lot",
        paragraphs: [
          "The hotel version is worth it when you wanted the room and the hotel will keep the car for the cruise, not just overnight. It adds a shuttle or a rideshare each way. That ride is a feature at Canaveral and on 17th Street, where the distance is short, and a nuisance if the hotel is in the wrong city. Confirm return-day coverage and a late ship. Photograph the rules.",
        ],
        links: [
          { href: "/port-canaveral/cruise-parking", label: "Port Canaveral parking" },
          { href: "/port-everglades/cruise-parking", label: "Port Everglades parking" },
          { href: "/port-tampa-bay/cruise-parking", label: "Tampa parking" },
          { href: "/jaxport/cruise-parking", label: "JAXPORT parking" },
          { href: "/portmiami/cruise-parking", label: "PortMiami parking" },
          { href: "/guides/florida-cruise-port-parking-costs", label: "Every port's daily rate compared" },
        ],
      },
      {
        heading: "A third option",
        paragraphs: [
          "No car. Fly into MIA, FLL, TPA, JAX, PBI, or MCO and transfer. FLL and PBI are the shortest airport-to-ship hops. MCO to Port Canaveral is the long one, about 45 minutes before Saturday traffic. Key West is the exception: if you are on a ship for the day, walk off the pier and do not rent anything.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which is cheaper?",
        a: "Whichever total is lower for your dates after you include every billed day, the room you needed anyway, and the rides to the ship. Compare them the same week. Last year's rate is not a quote.",
      },
      {
        q: "Can I do both a hotel night and port parking?",
        a: "Yes. Sleep at the hotel, drive to the terminal garage in the morning, and cruise. That is often cleaner than a vague park-and-cruise package.",
      },
    ],
  },
  {
    slug: "florida-cruise-port-parking-costs",
    nav: "Port parking costs",
    title: "Florida Cruise Port Parking Costs Compared (December 2026)",
    description:
      "Daily cruise parking rates at six Florida ports, from JAXPORT's $17 to PortMiami's $35, with oversized rates, payment rules, and five-day totals.",
    h1: "Florida cruise port parking costs compared: $17 to $35 a day",
    kicker: "Parking data, December 2026",
    updated: "2026-12-11",
    intro: [
      "We read the official cruise parking page of every Florida homeport on December 11, 2026 and put the rates side by side. Port-run parking at the six ports ranges from $17 a day at JAXPORT to $35 a day in two PortMiami garages, so the same five-day cruise can cost $85 or about $175 to park, depending on where you sail.",
      "Key findings: JAXPORT is the cheapest posted rate at $17 a day with tax included. Port Canaveral and the Port of Palm Beach both charge $20 a day. Port Everglades caps the day at $25. PortMiami charges $28 in most garages and $35 in Garages AA and B. Port Tampa Bay does not print a daily rate on its parking page and sells passes online by sailing. Four of the six ports take no reservations, and three say they take no cash.",
    ],
    sections: [
      {
        heading: "Daily cruise parking at Florida ports",
        paragraphs: [
          "These are the rates for parking run by each port, not private lots or hotel packages. The table lists the cheapest port first.",
        ],
        table: {
          caption: "Official cruise parking rates, read December 11, 2026",
          headers: ["Port", "Daily rate", "Oversized vehicles", "Payment", "Reservations"],
          rows: [
            ["JAXPORT (Jacksonville)", "$17 a day, tax included", "$34 a day for RVs that take two spaces", "Credit card only, no cash", "Not taken; the port says the lot does not sell out"],
            ["Port Canaveral", "$20 a day plus tax; arrival and departure days both count", "Same $20 rate; RV and bus spaces available", "Major credit cards, no cash", "Not taken"],
            ["Port of Palm Beach", "$20 a day self-parking; $25 a day VIP, first come", "Daily rate for each space the vehicle uses", "Major credit cards, no cash", "Prepaid parking not available"],
            ["Port Everglades (Fort Lauderdale)", "$25 daily maximum; hourly rates under 12 hours", "$35 per 24 hours", "Not listed on the parking page", "Not taken, no prepayment"],
            ["PortMiami", "$28 a day in Garages C, D, G and Lot E; $35 in Garages AA and B", "$50 a night in Garage AA; $28 a space in Lot E", "Cash, major credit cards, U.S. traveler's checks; no debit cards", "Not stated; Garage A rates are on a separate Royal Caribbean parking site"],
            ["Port Tampa Bay", "Not printed on the port's parking page", "Offered; rate not printed", "Prepaid online", "Passes sold online by cruise line"],
          ],
        },
        links: [
          { href: "/jaxport/cruise-parking", label: "JAXPORT parking" },
          { href: "/port-canaveral/cruise-parking", label: "Port Canaveral parking" },
          { href: "/port-of-palm-beach/cruise-parking", label: "Port of Palm Beach parking" },
          { href: "/port-everglades/cruise-parking", label: "Port Everglades parking" },
          { href: "/portmiami/cruise-parking", label: "PortMiami parking" },
          { href: "/port-tampa-bay/cruise-parking", label: "Port Tampa Bay parking" },
        ],
      },
      {
        heading: "What a five-day cruise costs to park",
        paragraphs: [
          "Three ports publish totals or say how they count days. JAXPORT lists $85 for a five-day cruise, tax included. The Port of Palm Beach lists $100, or $125 for VIP parking. Port Canaveral counts both the day you arrive and the day you return, so five days comes to $100 plus tax.",
          "Port Everglades and PortMiami post a daily rate instead. If your car is billed for five days, that is $125 at Port Everglades, $140 in PortMiami's C, D, and G garages, and $175 in Garages AA and B. Count the days your car is actually parked before you compare.",
        ],
        bullets: [
          "JAXPORT: $85, tax included (published)",
          "Port Canaveral: $100 plus tax (5 days at $20)",
          "Port of Palm Beach: $100 self-parking, $125 VIP (published)",
          "Port Everglades: $125 if billed for 5 days at the $25 maximum",
          "PortMiami: $140 to $175 if billed for 5 days",
        ],
      },
      {
        heading: "When a hotel package beats the port garage",
        paragraphs: [
          "A hotel park-and-cruise or cruise and snooze package includes a night's sleep, so compare it with a one-night room plus the port rate for every day of your cruise. The gap is largest in Miami, where port parking is the most expensive, and smallest in Jacksonville. Port parking still wins on return day, because the car is waiting beside the terminal.",
        ],
        links: [
          { href: "/guides/cruise-parking-vs-hotel-parking", label: "Port parking versus hotel parking" },
          { href: "/guides/park-and-cruise-explained", label: "Park-and-cruise, explained" },
          { href: "/port-everglades/cruise-and-snooze-hotels", label: "Cruise and snooze at Port Everglades" },
          { href: "/guides/florida-cruise-port-airport-distances", label: "Airport distances at every Florida port" },
          { href: "/guides/florida-cruise-terminal-addresses", label: "Every Florida cruise terminal address" },
        ],
      },
      {
        heading: "Sources and method",
        paragraphs: [
          "Every rate comes from the port's own cruise parking page, read on December 11, 2026. We did not include private off-site lots, valet upgrades, or hotel packages. Key West is left out because ships call there for the day and it has no cruise parking garage. Ports change rates without much notice, so check the port's page for your dates before you drive.",
          "Writers and cruise groups are welcome to cite this table. Please link to this page so readers can see the current version.",
        ],
        links: [
          { href: "https://www.jaxport.com/cruise/parking/", label: "JAXPORT parking and directions" },
          { href: "https://www.portcanaveral.com/Cruise/directions-parking", label: "Port Canaveral directions and parking" },
          { href: "https://portofpalmbeach.com/217/Parking-Information", label: "Port of Palm Beach parking information" },
          { href: "https://porteverglades.net/cruise/parking", label: "Port Everglades cruise parking" },
          { href: "https://www.miamidade.gov/portmiami/parking-information.asp", label: "Parking at PortMiami" },
          { href: "https://www.porttb.com/parking", label: "Port Tampa Bay cruise parking" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which Florida cruise port has the cheapest parking?",
        a: "JAXPORT in Jacksonville, at $17 a day with tax included, according to its parking page on December 11, 2026.",
      },
      {
        q: "Which Florida cruise port has the most expensive parking?",
        a: "PortMiami. Most of its garages charge $28 a day, and Garages AA and B charge $35 a day.",
      },
      {
        q: "Can I reserve cruise parking in Florida?",
        a: "Only at Port Tampa Bay, which sells passes online by cruise line. Port Everglades, Port Canaveral, and JAXPORT say they take no reservations, and the Port of Palm Beach says prepaid parking is not available.",
      },
      {
        q: "Do Florida cruise ports take cash for parking?",
        a: "Not all of them. Port Canaveral, JAXPORT, and the Port of Palm Beach take credit cards only. PortMiami takes cash and credit cards but not debit cards.",
      },
    ],
  },
  {
    slug: "florida-cruise-port-airport-distances",
    nav: "Airport distances",
    title: "How Far Is Each Florida Cruise Port From the Airport? (2026)",
    description:
      "Distance, drive time, and taxi fare from the nearest airport to every Florida cruise homeport, from Fort Lauderdale's 3 miles to Port Canaveral's 45, with sources.",
    h1: "Florida cruise ports by airport distance: 3 miles to 45 miles",
    kicker: "Airport data, December 2026",
    updated: "2026-12-12",
    intro: [
      "We collected the airport-to-terminal distance, drive time, and taxi fare for every Florida cruise homeport from port, airport, and tourism office pages on December 12, 2026. The gap is wide: Port Everglades is about 3 miles from its airport, while Port Canaveral is about 45 miles from Orlando International, the airport most of its passengers use.",
      "Key findings: Port Everglades is the closest pairing, about 3 miles and 10 minutes from Fort Lauderdale-Hollywood. Tampa, Miami, and Jacksonville are all within about 12 miles of their airports. Port Canaveral is the outlier, nearly four times farther from Orlando International than JAXPORT is from Jacksonville's airport. Tampa International publishes a $40 flat taxi rate to the cruise terminal. PortMiami publishes a rail and free trolley route from Miami International.",
    ],
    sections: [
      {
        heading: "Airport to cruise terminal, port by port",
        paragraphs: [
          "Each row uses the nearest airport with regular airline service. The table lists the closest pairing first. Drive times are the source's estimate and run longer on busy sailing mornings.",
        ],
        table: {
          caption: "Nearest airport to each Florida cruise homeport, read December 12, 2026",
          headers: ["Port", "Airport", "Distance", "Drive time", "Taxi or ride"],
          rows: [
            ["Port Everglades (Fort Lauderdale)", "Fort Lauderdale-Hollywood (FLL)", "About 3 miles", "About 10 minutes", "Metered taxi about $12, per the airport"],
            ["Port Tampa Bay", "Tampa International (TPA)", "9.5 miles", "About 20 minutes", "$40 flat taxi rate to the cruise terminal, per the airport"],
            ["PortMiami", "Miami International (MIA)", "About 10 miles", "About 25 minutes", "From about $24, per Holland America; Metrorail, Metromover, and a free trolley also connect"],
            ["JAXPORT (Jacksonville)", "Jacksonville International (JAX)", "About 12 miles", "About 25 minutes", "Not published; taxi and shared-ride booths at baggage claim"],
            ["Port of Palm Beach", "Palm Beach International (PBI)", "Not published", "About 20 minutes", "Not published"],
            ["Port Canaveral", "Orlando Melbourne International (MLB)", "About 25 miles", "About 40 minutes", "Not published"],
            ["Port Canaveral", "Orlando International (MCO)", "About 45 miles", "About 45 minutes", "Not published; SR 528 is a toll road"],
          ],
        },
        links: [
          { href: "/port-everglades/getting-to-the-port", label: "Getting to Port Everglades" },
          { href: "/port-tampa-bay/getting-to-the-port", label: "Getting to Port Tampa Bay" },
          { href: "/portmiami/getting-to-the-port", label: "Getting to PortMiami" },
          { href: "/jaxport/getting-to-the-port", label: "Getting to JAXPORT" },
          { href: "/port-of-palm-beach/getting-to-the-port", label: "Getting to the Port of Palm Beach" },
          { href: "/port-canaveral/airports-near-port-canaveral", label: "Airports near Port Canaveral" },
        ],
      },
      {
        heading: "Port Canaveral is the long one",
        paragraphs: [
          "Every other Florida homeport is about 25 minutes or less from its airport by the sources in the table. Port Canaveral is not. Orlando International has the flights, but the port puts the drive at about 45 minutes on the Beachline toll road. Melbourne is closer, about 25 miles, but has far fewer routes. Sanford is about an hour away.",
          "That distance is why a night in Cape Canaveral matters more here than at any other Florida port. If you land the day before, the long drive happens without luggage pressure or a boarding time.",
        ],
        links: [
          { href: "/port-canaveral/cape-canaveral-hotels", label: "Cape Canaveral hotels by the port" },
          { href: "/port-canaveral/hotels-near-orlando-airport", label: "Orlando airport hotels" },
        ],
      },
      {
        heading: "When an airport hotel makes sense",
        paragraphs: [
          "At Port Everglades, Tampa, and Miami, the airport is close enough that most people sleep near the port or in town and ride over in the morning. An airport hotel is mainly useful for a late landing or an early flight home after the cruise. At Port Canaveral, an airport hotel near MCO leaves you the full 45-minute drive on embarkation morning, so it only fits a very late arrival.",
        ],
        links: [
          { href: "/portmiami/hotels-near-miami-airport", label: "Miami airport hotels" },
          { href: "/port-tampa-bay/hotels-near-tampa-airport", label: "Tampa airport hotels" },
          { href: "/guides/night-before-cruise-checklist", label: "Night-before checklist" },
        ],
      },
      {
        heading: "Sources and method",
        paragraphs: [
          "Figures come from these pages, read on December 12, 2026: Fort Lauderdale-Hollywood International Airport's cruise passenger page (time and taxi fare) and Holland America's Fort Lauderdale port page (distance); Tampa International Airport's ground transportation page (distance and flat fare) and Cruise Critic's Tampa port guide (time); Holland America's Miami port page (distance, time, and fare) and PortMiami's directions page (rail route); JAXPORT's cruise FAQ (distance) and Cruise Critic's Jacksonville port guide (time); Discover The Palm Beaches (time); Port Canaveral's directions page (times) and the Space Coast Office of Tourism (Orlando mileage).",
          "Key West is left out because ships call there for the day. Airports and ports update these figures without notice, so check the source for your trip. Writers and cruise groups are welcome to cite this table. Please link to this page so readers see the current version.",
        ],
        links: [
          { href: "https://www.broward.org/Airport/Passengers/CruisePassengers", label: "FLL: cruise passengers" },
          { href: "https://www.hollandamerica.com/en/us/plan-a-cruise/get-ready-for-your-cruise/cruise-ports-and-hotels/fort-lauderdale-florida", label: "Holland America: Fort Lauderdale" },
          { href: "https://www.tampaairport.com/ground-transportation", label: "TPA: ground transportation" },
          { href: "https://www.cruisecritic.com/articles/tampa-bay-cruise-port-parking-address-amenity-info", label: "Cruise Critic: Tampa cruise port" },
          { href: "https://www.hollandamerica.com/en/us/plan-a-cruise/get-ready-for-your-cruise/cruise-ports-and-hotels/miami-florida", label: "Holland America: Miami" },
          { href: "https://www.miamidade.gov/portmiami/directions-transportation.page", label: "PortMiami: directions and transportation" },
          { href: "https://www.jaxport.com/cruise/cruise-faq/", label: "JAXPORT: cruise FAQ" },
          { href: "https://www.cruisecritic.com/articles/jacksonville-cruise-port-terminal-parking-address-amenity-info", label: "Cruise Critic: Jacksonville cruise port" },
          { href: "https://www.thepalmbeaches.com/listing/port-of-palm-beach", label: "Discover The Palm Beaches: Port of Palm Beach" },
          { href: "https://www.portcanaveral.com/port-operations/port-facilities/directions-to-the-port", label: "Port Canaveral: directions to the port" },
          { href: "https://www.visitspacecoast.com/transportation", label: "Space Coast Office of Tourism: transportation" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which Florida cruise port is closest to an airport?",
        a: "Port Everglades in Fort Lauderdale. Holland America puts it about 3 miles from Fort Lauderdale-Hollywood International, and the airport calls it about a 10-minute ride.",
      },
      {
        q: "Which Florida cruise port is farthest from its airport?",
        a: "Port Canaveral. Orlando International, where most of its passengers fly in, is about 45 miles away. Orlando Melbourne International is closer, about 25 miles.",
      },
      {
        q: "How much is a taxi from Tampa airport to the cruise port?",
        a: "Tampa International Airport lists a $40 flat taxi rate to downtown Tampa and the cruise terminal, about 9.5 miles away.",
      },
      {
        q: "Can I take the train from Miami airport to the cruise port?",
        a: "Yes. PortMiami's directions describe the Metrorail Orange Line from the airport to Government Center, the Metromover to Freedom Tower, and the free Coral Way Trolley to the port.",
      },
    ],
  },
  {
    slug: "florida-cruise-terminal-addresses",
    nav: "Terminal addresses",
    title: "Every Florida Cruise Terminal Address, With Parking (2026)",
    description:
      "Street addresses for 26 cruise terminals at six Florida homeports, with the line each port or cruise line names and the garage or exit to use. Sourced from port and line pages.",
    h1: "Florida cruise terminal addresses: 26 terminals at six ports",
    kicker: "Terminal directory, December 2026",
    updated: "2026-12-13",
    intro: [
      "We collected the street address of every Florida cruise terminal we could confirm on a port or cruise line page on December 13, 2026: 26 terminals at PortMiami, Port Everglades, Port Canaveral, Port Tampa Bay, JAXPORT, and the Port of Palm Beach. Each row also gives the line the port or line names for that terminal, and the garage, lot, or highway exit that goes with it.",
      "Key findings: PortMiami has the most terminals, ten, all on Dodge Island and mostly on North Cruise Boulevard. Port Canaveral splits its seven terminals between two exits off SR 528, 54A and 54B, so the wrong exit puts you on the wrong side of the harbor. JAXPORT and the Port of Palm Beach each have a single terminal. Port Everglades terminal numbers match their street numbers on Eller Drive: Terminal 19 is 2019, Terminal 21 is 2021, and Terminal 26 is 2026.",
    ],
    sections: [
      {
        heading: "The directory",
        paragraphs: [
          "Lines are listed only where the port or the line itself names them. Terminal assignments change, so the terminal on your boarding documents always wins over this table.",
        ],
        table: {
          caption: "Florida cruise terminal addresses, read December 13, 2026",
          headers: ["Port", "Terminal", "Street address", "Line named", "Parking or exit"],
          rows: [
            ["PortMiami", "AA", "2200 N Cruise Blvd, Miami", "MSC Cruises", "Garage AA, same address"],
            ["PortMiami", "A", "2000 N Cruise Blvd, Miami", "Royal Caribbean", "Garage A, same address"],
            ["PortMiami", "B", "1761 N Cruise Blvd, Miami", "Norwegian", "Garage B, 1756 N Cruise Blvd"],
            ["PortMiami", "C", "1741 and 1751 N Cruise Blvd, Miami", "Several lines", "Garage C, 1648 N Cruise Blvd"],
            ["PortMiami", "D", "1435 N Cruise Blvd, Miami", "Carnival", "Garage D, 1400 N Cruise Blvd"],
            ["PortMiami", "E", "1265 N Cruise Blvd, Miami", "Carnival", "Lot E, per the port map"],
            ["PortMiami", "F", "1103 N Cruise Blvd, Miami", "Carnival", "See the port map"],
            ["PortMiami", "G", "909 N Cruise Blvd, Miami", "Royal Caribbean, expected 2027", "Garage G, 921 N America Way"],
            ["PortMiami", "J", "1120 Caribbean Way, Miami", "Boutique and luxury ships", "Garage J, 1122 Caribbean Way"],
            ["PortMiami", "V", "718 West Cruise Blvd, Miami", "Virgin Voyages", "See the port map"],
            ["Port Everglades", "2", "1801 SE 20th St, Fort Lauderdale, FL 33316", "Princess, Disney", "Heron Parking Garage"],
            ["Port Everglades", "4", "1800 SE 20th St, Fort Lauderdale, FL 33316", "Disney", "Heron Parking Garage"],
            ["Port Everglades", "19", "2019 Eller Dr, Fort Lauderdale, FL 33316", "Holland America", "Palm Parking Garage"],
            ["Port Everglades", "21", "2021 Eller Dr, FL 33316", "Holland America", "Palm Parking Garage"],
            ["Port Everglades", "26", "2026 Eller Dr, Fort Lauderdale, FL 33316", "Holland America, Disney", "Palm Parking Garage"],
            ["Port Canaveral", "1", "9050 Discovery Rd, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54B"],
            ["Port Canaveral", "2", "180 Christopher Columbus Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54B"],
            ["Port Canaveral", "3", "220 Christopher Columbus Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54B"],
            ["Port Canaveral", "5", "9245 Charles Rowland Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54A"],
            ["Port Canaveral", "6", "9241 Charles Rowland Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54A; garage"],
            ["Port Canaveral", "8", "9155 Charles Rowland Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54A; garage"],
            ["Port Canaveral", "10", "9005 Charles Rowland Dr, Cape Canaveral, FL 32920", "Not posted by terminal", "SR 528 Exit 54A; garage"],
            ["Port Tampa Bay", "2", "651 Channelside Dr, Tampa, FL 33602", "Not posted by terminal", "Port parking; see the port's parking page"],
            ["Port Tampa Bay", "3", "815 Channelside Dr, Tampa, FL 33602", "Not posted by terminal", "Garage across the street, per the port"],
            ["Port Tampa Bay", "6", "1333 McKay St, Tampa, FL 33602", "Not posted by terminal", "Port parking; see the port's parking page"],
            ["JAXPORT", "Cruise Terminal", "9810 August Dr, Jacksonville, FL 32226", "Carnival year-round; Norwegian seasonal", "Lot beside the terminal, $17 a day"],
            ["Port of Palm Beach", "Cruise Terminal", "1 E 11th St, Riviera Beach, FL 33404", "Margaritaville at Sea", "On-site cruise parking"],
          ],
        },
        links: [
          { href: "/guides/florida-cruise-port-parking-costs", label: "Parking rates at every Florida port" },
          { href: "/guides/florida-cruise-port-airport-distances", label: "Airport distances at every Florida port" },
        ],
      },
      {
        heading: "Why the street address matters",
        paragraphs: [
          "Every one of these ports also handles cargo, and a map pin that only says the port's name can send you to a freight gate. At PortMiami the letter decides which stretch of North Cruise Boulevard you need. At Port Everglades the north terminals are reached from SE 17th Street and the south terminals from Eller Drive, which are different entrances. At Port Canaveral the exit off SR 528 decides which side of the harbor you end up on.",
          "Type the full street address from your boarding documents, not just the port. If your documents name a terminal that is not in this table, use the documents.",
        ],
        links: [
          { href: "/portmiami/getting-to-the-port", label: "PortMiami directions" },
          { href: "/port-everglades/getting-to-the-port", label: "Port Everglades directions" },
          { href: "/port-canaveral/getting-to-the-port", label: "Port Canaveral directions" },
          { href: "/port-tampa-bay/getting-to-the-port", label: "Port Tampa Bay directions" },
          { href: "/jaxport/carnival-cruise-hotels", label: "Carnival at JAXPORT" },
        ],
      },
      {
        heading: "Sources and method",
        paragraphs: [
          "PortMiami addresses and garages come from Miami-Dade County's PortMiami street map, and its lines from the county's cruise terminals page. Port Everglades addresses come from Disney Cruise Line's and Holland America's Fort Lauderdale pages, which also name their terminals and garages. Port Canaveral addresses come from the port's terminal map and exits from its directions page. Tampa, Jacksonville, and Palm Beach addresses come from each port's own pages. All were read on December 12 and 13, 2026. You may cite or link this table; please link back to this page.",
        ],
        links: [
          { href: "https://www.miamidade.gov/portmiami/library/portmiami-cruise-guide-street-map.pdf", label: "PortMiami: cruise guide street map (PDF)" },
          { href: "https://www.miamidade.gov/portmiami/cruise-terminals.page", label: "PortMiami: cruise terminals" },
          { href: "https://disneycruise.disney.go.com/cruise-destinations/ports/fll-terminal-information/", label: "Disney Cruise Line: Port Everglades terminals" },
          { href: "https://www.hollandamerica.com/en/us/plan-a-cruise/get-ready-for-your-cruise/cruise-ports-and-hotels/fort-lauderdale-florida", label: "Holland America: Fort Lauderdale" },
          { href: "https://www.portcanaveral.com/port-operations/port-facilities/directions-to-the-port", label: "Port Canaveral: directions to the port" },
          { href: "https://www.porttb.com/facilities-terminals", label: "Port Tampa Bay: facilities and terminals" },
          { href: "https://www.jaxport.com/cruise/cruise-faq/", label: "JAXPORT: cruise FAQ" },
          { href: "https://portofpalmbeach.com/217/Parking-Information", label: "Port of Palm Beach: parking" },
        ],
      },
    ],
    faqs: [
      {
        q: "How many cruise terminals are in Florida?",
        a: "This directory lists 26 homeport cruise terminals at six ports: 10 at PortMiami, 5 numbered terminals with published addresses at Port Everglades, 7 at Port Canaveral, 3 at Port Tampa Bay, and one each at JAXPORT and the Port of Palm Beach. Port Everglades has other south-side terminals without published street addresses.",
      },
      {
        q: "What address do I put in the GPS for a Florida cruise?",
        a: "The street address of the terminal named on your boarding documents, not the port's general address. At PortMiami, for example, Terminal A is 2000 North Cruise Boulevard and Terminal B is 1761 North Cruise Boulevard.",
      },
      {
        q: "Which Port Canaveral exit do I take?",
        a: "Exit 54A off SR 528 for the north-side terminals on Charles Rowland Drive (5, 6, 8, and 10), and Exit 54B for the south-side terminals on Discovery Road and Christopher Columbus Drive (1, 2, and 3).",
      },
      {
        q: "What is the address of Port Everglades Terminal 26?",
        a: "2026 Eller Drive, Fort Lauderdale, FL 33316, per Disney Cruise Line and Holland America. Both name the Palm Parking Garage for it.",
      },
    ],
  },
];

export default guides;
