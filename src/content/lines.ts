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
    title: "Princess Cruises hotels in Fort Lauderdale",
    description:
      "Princess sails from Port Everglades. Stay on 17th Street, at the airport, or on the beach depending on your terminal and your plans.",
    h1: "Princess hotels at Port Everglades",
    kicker: "Princess Cruises",
    portSlugs: ["port-everglades"],
    intro: [
      "Princess homeports at Port Everglades in Fort Lauderdale. The hotel choice is the same geography every Everglades passenger faces. North terminals use the SE 17th Street entrance. South terminals use Eller Drive. FLL is next to the port, so an airport hotel is a short morning if you are only connecting. A beach hotel is a vacation night you should book a car for.",
      "Do not book a Miami hotel for a Princess sailing out of Fort Lauderdale unless you enjoy an unnecessary I-95 morning. The ports are in different counties.",
    ],
    sections: [
      {
        heading: "Where to stay",
        paragraphs: ["The Everglades hub splits the decision by terminal, rate, and beach."],
        links: [
          { href: "/port-everglades", label: "Port Everglades guide" },
          { href: "/port-everglades/park-and-cruise-hotels", label: "Park-and-cruise on 17th Street" },
          { href: "/port-everglades/fort-lauderdale-beach-hotels", label: "Beach hotels" },
        ],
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
    title: "Holland America hotels in Florida",
    description:
      "Holland America sailings from Florida are centered on Port Everglades. Match the hotel to the 17th Street gate or the south terminals.",
    h1: "Holland America hotels at Port Everglades",
    kicker: "Holland America Line",
    portSlugs: ["port-everglades"],
    intro: [
      "Holland America uses Port Everglades. Passengers should stay in Fort Lauderdale, not Miami, and they should know which terminal group the ship is in. The 17th Street hotels are the closest named cluster to the north gate. The south terminals on Eller Drive are a separate entrance, and FLL is beside that side of the port.",
      "A quieter hotel and an unhurried dinner matter more than a scene. Riverside on Las Olas, the marina hotels on 17th Street, or a beach resort if you will use it, all work. Book the car to the terminal number the line gave you.",
    ],
    sections: [
      {
        heading: "Fort Lauderdale, not a generic Florida pin",
        paragraphs: ["The port hub has the terminal split, the parking choice, and the restaurants."],
        links: [
          { href: "/port-everglades/hotels-near-the-terminals", label: "Hotels and terminals" },
          { href: "/port-everglades/restaurants", label: "Dinner near the port" },
        ],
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
