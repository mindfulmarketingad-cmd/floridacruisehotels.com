import type { Section } from "@/content/types";
import type { PhotoKey } from "@/content/photos";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  image: PhotoKey;
  intro: string[];
  sections: Section[];
};

export const blogCategories = [
  {
    slug: "park-and-cruise",
    name: "Park and cruise",
    title: "Park-and-cruise articles",
    description:
      "How Florida park-and-cruise hotel packages work, which ports they fit, and what to confirm before you leave the car.",
  },
  {
    slug: "ports",
    name: "Ports",
    title: "Florida cruise port articles",
    description:
      "Hotel and terminal advice for Port Canaveral, PortMiami, Port Everglades, Tampa, Jacksonville, Palm Beach, and Key West.",
  },
  {
    slug: "airports",
    name: "Airports",
    title: "Airport to cruise port articles",
    description:
      "How to get from Florida airports to the cruise terminals, and when an airport hotel is the right night before you sail.",
  },
  {
    slug: "planning",
    name: "Planning",
    title: "Florida cruise planning articles",
    description:
      "Packing, shuttles, and the night before a Florida cruise, written for passengers who still need a hotel near the port.",
  },
] as const;

export const posts: BlogPost[] = [
  {
    slug: "park-and-cruise-port-canaveral",
    title: "Park-and-cruise hotels at Port Canaveral",
    description:
      "Cape Canaveral hotels to compare for park-and-cruise, and the parking days, height limits, and shuttle details to confirm before you book.",
    h1: "Park-and-cruise hotels at Port Canaveral",
    excerpt:
      "The useful park-and-cruise nights are on Astronaut Boulevard, West Central Boulevard, and Shorewood Drive, not in Orlando.",
    date: "2026-12-01",
    category: "park-and-cruise",
    tags: ["canaveral", "parking"],
    image: "parking",
    intro: [
      "Park-and-cruise at Port Canaveral means a hotel night plus a place to leave the car for the sailing, then a shuttle or a short ride to the terminal. It is the product most drivers are shopping for, and it is not automatic just because a hotel is in Brevard County.",
    ],
    sections: [
      {
        heading: "Stay in Cape Canaveral",
        paragraphs: [
          "Start with the hotels on Astronaut Boulevard, including Radisson Resort at the Port, the Residence Inn, Homewood Suites, and Country Inn & Suites. SpringHill Suites and TownePlace Suites are on West Central Boulevard. Holiday Inn Express and Ron Jon Cape Caribe Resort are on Shorewood Drive, closer to the south-side terminals.",
          "Cocoa Beach is a beach night. It is a weaker place to store a car unless the hotel writes down a multi-day parking deal and a ride to your terminal.",
        ],
        links: [
          { href: "/port-canaveral/park-and-cruise-hotels", label: "Port Canaveral park-and-cruise hotels" },
          { href: "/port-canaveral/cape-canaveral-hotels", label: "Cape Canaveral hotel list" },
        ],
      },
      {
        heading: "What the confirmation should say",
        paragraphs: [
          "Ask how many parking days are included, whether return day counts, the vehicle height limit, and which terminals the shuttle serves. Exit 54A is the north side, Terminals 5, 6, 8, and 10. Exit 54B is the south side, Terminals 1, 2, and 3. A shuttle that does not know your terminal number is not a plan.",
        ],
        links: [
          { href: "/guides/park-and-cruise-explained", label: "Park-and-cruise, explained" },
          { href: "/port-canaveral/cruise-parking", label: "Port garage versus the hotel lot" },
        ],
      },
    ],
  },
  {
    slug: "how-early-to-arrive-portmiami",
    title: "How early to arrive at PortMiami",
    description:
      "When to leave a downtown or Brickell hotel for PortMiami, and why the terminal letter matters more than the ship's departure time.",
    h1: "How early to arrive at PortMiami",
    excerpt:
      "Arrive inside your boarding window, at the terminal letter on your documents, not at a pin that only says PortMiami.",
    date: "2026-12-02",
    category: "ports",
    tags: ["miami"],
    image: "miamiSkyline",
    intro: [
      "PortMiami is on Dodge Island. Your hotel is not. The right arrival time is the boarding window on your cruise documents, and the right place is the terminal letter, which can be reached by the tunnel or the bridge depending on the ship.",
    ],
    sections: [
      {
        heading: "Leave earlier than the map",
        paragraphs: [
          "From Bayfront or Brickell, the drive is short until several ships board at once. Give yourself a cushion for the checkpoint. Do not aim to arrive at the ship's departure time. By then the terminal door can already be closed.",
          "Royal Caribbean's Crown of Miami is Terminal A at 2000 North Cruise Boulevard. Norwegian uses the Pearl of Miami at Terminal B. Carnival uses Terminals D, E, and F. MSC and Virgin sail here too. If a last-minute email changes the letter, follow the email.",
        ],
        links: [
          { href: "/portmiami/getting-to-the-port", label: "Getting to PortMiami" },
          { href: "/portmiami/hotels-near-port-of-miami", label: "Hotels near the port" },
        ],
      },
      {
        heading: "Walking is not the plan",
        paragraphs: [
          "Luggage does not belong on the port bridge. Use a rideshare, taxi, or a transfer you booked the night before, and tell the driver the terminal letter. A standard car is often too small for five people and a week's bags.",
        ],
      },
    ],
  },
  {
    slug: "fort-lauderdale-vs-miami",
    title: "Fort Lauderdale or Miami for a cruise",
    description:
      "How Port Everglades and PortMiami differ for the night before: airports, terminals, hotels, and which morning is shorter.",
    h1: "Fort Lauderdale or Miami for a cruise night",
    excerpt:
      "They are different ports in different counties. The hotel that fits one will not fit the other.",
    date: "2026-12-02",
    category: "ports",
    tags: ["miami", "everglades"],
    image: "cruisePier",
    intro: [
      "Port Everglades is in Fort Lauderdale. PortMiami is on Dodge Island. Passengers mix them up because both are in South Florida and both are busy. Your documents name one city. Book the hotel in that city.",
    ],
    sections: [
      {
        heading: "The practical difference",
        paragraphs: [
          "Fort Lauderdale-Hollywood airport sits beside Port Everglades. Many light-traffic trips are under 20 minutes, if you use the correct entrance. Miami International is often 15 to 25 minutes from PortMiami and longer in traffic. Neither airport helps the other port on a Saturday morning.",
          "Everglades has two terminal groups. The north gate is SE 17th Street. The south gate is Eller Drive. Miami uses lettered terminals on an island. You do not walk to either ship with luggage.",
        ],
        links: [
          { href: "/port-everglades", label: "Port Everglades hotels" },
          { href: "/portmiami", label: "PortMiami hotels" },
        ],
      },
      {
        heading: "Where to sleep",
        paragraphs: [
          "In Fort Lauderdale, 17th Street is the cruise-hotel street. The beach is a nicer night and a longer morning. In Miami, Bayfront and Brickell are the useful neighborhoods. South Beach is a different trip.",
        ],
      },
    ],
  },
  {
    slug: "orlando-airport-to-port-canaveral",
    title: "Orlando airport to Port Canaveral",
    description:
      "The SR 528 drive from MCO to Port Canaveral, when an airport hotel is worth it, and when to sleep in Cape Canaveral instead.",
    h1: "From Orlando airport to Port Canaveral",
    excerpt:
      "The port calls it about 45 minutes on State Road 528. Saturday cruise traffic is the longer version.",
    date: "2026-12-03",
    category: "airports",
    tags: ["canaveral", "airport"],
    image: "airplane",
    intro: [
      "Most Port Canaveral passengers who fly use Orlando International. The port's directions take the north airport exit onto State Road 528 east, the Beachline, then Exit 54A or Exit 54B.",
    ],
    sections: [
      {
        heading: "Which exit",
        paragraphs: [
          "Exit 54A serves the north terminals on Charles Rowland Drive: 5, 6, 8, and 10. Exit 54B serves the south terminals: Terminal 1 on Discovery Road and Terminals 2 and 3 on Christopher Columbus Drive. Put that street address in the GPS. A pin that only says Port Canaveral can use the wrong gate.",
        ],
        links: [
          { href: "/port-canaveral/getting-to-the-port", label: "Full driving notes" },
          { href: "/port-canaveral/hotels-near-orlando-airport", label: "When to sleep at MCO" },
          { href: "/port-canaveral/airports-near-port-canaveral", label: "MCO, Melbourne, and Sanford compared" },
        ],
      },
      {
        heading: "Hotel choice",
        paragraphs: [
          "Sleep at the airport if the flight lands late. If you have the evening, keep driving to Cape Canaveral so embarkation morning is short. There is no passenger train from Orlando to the cruise terminals. A private transfer is the alternative to a rental you would only drive twice.",
        ],
      },
    ],
  },
  {
    slug: "what-to-pack-florida-cruise",
    title: "What to pack for a Florida cruise",
    description:
      "What to pack for a Florida cruise night and embarkation morning: documents, medication, shoes, and what stays out of the checked bag.",
    h1: "What to pack for a Florida cruise",
    excerpt:
      "The night-before bag is documents, medicine, and a plan for the heat between the hotel door and the terminal.",
    date: "2026-12-03",
    category: "planning",
    tags: ["planning"],
    image: "documents",
    intro: [
      "Florida embarkation days are hot, bright, and earlier than they feel the night before. Pack the ship as the cruise line tells you. Pack the hotel night so the morning is not a search.",
    ],
    sections: [
      {
        heading: "In the bag that stays with you",
        paragraphs: [
          "Passports, or the birth certificates and photo IDs your line accepts, live in one folder that does not go into a suitcase you hand to a porter. Medication for the first day stays there too. So does a phone charger and a copy of the boarding pass saved offline.",
          "Children need their own documents. A photo of a birth certificate is a weak backup and better than nothing if the original is in the wrong bag.",
        ],
        links: [{ href: "/guides/night-before-cruise-checklist", label: "Night-before checklist" }],
      },
      {
        heading: "Clothes for the gap",
        paragraphs: [
          "The walk or ride from a Florida hotel to a terminal can be muggy even when the ship is cold inside. Closed shoes you can stand in beat new sandals. A light layer is enough. Do not plan a beach morning on sailing day unless your boarding window is late and you have already left the hotel.",
        ],
      },
    ],
  },
  {
    slug: "cruising-from-tampa",
    title: "Where to stay before a Tampa cruise",
    description:
      "Channelside and Water Street hotels for Port Tampa Bay, plus Terminal 3 versus Terminal 6 and the short ride from the airport.",
    h1: "Cruising from Tampa: where to sleep",
    excerpt:
      "The terminals are in the Channel District. The closest hotels are on Channelside Drive, Water Street, and Harbour Island.",
    date: "2026-12-04",
    category: "ports",
    tags: ["tampa"],
    image: "cruiseShips",
    intro: [
      "Port Tampa Bay uses three cruise terminals in one neighborhood. Terminal 2 is 651 Channelside Drive. Terminal 3 is 815 Channelside Drive, and the port points drivers to the garage across the street. Terminal 6, used by Margaritaville at Sea, is 1333 McKay Street.",
    ],
    sections: [
      {
        heading: "The hotel neighborhood",
        paragraphs: [
          "The Tampa EDITION is on Channelside Drive. Tampa Marriott Water Street and the JW Marriott are on Water Street. The Westin is on Harbour Island. You are close enough that a long shuttle matters less than knowing the right pin. With luggage, take the short ride anyway.",
          "Tampa International is often 15 to 25 minutes away. An airport hotel is for a late flight, not because the port is far.",
        ],
        links: [
          { href: "/port-tampa-bay/channelside-and-water-street-hotels", label: "Channelside and Water Street" },
          { href: "/port-tampa-bay/cruise-lines-and-terminals", label: "Terminal addresses" },
        ],
      },
    ],
  },
  {
    slug: "key-west-cruise-day",
    title: "A Key West cruise day on foot",
    description:
      "How to use a Key West port call from Mallory Square: what is walkable, what takes all day, and why most day visitors should skip a car.",
    h1: "A Key West cruise day, without a car",
    excerpt:
      "The pier is at Mallory Square. The island has limited the largest ships, so confirm your call before you plan around it.",
    date: "2026-12-04",
    category: "ports",
    tags: ["key-west"],
    image: "kayak",
    intro: [
      "If your ship only stops in Key West for the day, you already wake up at the pier. Mallory Square, the top of Duval Street, and the sunset crowd are the walk. A rental car for six hours ashore is how people miss all-aboard.",
    ],
    sections: [
      {
        heading: "What fits",
        paragraphs: [
          "A walk down Duval, the Hemingway Home if you bought tickets, and Fort Zachary Taylor if you want a beach and a fort. A snorkel or sail can fit if the boat is back with a margin. Dry Tortugas is a full-day ferry. Do not book it on a port day.",
          "If you are staying the night, Ocean Key and Pier House are the hotels at the pier. Drivers should look at Stock Island, where a car is easier to park, and taxi back for sunset.",
        ],
        links: [
          { href: "/key-west/hotels-near-the-cruise-pier", label: "Hotels near the pier" },
          { href: "/key-west/things-to-do", label: "Things to do around the call" },
        ],
      },
    ],
  },
  {
    slug: "cruise-hotel-shuttles",
    title: "Hotel cruise shuttles, explained",
    description:
      "What a cruise-hotel shuttle actually covers, the questions to ask about terminals and return rides, and when a rideshare is simpler.",
    h1: "Hotels with cruise shuttles, explained",
    excerpt:
      "A shuttle is useful only if it goes to your terminal at a time that fits your boarding window.",
    date: "2026-12-05",
    category: "planning",
    tags: ["shuttle", "parking"],
    image: "luggage",
    intro: [
      "Cruise passengers treat 'shuttle' as a yes or no. It is a schedule. Some hotels include a ride in a package, some sell seats, and some only transport guests who bought multi-day parking. The word free is the part you should not assume.",
    ],
    sections: [
      {
        heading: "Questions that matter",
        paragraphs: [
          "Which terminal numbers are on the route? What time is the last morning departure? Is the seat per person, including children? Is there a pickup when the ship returns, and where do you meet it? What happens if the ship is late?",
          "At Port Canaveral the north and south gates are different roads. At Port Everglades, 17th Street and Eller Drive are different entrances. At PortMiami, most hotel mornings are a rideshare, not a loop bus. At JAXPORT, ask, because the terminal is not next to the hotels.",
        ],
        links: [
          { href: "/port-canaveral/hotels-with-cruise-shuttle", label: "Canaveral shuttle questions" },
          { href: "/port-everglades/hotels-with-cruise-shuttle", label: "Everglades shuttle questions" },
          { href: "/portmiami/hotels-with-cruise-shuttle", label: "Miami, where a van is uncommon" },
        ],
      },
    ],
  },
  {
    slug: "port-everglades-terminals",
    title: "Which Port Everglades terminal",
    description:
      "North terminals off 17th Street versus the south terminals on Eller Drive, and which Fort Lauderdale hotels fit each gate.",
    h1: "Which Port Everglades terminal is yours",
    excerpt:
      "A hotel on 17th Street can be a few minutes from Terminal 4 and a separate drive from Terminal 25.",
    date: "2026-12-05",
    category: "ports",
    tags: ["everglades"],
    image: "cruisePier",
    intro: [
      "Port Everglades behaves like two ports. The north terminals, including 2 and 4, use the SE 17th Street entrance by the convention center. The south terminals, including 18, 19, 21, 25, 26, and 29, use Eisenhower Boulevard and Eller Drive.",
    ],
    sections: [
      {
        heading: "Match the hotel to the gate",
        paragraphs: [
          "Hilton Fort Lauderdale Marina, Embassy Suites, Holiday Inn Express, Extended Stay America, Hyatt Place, and Pier Sixty-Six sit on or just off 17th Street. That is the right cluster for a north-terminal ship. It still works for a south-terminal ship if you allow the drive. Airport hotels can be just as logical for Eller Drive because FLL is beside that side of the port.",
          "Terminal 4 has been used for Disney sailings. Celebrity's newer ships have used the south complex. Neither pairing is a promise. The number on your documents wins.",
        ],
        links: [
          { href: "/port-everglades/hotels-on-17th-street", label: "17th Street hotels" },
          { href: "/port-everglades/hotels-near-the-terminals", label: "Hotels and both terminal groups" },
        ],
      },
    ],
  },
  {
    slug: "where-to-stay-before-jaxport",
    title: "Where to stay before JAXPORT",
    description:
      "Why the Jacksonville cruise terminal has no hotel at the gate, and how to choose downtown, the beach, or the airport for the night.",
    h1: "Where to stay before a JAXPORT cruise",
    excerpt:
      "The terminal is 9810 August Drive. The hotels are downtown, at the beaches, or by the airport.",
    date: "2026-12-06",
    category: "ports",
    tags: ["jacksonville"],
    image: "openBeach",
    intro: [
      "JAXPORT's cruise terminal is one building off Heckscher Drive near I-295. Carnival sails year-round. The lot is on the property. There is not a hotel strip at the door, and a map pin that only says JAXPORT can land on a cargo gate.",
    ],
    sections: [
      {
        heading: "Three reasonable nights",
        paragraphs: [
          "Downtown, at the Hyatt Regency or the Marriott on Water Street, if you want the river and a dinner you can walk to. Jacksonville Beach or Atlantic Beach if the ocean is the point and you will drive in the morning. The airport hotels if the flight is late. All three are typically a 20 to 35 minute ride, and the traffic is the variable.",
          "Use 9810 August Drive as the address. Park at the terminal unless a hotel has agreed, in writing, to keep the car for every night you are at sea.",
        ],
        links: [
          { href: "/jaxport/downtown-jacksonville-hotels", label: "Downtown Jacksonville hotels" },
          { href: "/jaxport/getting-to-the-port", label: "Getting to August Drive" },
        ],
      },
    ],
  },
  {
    slug: "palm-beach-cruise-hotels",
    title: "Hotels for a Palm Beach cruise",
    description:
      "Singer Island versus downtown West Palm for a Port of Palm Beach sailing, and how close Palm Beach International really is.",
    h1: "Hotels for a Port of Palm Beach cruise",
    excerpt:
      "The terminal is in Riviera Beach, not on the island of Palm Beach. Singer Island is the matching beach.",
    date: "2026-12-06",
    category: "ports",
    tags: ["palm-beach"],
    image: "palmShore",
    intro: [
      "Margaritaville at Sea uses 1 East 11th Street in Riviera Beach, and it also uses Terminal 6 in Tampa. Those are different hotels. If the ticket says Palm Beach, you are in Riviera Beach, and the arrival window in the pre-cruise email is the clock that matters.",
    ],
    sections: [
      {
        heading: "Singer Island, then downtown",
        paragraphs: [
          "Palm Beach Marriott Singer Island is the resort immediately east of the port. The Breakers and Eau Palm Beach are famous and farther south. Stay there for the resort. Stay on Singer Island for the short morning. Hilton West Palm Beach is the downtown option, also the neighborhood if you arrived on Brightline. The train does not stop at the cruise terminal.",
          "Palm Beach International is often about 15 minutes south. The port has its own parking. Confirm the daily rate, including return day.",
        ],
        links: [
          { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island hotels" },
          { href: "/cruise-lines/margaritaville-at-sea", label: "Margaritaville's two Florida ports" },
        ],
      },
    ],
  },
  {
    slug: "night-before-florida-cruise",
    title: "The night before a Florida cruise",
    description:
      "A short plan for the evening before embarkation in Florida, with the checklist, the parking choice, and the port hub you should open next.",
    h1: "The night before a Florida cruise",
    excerpt:
      "Finish the documents, set the terminal pin, and eat near the hotel. Leave the outing for the day you arrived.",
    date: "2026-12-07",
    category: "planning",
    tags: ["planning"],
    image: "hotelRoom",
    intro: [
      "The night before is not the day to see everything. It is the night the morning gets easy: documents in one folder, the terminal address in the map, and a breakfast that does not require a second drive.",
    ],
    sections: [
      {
        heading: "Three decisions",
        paragraphs: [
          "Where the car sleeps, if you brought one. How you will get from the hotel door to the right gate. What time you have to leave to hit the start of the boarding window, not the departure time. Kennedy Space Center, an Everglades airboat, Busch Gardens, and a Dry Tortugas ferry belong on the previous day.",
        ],
        links: [
          { href: "/guides/night-before-cruise-checklist", label: "The full checklist" },
          { href: "/guides/cruise-parking-vs-hotel-parking", label: "Port parking versus hotel parking" },
          { href: "/ports", label: "Choose your port" },
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function postsByCategory(slug: string) {
  return posts.filter((post) => post.category === slug);
}

export function allTags() {
  return [...new Set(posts.flatMap((post) => post.tags))].sort();
}

export function postsByTag(tag: string) {
  return posts.filter((post) => post.tags.includes(tag));
}

export function relatedPosts(slug: string) {
  const post = getPost(slug);
  if (!post) return [];
  const same = posts.filter((item) => item.slug !== slug && item.category === post.category);
  const rest = posts.filter((item) => item.slug !== slug && item.category !== post.category);
  return [...same, ...rest].slice(0, 3);
}
