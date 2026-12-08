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
];

export default guides;
