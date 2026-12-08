import type { Port } from "@/content/types";

const port: Port = {
  slug: "port-of-palm-beach",
  name: "Port of Palm Beach",
  shortName: "Palm Beach",
  city: "Riviera Beach",
  lat: 26.767,
  lng: -80.0512,
  mapLabel: "Port of Palm Beach cruise terminal, Riviera Beach, Florida",
  summary:
    "A small cruise port in Riviera Beach used by Margaritaville at Sea. Singer Island and downtown West Palm are the hotel choices. The airport is close.",
  airportCode: "PBI",
  airportName: "Palm Beach International Airport",
  driveSummary:
    "Palm Beach International is often about 15 minutes south. Singer Island is the beach just east of the port.",
  cruiseLines: ["Margaritaville at Sea"],
  terminals: [
    {
      name: "Port of Palm Beach cruise terminal",
      address: "1 East 11th Street, Riviera Beach, FL 33404",
      notes:
        "The port's cruise address. Margaritaville at Sea sails from this terminal and assigns arrival windows. The port offers on-site cruise parking. Confirm the current daily rate.",
    },
  ],
  hotels: [
    {
      id: "marriott-singer",
      name: "Palm Beach Marriott Singer Island Beach Resort & Spa",
      address: "3800 North Ocean Drive, Riviera Beach",
      area: "Singer Island",
      lat: 26.7923534,
      lng: -80.0332237,
      tags: ["beach", "luxury", "family", "terminal", "park"],
      note: "The beach resort on Singer Island, the barrier island immediately east of the port. This is the hotel most passengers pair with a Riviera Beach sailing. Ask whether the garage will keep a car for the whole cruise or only overnight. The port lot is the simpler parking answer.",
    },
    {
      id: "hilton-wpb",
      name: "Hilton West Palm Beach",
      address: "Okeechobee Boulevard, downtown West Palm Beach",
      area: "Downtown West Palm Beach",
      lat: 26.7051086,
      lng: -80.0573846,
      tags: ["downtown", "family"],
      note: "Downtown convention hotel near the waterfront and Brightline, south of the port. A city night rather than a beach night. You will drive or rideshare north to 11th Street in Riviera Beach in the morning.",
    },
    {
      id: "breakers",
      name: "The Breakers Palm Beach",
      address: "1 South County Road, Palm Beach",
      area: "Palm Beach",
      lat: 26.7149254,
      lng: -80.0335331,
      tags: ["luxury", "beach"],
      note: "The historic resort on Palm Beach island, well south of the cruise terminal. Book it if the resort is the trip. It is the wrong hotel if the only goal is a short ride to Riviera Beach in the morning.",
    },
    {
      id: "eau-palm",
      name: "Eau Palm Beach Resort & Spa",
      address: "Manalapan",
      area: "Manalapan",
      tags: ["luxury", "beach"],
      note: "A luxury beach resort south of Palm Beach proper, in Manalapan. A beautiful extra night and a deliberate drive back to the port. Not a park-and-cruise base.",
    },
  ],
  restaurants: [
    {
      name: "Rafiki Tiki",
      area: "Riviera Beach, near the port",
      note: "A short walk from the cruise terminal area, which is rare at this port. Useful if you are early and not yet ready to enter the terminal.",
    },
    {
      name: "E.R. Bradley's Saloon",
      area: "West Palm Beach waterfront",
      note: "A casual waterfront spot downtown. Fits a night at the Hilton better than a night on Singer Island.",
    },
    {
      name: "Howley's",
      area: "West Palm Beach",
      note: "A diner for breakfast or a late plate. Good when you want something unfussy before heading north to the port.",
    },
    {
      name: "Grato",
      area: "West Palm Beach",
      note: "A sit-down downtown dinner if you are staying in the city and sailing the next day.",
    },
    {
      name: "Buccan",
      area: "Palm Beach",
      note: "Palm Beach dining. Only worth the island detour if you are already staying at The Breakers or spending a full extra day.",
    },
  ],
  activities: [
    {
      name: "Peanut Island",
      area: "Just off Riviera Beach",
      note: "The local outing. A short boat ride from the Riviera Beach marina area for a beach hour. Do it the day before, with a return that does not crowd your boarding window.",
    },
    {
      name: "Singer Island beach",
      area: "East of the port",
      note: "The beach outside the Marriott. The simplest way to use an extra afternoon.",
    },
    {
      name: "Downtown West Palm Beach",
      area: "Clematis and the waterfront",
      note: "A walk, a meal, and the Brightline station if the train is how you arrived. South of the port.",
    },
    {
      name: "Worth Avenue",
      area: "Palm Beach",
      note: "Window shopping on Palm Beach island. A detour, not a cruise-morning plan.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "Port of Palm Beach cruise hotels",
      description:
        "Hotels for a Port of Palm Beach cruise: Singer Island, downtown West Palm, and a terminal at 1 East 11th Street in Riviera Beach.",
      h1: "Port of Palm Beach hotels for the night before your cruise",
      kicker: "Riviera Beach cruise terminal",
      intro: [
        "The Port of Palm Beach cruise terminal is at 1 East 11th Street in Riviera Beach, not on the island of Palm Beach and not in downtown West Palm Beach. Margaritaville at Sea is the line that uses it. The port is small, the boarding windows are assigned by the line, and on-site parking exists. Confirm the daily rate when you sail. It is a different product from a mega-ship morning at Miami.",
        "The hotel that matches the port is on Singer Island, the barrier island just east across the inlet. Palm Beach Marriott Singer Island is the resort there. Downtown West Palm Beach, including the Hilton, is a city night to the south. The Breakers and Eau Palm Beach are luxury resorts farther south, for people who are visiting Palm Beach and happen to have a ship. Palm Beach International is close, often on the order of 15 minutes.",
      ],
      sections: [
        {
          heading: "What to book",
          paragraphs: [
            "Sleep on Singer Island if the cruise is the reason you are here. Sleep downtown if you came in on Brightline or want Clematis Street. Sleep at the airport only for a brutal flight time. Drive or ride to 11th Street in the morning. Peanut Island is the outing that belongs the day before.",
          ],
          links: [
            { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island" },
            { href: "/port-of-palm-beach/hotels-near-the-terminal", label: "How close is close" },
            { href: "/cruise-lines/margaritaville-at-sea", label: "Margaritaville at Sea" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "The closest resort",
      hotelIntro: "Singer Island is the neighborhood that belongs with this terminal.",
      showMap: true,
      faqs: [
        {
          q: "Which cruise line uses the Port of Palm Beach?",
          a: "Margaritaville at Sea sails from the terminal at 1 East 11th Street, Riviera Beach. It also uses Terminal 6 in Tampa. Confirm which port is on your documents.",
        },
        {
          q: "Is Palm Beach International close?",
          a: "Yes. PBI is one of the closer airports to a Florida cruise terminal, often about 15 minutes south of Riviera Beach in ordinary traffic.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "Palm Beach park-and-cruise hotels",
      description:
        "Park-and-cruise at the Port of Palm Beach: the port lot versus asking Singer Island's Marriott to keep the car.",
      h1: "Park-and-cruise at the Port of Palm Beach",
      kicker: "A small port with its own lot",
      intro: [
        "This port is small enough that parking on site is the obvious plan if you drove. The port offers cruise parking at the terminal. Confirm the current daily rate, including how return day is billed, and whether a higher-priced closer option is available that week. Margaritaville publishes arrival rules that change. Read the sailing's instructions.",
        "A hotel package is worth it only if you wanted the Singer Island resort anyway and they will store the car for every night you are at sea. Downtown West Palm and Palm Beach island resorts are awkward places to abandon a car for a short cruise. Ask, get the days in writing, or pay the port.",
      ],
      sections: [
        {
          heading: "Who drives here",
          paragraphs: [
            "South Florida residents who do not want to fly to Miami for a short sailing. If you flew into PBI, you probably should not have a car at all.",
          ],
          links: [
            { href: "/port-of-palm-beach/cruise-parking", label: "Port parking" },
            { href: "/guides/park-and-cruise-explained", label: "Package checklist" },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "The hotel to ask",
      hotelIntro: "Singer Island is the only hotel on this list where the question is even convenient.",
      showMap: true,
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "Port of Palm Beach hotel shuttles",
      description:
        "Shuttle expectations at the Port of Palm Beach, and why Singer Island and downtown are short rides rather than shuttle loops.",
      h1: "Getting from a hotel to the Port of Palm Beach",
      kicker: "Short rides, specific address",
      intro: [
        "Do not expect a Canaveral-style shuttle culture. The terminal is in Riviera Beach, Singer Island is one bridge east, and downtown West Palm is a short drive south. A rideshare or a taxi covers it. If the Marriott or another hotel offers a scheduled van, ask the time against your assigned arrival window. The line's window matters more than the hotel's convenience.",
        "Use 1 East 11th Street, Riviera Beach, as the destination. Palm Beach the island, West Palm Beach the city, and the port are three different places, and drivers mix them up.",
      ],
      sections: [
        {
          heading: "From the airport",
          paragraphs: [
            "PBI to the terminal is a simple rideshare if you are not staying overnight. If you are staying, go to the hotel first unless your flight lands inside the boarding window.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Closest hotel",
      hotelIntro: "A ride, not a published shuttle promise.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-terminal",
      nav: "Near the terminal",
      title: "Hotels near the Port of Palm Beach",
      description:
        "The hotels that are actually near the Port of Palm Beach cruise terminal in Riviera Beach, starting with Singer Island.",
      h1: "Hotels near the Port of Palm Beach terminal",
      kicker: "Riviera Beach and Singer Island",
      intro: [
        "Near means Singer Island. Palm Beach Marriott Singer Island Beach Resort & Spa, at 3800 North Ocean Drive, is the resort on the barrier island beside the inlet. You are not inside the port. You are close enough that the morning is easy if you leave on time for the arrival window.",
        "Hilton West Palm Beach is downtown, a useful city hotel and a longer hop. The Breakers is a Palm Beach institution and a poor definition of near. If a booking site labels a Boca Raton or Palm Beach Gardens hotel as the cruise port, check the drive to 11th Street before you believe it.",
      ],
      sections: [
        {
          heading: "Walking",
          paragraphs: [
            "Rafiki Tiki is the rare place the terminal neighborhood itself suggests for a bite within a short walk. That does not make the port a hotel district. Sleep on Singer Island or downtown.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Closest stay",
      hotelIntro: "Singer Island first.",
      showMap: true,
    },
    {
      slug: "singer-island-hotels",
      nav: "Singer Island",
      title: "Singer Island hotels for cruise passengers",
      description:
        "Why Singer Island is the right hotel island for a Port of Palm Beach cruise, and what to ask at the Marriott.",
      h1: "Singer Island hotels before your cruise",
      kicker: "The beach next to the port",
      intro: [
        "Singer Island is Riviera Beach's beach, east of the Port of Palm Beach. It is the logical place to sleep. The Palm Beach Marriott Singer Island is the full resort: sand, a real hotel, and a morning that points back toward 11th Street instead of down toward Worth Avenue. Smaller inns and condos exist on the island. Book a place that will give you a front desk and a clear parking answer, not a vacation-rental surprise on sailing morning.",
        "Use the beach the afternoon before. Peanut Island is the boat trip if you want one more thing and the schedule has slack. In the morning, cross back and follow the line's arrival window. Being on the island does not mean you can show up whenever the pool closes.",
      ],
      sections: [
        {
          heading: "Parking on the island",
          paragraphs: [
            "Resort parking and cruise parking are different. If the car must stay while you sail, either confirm the resort's rules or use the port lot. Do not leave a car in a space that assumes you are still a guest.",
          ],
        },
      ],
      hotelTags: ["beach"],
      hotelTitle: "On Singer Island",
      hotelIntro: "The Marriott is the primary resort. Luxury properties farther south are a different trip.",
      showMap: true,
      map: { lat: 26.785, lng: -80.035, label: "Singer Island, Riviera Beach", zoom: 13 },
    },
    {
      slug: "hotels-near-palm-beach-airport",
      nav: "PBI airport",
      title: "Palm Beach airport hotels before a cruise",
      description:
        "PBI is close to the Port of Palm Beach. When an airport hotel helps, and when Singer Island is the better night.",
      h1: "Hotels near Palm Beach International",
      kicker: "A close airport",
      intro: [
        "Palm Beach International is south of Riviera Beach and is one of the more convenient cruise airports in the state, often about 15 minutes from the terminal in ordinary traffic. You do not need an airport hotel unless the flight is late, very early on the return, or you are unwilling to go to Singer Island at all.",
        "If you have an evening, use it on Singer Island or in downtown West Palm. Airport hotels along the southern approach are for sleep, not for a send-off. The map is centered on PBI so you can see those hotels without pretending they are the port.",
      ],
      sections: [
        {
          heading: "Brightline",
          paragraphs: [
            "Some passengers reach West Palm by train and then need a car to Riviera Beach anyway. The station is downtown, near the Hilton's part of town, not at the cruise terminal. Budget the last leg.",
          ],
          links: [
            { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island instead" },
          ],
        },
      ],
      showMap: true,
      map: { lat: 26.6832, lng: -80.0956, label: "Palm Beach International Airport", zoom: 12 },
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near Port of Palm Beach",
      description:
        "How to spend less before a Port of Palm Beach cruise without staying so far north or south that the morning falls apart.",
      h1: "Budget hotels near the Port of Palm Beach",
      kicker: "Stay in Riviera Beach's orbit",
      intro: [
        "This is a small hotel market. The Marriott on Singer Island is not a budget resort, and The Breakers is not in the conversation. Lower rates show up at limited-service hotels in Riviera Beach, Mangonia Park, and the airport corridor. Use the map, then check the actual drive to 1 East 11th Street. A cheap room in Palm Beach Gardens or Lake Worth can be fine or it can be a Saturday-morning mistake.",
        "The port parking lot is part of a budget plan if you drove. Do not pay a distant hotel for a week of parking you could have bought at the terminal. If you flew, skip the car and take a rideshare from a reasonably close room.",
      ],
      sections: [
        {
          heading: "A test before you book",
          paragraphs: [
            "Map the hotel to the terminal at the hour you would leave. If it is unpleasant, pay more for Singer Island or downtown West Palm. The cruise is short. The morning is a large share of the memory.",
          ],
        },
      ],
      showMap: true,
      hotelIntro:
        "Search the map for current limited-service hotels. Names and rates move more at this port than the terminal does.",
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Luxury hotels near Port of Palm Beach",
      description:
        "Luxury hotels passengers pair with the Port of Palm Beach: Singer Island's Marriott, The Breakers, and Eau Palm Beach.",
      h1: "Luxury hotels near the Port of Palm Beach",
      kicker: "Resort first, terminal second",
      intro: [
        "Three different luxuries sit south and east of this little port. Palm Beach Marriott Singer Island is the one that belongs to the cruise. The Breakers, at 1 South County Road, is Palm Beach itself and a haul north in the morning. Eau Palm Beach in Manalapan is farther down the beach and even more of a separate vacation.",
        "If the ship is the point, stay on Singer Island. If Palm Beach is the point, stay at The Breakers or Eau and treat the terminal as an appointment you will drive to. Do not expect either famous resort to feel like a cruise hotel. They are not trying to.",
      ],
      sections: [
        {
          heading: "Morning from a famous hotel",
          paragraphs: [
            "Arrange the car the night before and use the Riviera Beach address. A Palm Beach doorman can get you a taxi. The taxi still has to reach 11th Street inside your arrival window.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "Luxury stays",
      hotelIntro: "Only Singer Island is close. The others are worth it for different reasons.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels for Port of Palm Beach",
      description:
        "Family-friendly hotels before a Margaritaville at Sea sailing from Riviera Beach, led by Singer Island.",
      h1: "Family hotels for a Port of Palm Beach cruise",
      kicker: "A short cruise and a simple night",
      intro: [
        "Margaritaville sailings from this port are short, which makes the hotel night a bigger share of the trip than it is on a week-long Caribbean cruise. Singer Island gives children a beach without a complicated transfer. The Marriott is the resort that can absorb a family. Hilton West Palm Beach is the downtown alternative when you need a standard hotel room and a city dinner.",
        "Keep Peanut Island and the beach on the day before. Morning is documents, breakfast, and 11th Street. Ask the hotel about extra beds before you arrive, and do not assume a resort package includes the port.",
      ],
      sections: [
        {
          heading: "Arrival windows",
          paragraphs: [
            "The line assigns them. A family that shows up when it feels ready can wait, or can miss the door. Read the email that comes before the cruise and set the alarm from that, not from the ship's departure poster.",
          ],
          links: [
            { href: "/cruise-lines/margaritaville-at-sea", label: "Both Margaritaville ports" },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Family stays",
      hotelIntro: "Beach resort or downtown hotel. Confirm the room type.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "Port of Palm Beach cruise parking",
      description:
        "On-site cruise parking at the Port of Palm Beach, what to confirm about the daily rate, and when a hotel lot is worse.",
      h1: "Cruise parking at the Port of Palm Beach",
      kicker: "Use the terminal lot",
      intro: [
        "The Port of Palm Beach offers cruise parking at the Riviera Beach terminal. It has also offered a limited closer option under names that change, so read the port's current page rather than a screenshot from last season. Confirm whether both the arrival day and the return day are billed. Margaritaville's instructions tell you when the doors open and when they close. Parking does not extend those hours.",
        "Hotel parking is the weaker default here. Singer Island can make sense if the resort confirms every cruise night in writing. A downtown or Palm Beach garage is a silly place to store a car for a short sailing when the port has a lot at the ship. If you flew into PBI, skip parking and rideshare.",
      ],
      sections: [
        {
          heading: "Debarkation",
          paragraphs: [
            "If the car is in the port lot, follow the port's return path to it. If someone is picking you up, tell them 1 East 11th Street and the time you expect to clear the terminal, not a hotel you already checked out of.",
          ],
          links: [
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "Compare the contracts" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to the Port of Palm Beach",
      description:
        "How to reach the Port of Palm Beach at 1 East 11th Street from PBI, Singer Island, downtown West Palm, or Palm Beach island.",
      h1: "Getting to the Port of Palm Beach",
      kicker: "Riviera Beach, 11th Street",
      intro: [
        "The terminal address is 1 East 11th Street, Riviera Beach, FL 33404. From Palm Beach International, you head north, often via I-95 or US-1, and the trip is frequently about 15 minutes when the roads are moving. From Singer Island you cross back toward the mainland and the port. From downtown West Palm or the island of Palm Beach you head north, and those drives are longer than people assume when they hear Palm Beach and picture one town.",
        "Rideshare is appropriate from all three. Say Riviera Beach and the street, not just Palm Beach. Cruise doors follow the line's clock. A perfect drive that arrives after the terminal closes is a missed ship.",
      ],
      sections: [
        {
          heading: "Train plus a car",
          paragraphs: [
            "Brightline brings you to downtown West Palm Beach. It does not bring you to the cruise terminal. Leave time for the last ride north, especially with luggage.",
          ],
        },
      ],
      showMap: true,
      viator: [
        {
          label: "West Palm Beach tours",
          path: "/West-Palm-Beach/d24204",
          detail: "Peanut Island and water tours belong the day before, not inside your arrival window.",
        },
      ],
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a Palm Beach cruise",
      description:
        "Peanut Island, Singer Island, and downtown West Palm: what fits the day before a Port of Palm Beach sailing.",
      h1: "Things to do before a Port of Palm Beach cruise",
      kicker: "A small port, a good beach",
      intro: [
        "Peanut Island is the activity that matches this terminal. It sits in the inlet, reached by a short boat from the Riviera Beach side, and it is a beach hour rather than a theme park. Do it the day before you sail, with a return that leaves a margin before the line's arrival window. Singer Island beach is the even simpler version if you are staying at the Marriott.",
        "Downtown West Palm and Clematis Street are the city walk. Worth Avenue is Palm Beach window shopping and a separate drive. None of these belong on the morning the terminal door is the appointment.",
      ],
      sections: [
        {
          heading: "Keep it short",
          paragraphs: [
            "These cruises are short. A crowded pre-cruise day makes the trip feel smaller, not bigger. One beach, one meal, an early night.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "West Palm Beach and Peanut Island tours",
          path: "/West-Palm-Beach/d24204",
          detail: "Choose a tour that ends the day before embarkation.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near Port of Palm Beach",
      description:
        "Where to eat before a Riviera Beach cruise: near the port, on Singer Island, and in downtown West Palm.",
      h1: "Restaurants near the Port of Palm Beach",
      kicker: "Match dinner to the hotel",
      intro: [
        "Rafiki Tiki is the name to know beside the port, for a bite if you are early and not yet inside the terminal. It is not a reason to skip dinner the night before. On Singer Island, eat at or near the resort so you are not driving back from downtown late. In downtown West Palm, E.R. Bradley's is the casual waterfront, Howley's is the diner, and Grato is a proper dinner.",
        "Buccan and the rest of Palm Beach dining are for a Breakers night. They are a silly commute from Singer Island on the eve of a short cruise. Breakfast should be at the hotel unless you already know a place that will not make you late for 11th Street.",
      ],
      sections: [
        {
          heading: "Windows",
          paragraphs: [
            "The line's terminal hours have been updated before. Eat on a schedule that survives a door that closes in the afternoon, not at the end of a leisurely brunch.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "Port of Palm Beach cruise line and terminal",
      description:
        "Margaritaville at Sea uses the Port of Palm Beach terminal at 1 East 11th Street in Riviera Beach. What that means for hotels.",
      h1: "The cruise line and terminal at Palm Beach",
      kicker: "One terminal, one primary line",
      intro: [
        "The Port of Palm Beach cruise terminal is 1 East 11th Street, Riviera Beach, FL 33404. Margaritaville at Sea is the line that sails from it, and the same line also uses Terminal 6 at Port Tampa Bay. If your documents say Tampa, you are in the wrong county. If they say Riviera Beach, this is the port, and the arrival window in the pre-cruise email is the time that matters.",
        "Hotels do not cluster inside the fence. Singer Island is the matching beach. Downtown West Palm is the matching city. Parking is at the port if you drove. There is no second cruise terminal to mix up, which is the small mercy of a small port.",
      ],
      sections: [
        {
          heading: "Read next",
          paragraphs: ["The line page covers both of Margaritaville's Florida ports so a Tampa sailing does not inherit this hotel advice."],
          links: [
            { href: "/cruise-lines/margaritaville-at-sea", label: "Margaritaville at Sea" },
            { href: "/port-tampa-bay", label: "Port Tampa Bay, the other sailing" },
            { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island hotels" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "Port of Palm Beach cruise hotel FAQ",
      description:
        "FAQ on hotels, parking, the airport, and Singer Island for a cruise from the Port of Palm Beach in Riviera Beach.",
      h1: "Port of Palm Beach hotel FAQ",
      kicker: "Riviera Beach, not the island of Palm Beach",
      intro: [
        "The name confuses people. The cruise terminal is in Riviera Beach. Palm Beach island is a different, more expensive place to the south.",
      ],
      sections: [
        {
          heading: "More detail",
          paragraphs: ["The cluster pages split the beach, the airport, and the parking decision."],
          links: [
            { href: "/port-of-palm-beach/singer-island-hotels", label: "Singer Island" },
            { href: "/port-of-palm-beach/cruise-parking", label: "Parking" },
            { href: "/port-of-palm-beach/getting-to-the-port", label: "Directions" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "Where do I go for the ship?",
          a: "1 East 11th Street, Riviera Beach, FL 33404. Follow the arrival window from Margaritaville at Sea.",
        },
        {
          q: "What is the closest hotel?",
          a: "Palm Beach Marriott Singer Island, on the barrier island east of the port. Downtown West Palm Beach is the next practical area, farther south.",
        },
        {
          q: "Can I park at the port?",
          a: "Yes. The port offers cruise parking. Confirm the current daily rate and whether a closer option is offered for your dates.",
        },
        {
          q: "How far is the airport?",
          a: "Palm Beach International is often about 15 minutes south in ordinary traffic. An airport hotel is optional if you have an evening to spend on Singer Island.",
        },
        {
          q: "Is The Breakers a cruise hotel?",
          a: "It is a famous Palm Beach resort and a long way, in spirit and in minutes, from a Riviera Beach boarding window. Stay there for the resort. Stay on Singer Island for the ship.",
        },
        {
          q: "Does this port also serve Tampa passengers?",
          a: "No. Margaritaville at Sea uses both ports for different sailings. Your documents name one of them.",
        },
      ],
    },
  ],
};

export default port;
