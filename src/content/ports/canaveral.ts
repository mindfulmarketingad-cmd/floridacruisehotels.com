import type { Port } from "@/content/types";

const port: Port = {
  slug: "port-canaveral",
  name: "Port Canaveral",
  shortName: "Canaveral",
  city: "Cape Canaveral",
  lat: 28.4089,
  lng: -80.6155,
  mapLabel: "Port Canaveral cruise terminals, Cape Canaveral, Florida",
  summary:
    "Disney, Carnival, Royal Caribbean, Norwegian, and MSC homeport on two sides of the Banana River. The useful hotels are in Cape Canaveral, not Orlando.",
  airportCode: "MCO",
  airportName: "Orlando International Airport",
  driveSummary: "About 45 minutes from MCO via SR 528 in light traffic, longer on Saturday mornings.",
  cruiseLines: [
    "Disney Cruise Line",
    "Carnival Cruise Line",
    "Royal Caribbean",
    "Norwegian Cruise Line",
    "MSC Cruises",
  ],
  terminals: [
    {
      name: "Cruise Terminal 1",
      address: "9050 Discovery Road, Cape Canaveral, FL 32920",
      notes: "South side. From SR 528, use Exit 54B.",
    },
    {
      name: "Cruise Terminal 2",
      address: "180 Christopher Columbus Drive, Cape Canaveral, FL 32920",
      notes: "South side. From SR 528, use Exit 54B.",
    },
    {
      name: "Cruise Terminal 3",
      address: "220 Christopher Columbus Drive, Cape Canaveral, FL 32920",
      notes: "South side, next to Terminal 2. Exit 54B.",
    },
    {
      name: "Cruise Terminal 5",
      address: "9245 Charles Rowland Drive, Cape Canaveral, FL 32920",
      notes: "North side. From SR 528, use Exit 54A.",
    },
    {
      name: "Cruise Terminal 6",
      address: "9241 Charles Rowland Drive, Cape Canaveral, FL 32920",
      notes: "North side, with a parking garage. Exit 54A.",
    },
    {
      name: "Cruise Terminal 8",
      address: "9155 Charles Rowland Drive, Cape Canaveral, FL 32920",
      notes: "North side, with a parking garage. Exit 54A.",
    },
    {
      name: "Cruise Terminal 10",
      address: "9005 Charles Rowland Drive, Cape Canaveral, FL 32920",
      notes: "North side, with a parking garage. Exit 54A.",
    },
  ],
  hotels: [
    {
      id: "radisson-port",
      name: "Radisson Resort at the Port",
      address: "8701 Astronaut Boulevard, Cape Canaveral",
      area: "Cape Canaveral, beside the port",
      lat: 28.3949206,
      lng: -80.6137372,
      tags: ["park", "shuttle", "terminal", "family"],
      note: "Full-service resort on Astronaut Boulevard at the Cape Canaveral end of the port. It is the property most pre-cruise passengers compare first. Ask whether a park-and-cruise rate, included parking days, vehicle height limits, and a terminal shuttle are offered for your sailing.",
    },
    {
      id: "residence-cape",
      name: "Residence Inn Cape Canaveral Cocoa Beach",
      address: "8959 Astronaut Boulevard, Cape Canaveral",
      area: "Cape Canaveral",
      lat: 28.3986071,
      lng: -80.6157739,
      tags: ["park", "shuttle", "terminal", "family"],
      note: "Suite hotel on the same Astronaut Boulevard strip as the Radisson, with kitchens. A practical family base if you want to cook breakfast before a boarding window. Confirm multi-day parking and which terminals any shuttle serves.",
    },
    {
      id: "homewood-cape",
      name: "Homewood Suites by Hilton Cape Canaveral-Cocoa Beach",
      address: "9000 Astronaut Boulevard, Cape Canaveral",
      area: "Cape Canaveral",
      lat: 28.3995742,
      lng: -80.6139735,
      tags: ["park", "shuttle", "terminal", "family"],
      note: "All-suite Hilton on Astronaut Boulevard, a short drive from both the north-side and south-side gates. Useful when you need a separate bedroom. Confirm the parking package in writing before you leave the car for the week.",
    },
    {
      id: "country-inn-cape",
      name: "Country Inn & Suites by Radisson, Port Canaveral",
      address: "Astronaut Boulevard, Cape Canaveral",
      area: "Cape Canaveral",
      lat: 28.4000389,
      lng: -80.616983,
      tags: ["park", "shuttle", "terminal", "budget"],
      note: "Limited-service hotel on the port hotel strip, usually priced below the full-service resort next door. A reasonable park-and-cruise candidate if the rate includes the parking days you actually need. Confirm shuttle timing on embarkation morning.",
    },
    {
      id: "springhill-cape",
      name: "SpringHill Suites Cape Canaveral",
      address: "655 West Central Boulevard, Cape Canaveral",
      area: "Cape Canaveral",
      lat: 28.3954554,
      lng: -80.6150433,
      tags: ["park", "shuttle", "terminal", "family"],
      note: "Suite hotel on West Central Boulevard, inland a few blocks from Astronaut Boulevard and still inside Cape Canaveral. Ask about park-and-cruise and whether the car can stay through debarkation day.",
    },
    {
      id: "towneplace-cape",
      name: "TownePlace Suites Cape Canaveral",
      address: "605 West Central Boulevard, Cape Canaveral",
      area: "Cape Canaveral",
      lat: 28.3957263,
      lng: -80.6138962,
      tags: ["park", "shuttle", "terminal", "family", "budget"],
      note: "Extended-stay suites beside SpringHill Suites, with a kitchen and a bit more room than a standard hotel room. Treat any cruise-parking offer as a separate line item and confirm vehicle size limits.",
    },
    {
      id: "hie-shorewood",
      name: "Holiday Inn Express Cape Canaveral",
      address: "995 Shorewood Drive, Cape Canaveral",
      area: "South side, near Terminals 1–3",
      lat: 28.4054516,
      lng: -80.5994833,
      tags: ["park", "shuttle", "terminal", "budget"],
      note: "On Shorewood Drive, closer to the south-side terminals on Discovery Road and Christopher Columbus Drive than the Astronaut Boulevard cluster is. A strong pick when your documents say Terminal 1, 2, or 3. Confirm the shuttle runs to your terminal, not only to the north-side garages.",
    },
    {
      id: "cape-caribe",
      name: "Ron Jon Cape Caribe Resort",
      address: "1000 Shorewood Drive, Cape Canaveral",
      area: "South side, Cape Canaveral",
      lat: 28.405941,
      lng: -80.598849,
      tags: ["park", "terminal", "family"],
      note: "Large family resort on Shorewood Drive, on the south side of the port. Pools and bigger rooms suit a night with kids. Ask which parking product applies to a cruise week, and do not assume a resort amenity includes a terminal transfer.",
    },
    {
      id: "hampton-cocoa",
      name: "Hampton Inn Cocoa Beach/Cape Canaveral",
      address: "3425 North Atlantic Avenue, Cocoa Beach",
      area: "Cocoa Beach",
      lat: 28.3498697,
      lng: -80.6074758,
      tags: ["beach", "budget"],
      note: "Limited-service hotel on the Cocoa Beach oceanfront road, south of the port. You trade a beach morning for a longer ride back to the terminal. Fine for a vacation night. A weaker park-and-cruise base unless the hotel confirms multi-day parking and a ship transfer.",
    },
    {
      id: "courtyard-cocoa",
      name: "Courtyard Cocoa Beach Cape Canaveral",
      address: "North Atlantic Avenue, Cocoa Beach",
      area: "Cocoa Beach",
      lat: 28.3505007,
      lng: -80.6075471,
      tags: ["beach"],
      note: "Cocoa Beach hotel on the Atlantic Avenue strip near the Hampton Inn. Good if you want the beach the afternoon before you sail. Budget extra time on embarkation morning for the drive north to your terminal.",
    },
    {
      id: "best-western-cocoa",
      name: "Best Western Cocoa Beach Hotel & Suites",
      address: "Cocoa Beach",
      area: "Cocoa Beach",
      lat: 28.369259,
      lng: -80.604511,
      tags: ["beach", "budget"],
      note: "Straightforward Cocoa Beach hotel, typically priced with the limited-service oceanfront-adjacent set rather than the Cape Canaveral port strip. Confirm parking rules if you hoped to leave the car for the cruise.",
    },
    {
      id: "hilton-cocoa",
      name: "Hilton Cocoa Beach Oceanfront",
      address: "1550 North Atlantic Avenue, Cocoa Beach",
      area: "Cocoa Beach oceanfront",
      lat: 28.3387697,
      lng: -80.6076174,
      tags: ["beach", "luxury", "family"],
      note: "Full-service oceanfront Hilton in Cocoa Beach, the upscale end of the local beach hotels. The Atlantic is outside. The cruise terminals are a drive north. Book it for the beach night, and line up a transfer or an early departure for your boarding window.",
    },
  ],
  restaurants: [
    {
      name: "Grills Seafood Deck & Tiki Bar",
      area: "Port Canaveral waterfront",
      note: "Casual seafood on the port waterfront. A practical dinner if you are already staying on the Cape and do not want to drive back down to Cocoa Beach.",
    },
    {
      name: "Fishlips Waterfront Bar & Grill",
      area: "Port Canaveral",
      note: "Long-running waterfront spot at the port. Go early on the night before a big sailing, when Cape Canaveral hotels are full of passengers.",
    },
    {
      name: "Rusty's Seafood & Oyster Bar",
      area: "Port Canaveral",
      note: "Seafood at the port. Convenient when the hotel is on Astronaut Boulevard or Shorewood Drive.",
    },
    {
      name: "Milliken's Reef",
      area: "Port Canaveral",
      note: "Waterfront restaurant at the port. Another stay-near-the-ship option so you are not crossing town after dinner.",
    },
    {
      name: "Coconuts on the Beach",
      area: "Cocoa Beach",
      note: "Oceanfront Cocoa Beach. Worth it if you are staying on Atlantic Avenue. Less worth the drive if you still have to pack the car for a 7 a.m. boarding group.",
    },
    {
      name: "Cocoa Beach Pier",
      area: "Cocoa Beach",
      note: "The pier has casual food and the classic Space Coast view. A good late-afternoon stop, not an embarkation-morning plan.",
    },
    {
      name: "The Fat Snook",
      area: "Cocoa Beach",
      note: "Sit-down Cocoa Beach restaurant for the night you have time to linger. Reserve if you are sailing on a Saturday, when the beach town fills up.",
    },
  ],
  activities: [
    {
      name: "Kennedy Space Center Visitor Complex",
      area: "About 20 to 30 minutes inland",
      note: "The one pre-cruise outing that is actually worth planning. Do it the day before you sail, not the morning of embarkation. A bus tour and Atlantis can fill half a day.",
    },
    {
      name: "Jetty Park",
      area: "South side of the port",
      note: "Beach park beside the south-side terminals, and a known public spot for watching rocket launches when a launch is on the calendar. Check the launch schedule before you promise anyone a liftoff.",
    },
    {
      name: "Exploration Tower",
      area: "At the port",
      note: "Observation tower at Port Canaveral with views over the ships and the Banana River. A short visit if you have an hour, not a half-day.",
    },
    {
      name: "Cocoa Beach and the pier",
      area: "Cocoa Beach",
      note: "The easy beach afternoon. Swim, walk the pier, and be back at the hotel in time to lay out documents and set an alarm for your boarding window.",
    },
    {
      name: "Cocoa Village",
      area: "Mainland, across the rivers",
      note: "A small downtown for a slow lunch if you have a car and a full day. It is the wrong direction on embarkation morning.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "Port Canaveral hotels for cruise night",
      description:
        "Where to sleep the night before a Port Canaveral cruise, which hotels sit beside the terminals, and how Exit 54A differs from Exit 54B.",
      h1: "Port Canaveral hotels for the night before your cruise",
      kicker: "Cape Canaveral cruise port",
      intro: [
        "Port Canaveral is the Space Coast cruise port, where the Banana River meets the Atlantic in Cape Canaveral. Disney Cruise Line, Carnival, Royal Caribbean, Norwegian, and MSC all homeport here. They do not share one driveway. The north-side terminals, numbered 5, 6, 8, and 10, come off State Road 528 at Exit 54A. The south-side terminals, numbered 1, 2, and 3, use Exit 54B.",
        "The hotels that actually sit beside the port are on Astronaut Boulevard, West Central Boulevard, and Shorewood Drive in Cape Canaveral. Cocoa Beach, the oceanfront town just south, is a beach night with a longer morning drive. Orlando is about 45 minutes west on the Beachline in light traffic, and longer when every ship sails on a Saturday. If the point of the hotel is an easy embarkation, sleep in Cape Canaveral.",
        "Terminal assignments move by ship and by date. Set your GPS to the street address on your cruise documents, not to a pin that only says Port Canaveral. The port publishes the terminal list and says garage reservations are not required. Parking rates change, so read the port's current figure and compare it with any hotel package before you decide where the car sleeps.",
      ],
      sections: [
        {
          heading: "Two gates, not one port",
          paragraphs: [
            "A hotel can be five minutes from Terminal 10 and still be a confusing 15 minutes from Terminal 3 if you take the wrong exit and have to loop. On embarkation morning, follow the exit that matches your terminal group. North side is Charles Rowland Drive. South side is Discovery Road and Christopher Columbus Drive.",
          ],
          bullets: [
            "Exit 54A: Terminals 5, 6, 8, and 10",
            "Exit 54B: Terminals 1, 2, and 3",
            "Shorewood Drive hotels favor the south side",
            "Astronaut Boulevard hotels sit between the two and drive either way",
          ],
          links: [
            {
              href: "/port-canaveral/cruise-lines-and-terminals",
              label: "Terminal addresses and which lines sail here",
            },
            {
              href: "/port-canaveral/getting-to-the-port",
              label: "Driving, rideshare, and the trip from MCO",
            },
          ],
        },
        {
          heading: "What to book the night before",
          paragraphs: [
            "Most passengers want one of three things: a bed near the gate, a place to leave the car for the week, or a beach. Those are different hotels. Park-and-cruise is a package, not a location. A hotel can be next door to the port and still charge you to retrieve the car on debarkation day, or refuse a vehicle with a cargo box. Ask before you book.",
          ],
          links: [
            {
              href: "/port-canaveral/park-and-cruise-hotels",
              label: "Park-and-cruise hotels",
            },
            {
              href: "/port-canaveral/hotels-with-cruise-shuttle",
              label: "Hotels to ask about a terminal shuttle",
            },
            {
              href: "/port-canaveral/cocoa-beach-hotels",
              label: "Cocoa Beach, if the beach is the point",
            },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Hotels closest to the port",
      hotelIntro:
        "These Cape Canaveral properties are the ones to compare first. Shuttle times, included parking days, and vehicle limits are not printed on the cruise ticket. Confirm each one for your dates.",
      showMap: true,
      faqs: [
        {
          q: "How early should I get to Port Canaveral?",
          a: "Arrive inside the boarding window on your cruise documents, not at the ship's departure time. The terminal you need is either off Exit 54A or Exit 54B. Leave the Cape Canaveral hotel early enough to sit in Saturday traffic and still make that window.",
        },
        {
          q: "Is Orlando close enough for the night before?",
          a: "Orlando International is about 45 minutes from the port in light traffic via SR 528, and weekend cruise mornings run longer. Stay in Orlando if your flight gets in late. Stay in Cape Canaveral if you want a short morning.",
        },
        {
          q: "Can I watch a rocket launch from the port?",
          a: "Jetty Park, on the south side, is a public launch-viewing spot when a launch is scheduled. Do not plan the viewing for embarkation morning. Check the published launch time, because scrubs are common.",
        },
        {
          q: "Does every hotel near the port offer park-and-cruise?",
          a: "No. Some sell a room plus multi-day parking, some sell parking only with a cruise package, and some expect you to take the car with you. Ask how many days are included, whether you can access the car, and what happens if the ship is late.",
        },
      ],
      viator: [
        {
          label: "Cape Canaveral tours and Kennedy Space Center",
          path: "/Cape-Canaveral/d22936",
          detail:
            "Book space-center visits for the day before you sail. Same-morning tours collide with boarding windows.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "Port Canaveral park-and-cruise hotels",
      description:
        "Cape Canaveral hotels passengers use for park-and-cruise: what the package should include, and which questions to ask before you leave the car.",
      h1: "Park-and-cruise hotels at Port Canaveral",
      kicker: "Room plus a place for the car",
      intro: [
        "Park-and-cruise at Port Canaveral means you sleep near the ship, leave the car at the hotel for the length of the cruise, and get to the terminal by shuttle, taxi, or rideshare. It is the right product if you are driving in from elsewhere in Florida or Georgia and you do not want a 6 a.m. start from Orlando.",
        "It is not automatic just because a hotel is in Cape Canaveral. The useful version states how many parking days are included, whether the rate covers embarkation day and return day, the maximum vehicle height, and whether anyone can get into the car while you are gone. If those terms are vague, price the port's own terminal garages instead. The port says reservations are not required for its parking. Compare that daily rate times your days away with the hotel package.",
      ],
      sections: [
        {
          heading: "What to confirm on the rate",
          paragraphs: [
            "Get the parking rules in the confirmation, not in a phone aside. Ships do come back late. A package that ends at noon on debarkation day is a problem if you are still in a customs line.",
          ],
          bullets: [
            "Number of parking days, and whether return day is included",
            "In-and-out privilege, or a locked lot",
            "Height and length limits, including roof boxes and bike racks",
            "Which terminal the shuttle serves, and the pickup time coming back",
            "What you pay if you cancel the cruise but not the room",
          ],
        },
        {
          heading: "Where the car should actually sit",
          paragraphs: [
            "The realistic park-and-cruise cluster is Cape Canaveral itself: Astronaut Boulevard, West Central Boulevard, and Shorewood Drive. Cocoa Beach oceanfront hotels can be lovely and still a poor place to abandon a car, because you are paying for a beach view you will not see and a longer return ride. Orlando airport hotels are the wrong lot unless you are flying and never needed the car at the port.",
          ],
          links: [
            {
              href: "/port-canaveral/cruise-parking",
              label: "Port garage versus hotel parking",
            },
            {
              href: "/guides/park-and-cruise-explained",
              label: "How park-and-cruise works at any Florida port",
            },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "Cape Canaveral hotels to compare for park-and-cruise",
      hotelIntro:
        "Listed because of where they sit, not because a package is guaranteed this week. Confirm the park-and-cruise rate when you book.",
      showMap: true,
      faqs: [
        {
          q: "Is park-and-cruise cheaper than the port garage?",
          a: "Sometimes, once you needed the hotel room anyway. Add the port's current daily rate times the number of days you will be gone, and compare that with the hotel package minus a normal one-night rate. If you do not need the room, the garage is the simpler contract.",
        },
        {
          q: "Can I park a minivan or a truck?",
          a: "Maybe. Garages and hotel lots both set height limits, and a cargo box can be the thing that fails. Ask with the vehicle's height in inches, not with the words full-size.",
        },
      ],
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "Port Canaveral hotels with cruise shuttles",
      description:
        "Which Cape Canaveral hotels to ask about a ship shuttle, and the terminal, time, and bag questions that decide if the ride is useful.",
      h1: "Hotels with a cruise shuttle to Port Canaveral",
      kicker: "Ask which terminal, and what time",
      intro: [
        "A cruise shuttle is only useful if it goes to your terminal at a time that fits your boarding window. Port Canaveral's north-side and south-side gates are different roads. A hotel van that knows Terminal 8 does not automatically know Terminal 3.",
        "Schedules change by sailing day, and some rides are tied to a park-and-cruise package rather than to every guest. Before you book around a shuttle, ask whether it is complimentary, which terminals it serves, the last morning departure, how many bags you can bring, and whether a van comes back to the hotel when the ship returns. If the answer is a taxi voucher instead, price a rideshare from Astronaut Boulevard. The distance is short. The value of a shuttle is mostly that you are not managing luggage and a surge price at the curb.",
      ],
      sections: [
        {
          heading: "Questions that matter on sailing morning",
          bullets: [
            "Which terminal numbers are on the route that day?",
            "Does the van leave early enough for your assigned boarding group?",
            "Is the seat per person, including children?",
            "Is there a return pickup, and where will you meet it?",
            "What happens if the ship is delayed getting back to the berth?",
          ],
          paragraphs: [
            "If the hotel cannot answer the terminal question, do not build the morning around them. Take a taxi or rideshare to the street address in your documents. From the Cape Canaveral hotel strip that ride is short.",
          ],
        },
        {
          heading: "Cocoa Beach is a different ride",
          paragraphs: [
            "Oceanfront hotels in Cocoa Beach are several miles south. Some may offer a paid transfer and some may not. Treat them as beach hotels first. If a shuttle is the whole reason you are booking, stay on Astronaut Boulevard or Shorewood Drive, where the terminals are the neighborhood.",
          ],
          links: [
            {
              href: "/port-canaveral/cape-canaveral-hotels",
              label: "Cape Canaveral hotels on the port strip",
            },
          ],
        },
      ],
      hotelTags: ["shuttle"],
      hotelTitle: "Hotels worth asking about a terminal shuttle",
      hotelIntro:
        "These sit in Cape Canaveral, close enough that a shuttle is a plausible amenity. Confirm it for your ship. A listing here is not a promise that a free shuttle is running.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-cruise-terminals",
      nav: "Near the terminals",
      title: "Hotels near Port Canaveral cruise terminals",
      description:
        "Hotels within a few minutes of Port Canaveral's north and south cruise terminals, and which street to pick for Terminals 1–3 versus 5–10.",
      h1: "Hotels near the Port Canaveral cruise terminals",
      kicker: "Cape Canaveral, not Cocoa Beach",
      intro: [
        "The closest hotel nights are in Cape Canaveral, on the streets that feed the two terminal groups. Shorewood Drive is the south-side address, near Discovery Road and Christopher Columbus Drive, where Terminals 1, 2, and 3 stand. Astronaut Boulevard and West Central Boulevard are the main cluster a little farther south of the north-side garages and still a short drive to either exit.",
        "None of these hotels is inside the secure terminal. You will still pass a checkpoint. What you gain is a ten-minute morning instead of a drive from Orlando or a crawl up Atlantic Avenue from the Cocoa Beach pier. Pick the hotel on the side of the port your documents name, then set the GPS to that terminal's street address.",
      ],
      sections: [
        {
          heading: "Match the hotel to the terminal group",
          paragraphs: [
            "If your boarding pass says Terminal 1, 2, or 3, start with Shorewood Drive. Holiday Inn Express Cape Canaveral and Ron Jon Cape Caribe Resort are on that road. If it says Terminal 5, 6, 8, or 10, the Astronaut Boulevard hotels still work. You will use Exit 54A and Charles Rowland Drive. Disney sailings have long used the north side, and other lines move. The document wins over any habit.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Closest hotel cluster",
      hotelIntro:
        "Ordered from the port strip. Cocoa Beach oceanfront hotels are on a separate page because they are a beach stay, not a terminal stay.",
      showMap: true,
    },
    {
      slug: "cape-canaveral-hotels",
      nav: "Cape Canaveral",
      title: "Cape Canaveral Hotels Near the Cruise Port (2026)",
      description:
        "Cape Canaveral hotels a few minutes from the Port Canaveral cruise terminals: which street fits your terminal, the airport drive, parking, and what to ask before you book.",
      h1: "Cape Canaveral hotels next to the cruise port",
      kicker: "The port's own town",
      updated: "2026-12-12",
      intro: [
        "Cape Canaveral is the city the cruise terminals are in. It is not a big resort strip. It is a short row of hotels, seafood restaurants, and the port itself, with the Atlantic on one side and the Banana River on the other. For embarkation, that lack of scenery is the feature. You wake up near the ship.",
        "Astronaut Boulevard holds the Radisson Resort at the Port, the Residence Inn, the Homewood Suites, and Country Inn & Suites. West Central Boulevard holds SpringHill Suites and TownePlace Suites. Shorewood Drive, closer to the south terminals, holds Holiday Inn Express and Ron Jon Cape Caribe Resort. That is the whole decision set for a true port night.",
      ],
      sections: [
        {
          heading: "Match the hotel to your terminal",
          paragraphs: [
            "Port Canaveral has terminals on both sides of the harbor, and the port sends drivers to two different exits from State Road 528. Read the terminal number on your boarding documents before you pick a street.",
            "If you sail from the north side, Astronaut Boulevard and West Central Boulevard are the natural fit. If you sail from the south side, Shorewood Drive is the closer group.",
          ],
          table: {
            caption: "Port Canaveral cruise terminals. Addresses from the port's terminal map and exits from its directions page, read December 12, 2026",
            headers: ["Terminal", "Address", "Exit from SR 528", "Closest hotel street"],
            rows: [
              ["Cruise Terminal 1", "9050 Discovery Road", "54B (south side)", "Shorewood Drive"],
              ["Cruise Terminal 2", "180 Christopher Columbus Drive", "54B (south side)", "Shorewood Drive"],
              ["Cruise Terminal 3", "220 Christopher Columbus Drive", "54B (south side)", "Shorewood Drive"],
              ["Cruise Terminal 5", "9245 Charles Rowland Drive", "54A (north side)", "Astronaut Boulevard"],
              ["Cruise Terminal 6", "9241 Charles Rowland Drive", "54A (north side)", "Astronaut Boulevard"],
              ["Cruise Terminal 8", "9155 Charles Rowland Drive", "54A (north side)", "Astronaut Boulevard"],
              ["Cruise Terminal 10", "9005 Charles Rowland Drive", "54A (north side)", "Astronaut Boulevard"],
            ],
          },
          links: [
            { href: "/port-canaveral/cruise-lines-and-terminals", label: "Which line uses which terminal" },
            { href: "/port-canaveral/hotels-near-the-cruise-terminals", label: "Hotels closest to the terminals" },
          ],
        },
        {
          heading: "Getting here from the airport",
          paragraphs: [
            "Most guests fly into Orlando International, which the port puts about 45 minutes west by SR 528, a toll road. Orlando Melbourne International is closer, about 25 miles south. If you land in the afternoon or evening, driving to Cape Canaveral that night turns embarkation morning into a few minutes in the car.",
          ],
          links: [
            { href: "/port-canaveral/airports-near-port-canaveral", label: "MCO, Melbourne, and Sanford compared" },
            { href: "/port-canaveral/getting-to-the-port", label: "Driving notes" },
          ],
        },
        {
          heading: "Parking while you cruise",
          paragraphs: [
            "You have two choices. Park at the port, which listed $20 a day plus tax in December 2026 and counts both the day you arrive and the day you return. Or book a hotel park-and-cruise package, which keeps the car at the hotel and adds a ride to the terminal. Compare the package with one night's room plus the port rate for every day of your cruise.",
          ],
          links: [
            { href: "/port-canaveral/park-and-cruise-hotels", label: "Park-and-cruise hotels" },
            { href: "/port-canaveral/cruise-parking", label: "Port Canaveral parking" },
            { href: "/guides/florida-cruise-port-parking-costs", label: "Parking costs at every Florida port" },
          ],
        },
        {
          heading: "What Cape Canaveral is like the night before",
          paragraphs: [
            "You can eat at the port waterfront, walk off dinner, and be in the room early enough to check in online if you have not already. It is quieter than Cocoa Beach and much quieter than Orlando. Families use the suite hotels. People who want a full-service lobby start with the Radisson. People whose terminal is on the south side should look at Shorewood Drive before they look at the beach.",
          ],
          links: [
            {
              href: "/port-canaveral/restaurants",
              label: "Where to eat without leaving the Cape",
            },
            { href: "/port-canaveral/cocoa-beach-hotels", label: "Cocoa Beach hotels instead" },
          ],
        },
        {
          heading: "Questions to ask the hotel",
          paragraphs: ["Get these answers in writing before you book a port night."],
          bullets: [
            "Does the hotel run a shuttle to your terminal number, at what times, and does it cost extra?",
            "If you leave the car, how many nights of parking are included, and does it cover the day the ship returns?",
            "Is there a height limit for vans, trucks, or roof boxes?",
            "Are taxes and resort fees included in the quoted rate?",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Cape Canaveral hotel list",
      hotelIntro:
        "All of these are in Cape Canaveral proper. Beach hotels farther south are listed on the Cocoa Beach page.",
      showMap: true,
      map: { lat: 28.3985, lng: -80.6135, label: "Cape Canaveral hotel strip", zoom: 14 },
      faqs: [
        {
          q: "What is the closest hotel area to the Port Canaveral cruise terminals?",
          a: "Cape Canaveral itself. Astronaut Boulevard and West Central Boulevard are the closer streets for the north-side terminals, and Shorewood Drive is closer to the south-side terminals on Discovery Road and Christopher Columbus Drive.",
        },
        {
          q: "Do Cape Canaveral hotels have a cruise shuttle?",
          a: "Some do, often as part of a package. Ask which terminals the shuttle serves, the morning times, and whether it picks you up on return day before you book.",
        },
        {
          q: "Is it better to stay in Cape Canaveral or Cocoa Beach before a cruise?",
          a: "Cape Canaveral if the goal is a short, easy embarkation morning. Cocoa Beach if the beach is the point of the extra night and you do not mind a longer drive to the terminal.",
        },
        {
          q: "How much is parking at Port Canaveral?",
          a: "The port listed $20 a day plus tax in December 2026, and it counts both the day you arrive and the day you return. Check the port's parking page for your dates.",
        },
      ],
    },
    {
      slug: "cocoa-beach-hotels",
      nav: "Cocoa Beach",
      title: "Cocoa Beach hotels before a Canaveral cruise",
      description:
        "When a Cocoa Beach oceanfront hotel is the right night before Port Canaveral, and when it makes embarkation morning harder than it needs to be.",
      h1: "Cocoa Beach hotels before a Port Canaveral cruise",
      kicker: "Beach first, ship second",
      intro: [
        "Cocoa Beach is the town people picture: the pier, the surf shops, Atlantic Avenue, and a real beach. It is a few miles south of the cruise terminals. That is an easy afternoon and a less easy Saturday morning, when you are moving luggage and trying to hit a boarding group.",
        "Stay here if the beach is the point of the extra night and you have a car or a booked transfer. Skip it if the only goal is park-and-cruise or a shuttle to a specific terminal. Those products are simpler on the Cape Canaveral hotel strip. The Hilton Cocoa Beach Oceanfront is the full-service beach stay. Hampton Inn, Courtyard, and Best Western are the more ordinary Atlantic Avenue options.",
      ],
      sections: [
        {
          heading: "How to make a beach night work",
          paragraphs: [
            "Do the pier and the swim the day before. Put the boarding documents and the terminal address in the front seat at night. Leave earlier than the map suggests, because Atlantic Avenue and the Beachline both slow down when several ships sail. If your terminal is on the north side, you still want Exit 54A, not a scenic drive through the port.",
          ],
          links: [
            {
              href: "/port-canaveral/cape-canaveral-hotels",
              label: "Switch to a Cape Canaveral port hotel",
            },
          ],
        },
      ],
      hotelTags: ["beach"],
      hotelTitle: "Cocoa Beach hotels",
      hotelIntro:
        "Oceanfront and Atlantic Avenue stays. They are not the closest rooms to the gangway.",
      showMap: true,
      map: {
        lat: 28.349,
        lng: -80.607,
        label: "Cocoa Beach, Florida",
        zoom: 13,
      },
    },
    {
      slug: "hotels-near-orlando-airport",
      nav: "Orlando airport",
      title: "Orlando airport hotels before Port Canaveral",
      description:
        "When an MCO airport hotel makes sense before Port Canaveral, and when you should keep driving east to Cape Canaveral instead.",
      h1: "Hotels near Orlando International before a Canaveral cruise",
      kicker: "MCO is 45 minutes west in light traffic",
      intro: [
        "Orlando International Airport is the airport most Port Canaveral passengers actually use. The port's own directions put it about 45 minutes west, via the north exit onto State Road 528 east, the Beachline toll road. You stay on 528 until Exit 54A for the north terminals or Exit 54B for the south terminals. Saturday mornings and weekday rush hours are slower than that 45-minute figure.",
        "An airport hotel is the right call when the flight lands late and you do not want to drive the toll road in the dark, or when you are returning from the ship and flying out early the next morning. It is the wrong call when you have a full evening and a car, because you would be choosing a longer embarkation drive on purpose. Cape Canaveral hotels exist so that drive happens the night before, without luggage and without a boarding deadline.",
      ],
      sections: [
        {
          heading: "How to choose",
          bullets: [
            "Late arrival, early flight out: sleep at MCO",
            "Driving in with a full evening: continue to Cape Canaveral",
            "Theme parks the day before: sleep near the parks only if you accept the morning drive",
            "Do not book a park breakfast that makes you miss Exit 54",
          ],
          paragraphs: [
            "Melbourne Orlando International, south of the port, is the closer small airport if your ticket already goes there. Sanford is farther north and usually a worse drive. There is no passenger train from Orlando to the cruise terminals.",
          ],
          links: [
            {
              href: "/port-canaveral/getting-to-the-port",
              label: "Full directions from MCO and Melbourne",
            },
            {
              href: "/port-canaveral/airports-near-port-canaveral",
              label: "All three nearby airports compared",
            },
            {
              href: "/port-canaveral/cape-canaveral-hotels",
              label: "Cape Canaveral hotels if you keep driving",
            },
          ],
        },
      ],
      hotelTitle: "Search hotels at the airport",
      hotelIntro:
        "The map is centered on Orlando International so you can see hotels that are actually at MCO. Cape Canaveral rooms are a different search.",
      showMap: true,
      map: {
        lat: 28.4294,
        lng: -81.3089,
        label: "Orlando International Airport",
        zoom: 12,
      },
      viator: [
        {
          label: "Port Canaveral transfers and ground transport",
          path: "/Cape-Canaveral-tours/Transfers-and-Ground-Transport/d22936-g15",
          detail:
            "Private transfers are the alternative to a rental car if everyone is flying into MCO and nobody needs a car at the pier.",
        },
      ],
    },
    {
      slug: "airports-near-port-canaveral",
      nav: "Nearby airports",
      title: "Airports Near Port Canaveral: MCO, Melbourne, and Sanford",
      description:
        "Port Canaveral has no airport of its own. Compare the three airports the port gives directions from: Melbourne, about 25 miles; Orlando MCO, about 45 minutes; Sanford, about an hour.",
      h1: "Airports near Port Canaveral, compared",
      kicker: "Three airports, one toll road",
      updated: "2026-12-12",
      intro: [
        "Port Canaveral is a seaport, not an airport, so there is no airport code for the cruise terminals themselves. The port gives driving directions from three airports with airline service: Orlando International (MCO), Orlando Melbourne International (MLB), and Orlando Sanford International (SFB). All three routes end the same way, east on State Road 528 to the port.",
        "Melbourne is the closest, about 25 miles south. Orlando International is the one most passengers fly into, about 45 minutes west by the port's estimate, because it has far more flights. Sanford is the farthest, about an hour northwest. The Space Coast tourism office says it is served by Allegiant and several international and charter airlines.",
      ],
      sections: [
        {
          heading: "The three airports side by side",
          paragraphs: [
            "Times are the port's own estimates. Mileage comes from the Space Coast tourism office. Allow more time on a Saturday or Sunday morning, when several ships board at once.",
          ],
          table: {
            caption: "Airports with directions on the Port Canaveral website, read December 12, 2026",
            headers: ["Airport", "Distance to the port", "Drive time (port estimate)", "Route"],
            rows: [
              ["Orlando Melbourne International (MLB)", "About 25 to 27 miles south", "About 40 minutes", "NASA Boulevard east, US 1 north through Cocoa, then SR 528 east"],
              ["Orlando International (MCO)", "About 45 miles west", "About 45 minutes", "North exit, then SR 528 east, a toll road, straight to the port"],
              ["Orlando Sanford International (SFB)", "About 59 miles northwest", "About 1 hour", "SR 417 south, a toll road, for 23 miles, then SR 528 east"],
            ],
          },
        },
        {
          heading: "Which airport to pick",
          paragraphs: [
            "Pick MCO if you want the most flight choices and nonstop routes. The Space Coast tourism office says 37 major airlines serve it. The drive is one road, the Beachline, from the airport to the port exits.",
            "Pick Melbourne if it has a flight from your city at a reasonable fare. It is the shortest drive, but it has far fewer routes than MCO, so check the schedule before you plan around it.",
            "Pick Sanford only if the fare makes up for the longer drive. It is the farthest of the three from the terminals.",
          ],
          links: [
            { href: "/blog/orlando-airport-to-port-canaveral", label: "The MCO to Port Canaveral drive" },
            { href: "/port-canaveral/hotels-near-orlando-airport", label: "Orlando airport hotels" },
          ],
        },
        {
          heading: "Which exit to take at the port",
          paragraphs: [
            "Every route ends on SR 528 east. The port's directions send you to Exit 54A for the north-side terminals on Charles Rowland Drive, Cruise Terminals 5, 6, 8, and 10, and to Exit 54B for the south-side terminals on Discovery Road and Christopher Columbus Drive. Put the street address from your boarding documents into the GPS, not just the port's name.",
          ],
          links: [
            { href: "/port-canaveral/getting-to-the-port", label: "Driving notes and terminal addresses" },
            { href: "/port-canaveral/cruise-lines-and-terminals", label: "Which line uses which terminal" },
          ],
        },
        {
          heading: "Landing the night before",
          paragraphs: [
            "If your flight lands in the evening, you can sleep near the airport and drive in the morning, or drive to Cape Canaveral that night and wake up a few minutes from the ship. From Melbourne the second option is a short drive. From MCO or Sanford, it moves the long drive to the night before, without a boarding time to meet.",
          ],
          links: [
            { href: "/port-canaveral/cape-canaveral-hotels", label: "Cape Canaveral hotels by the port" },
            { href: "/guides/florida-cruise-port-airport-distances", label: "Airport distances at every Florida port" },
          ],
        },
        {
          heading: "Sources",
          paragraphs: [
            "Drive times and routes come from Port Canaveral's directions page. Mileage and airline counts come from the Space Coast Office of Tourism. Both were read on December 12, 2026.",
          ],
          links: [
            { href: "https://www.portcanaveral.com/port-operations/port-facilities/directions-to-the-port", label: "Port Canaveral: directions to the port" },
            { href: "https://www.visitspacecoast.com/transportation", label: "Space Coast Office of Tourism: transportation" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Cape Canaveral hotels for the night you land",
      hotelIntro:
        "These hotels are in Cape Canaveral, a few minutes from the port exits. Confirm parking and any shuttle with the hotel for your dates.",
      showMap: true,
      map: { lat: 28.3985, lng: -80.6135, label: "Cape Canaveral hotels near the cruise port", zoom: 13 },
      faqs: [
        {
          q: "Does Port Canaveral have an airport?",
          a: "No. Port Canaveral is a seaport. The port gives directions from three airports with airline service: Orlando Melbourne International, about 25 miles south; Orlando International, about 45 minutes west; and Orlando Sanford International, about an hour northwest.",
        },
        {
          q: "What is the airport code for Port Canaveral?",
          a: "There is no airport code for the port itself. Most cruise passengers fly into Orlando International, code MCO. The closest airport is Orlando Melbourne International, code MLB.",
        },
        {
          q: "What is the closest airport to Port Canaveral?",
          a: "Orlando Melbourne International (MLB), about 25 miles and 40 minutes south of the port by the port's estimate. It has fewer flights than Orlando International.",
        },
        {
          q: "How far is Orlando airport from Port Canaveral?",
          a: "The port estimates about 45 minutes from Orlando International by SR 528, a toll road. The Space Coast tourism office puts it at about 45 miles.",
        },
      ],
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near Port Canaveral",
      description:
        "Limited-service hotels near Port Canaveral for a one-night pre-cruise stay, and what a lower rate usually leaves out.",
      h1: "Budget hotels near Port Canaveral",
      kicker: "A bed, not a resort",
      intro: [
        "A budget night at Port Canaveral is a limited-service hotel in Cape Canaveral or on Cocoa Beach's Atlantic Avenue. You are paying for the location and a clean room. Breakfast is often a lobby spread. Parking for a full cruise week is often not included in the cheap rate you first see.",
        "Country Inn & Suites on Astronaut Boulevard, TownePlace Suites on West Central, and Holiday Inn Express on Shorewood Drive are the port-side versions. Hampton Inn and Best Western in Cocoa Beach are the beach-side versions. Compare the total you will actually pay: room, tax, one night of parking or seven, and the ride to the terminal. A slightly higher Cape Canaveral rate can beat a cheap beach rate once you add a transfer.",
      ],
      sections: [
        {
          heading: "Where people waste the savings",
          paragraphs: [
            "The usual mistake is booking the lowest rate in Orlando or southern Cocoa Beach, then spending the difference on a rushed morning transfer. If you need the car stored for a week, ask for that price before you celebrate the room rate. If the hotel only includes parking for registered room nights, a seven-night cruise needs a different product.",
          ],
        },
      ],
      hotelTags: ["budget"],
      hotelTitle: "Lower-priced hotels that are still near the port or the beach",
      hotelIntro:
        "Limited-service brands. Rates move with the ship schedule, so compare the total with parking and transport, and confirm any cruise package.",
      showMap: true,
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Upscale hotels near Port Canaveral",
      description:
        "The more comfortable hotels around Port Canaveral: a full-service Cape resort and the oceanfront Hilton in Cocoa Beach.",
      h1: "Upscale hotels near Port Canaveral",
      kicker: "Comfort, with the drive included",
      intro: [
        "Port Canaveral is not a luxury-hotel port in the way Miami is. The upscale choice on the port strip is Radisson Resort at the Port, a full-service resort on Astronaut Boulevard with the space to spread out the night before a Disney or Carnival sailing. The upscale beach choice is Hilton Cocoa Beach Oceanfront, at 1550 North Atlantic Avenue, with the Atlantic outside and a real drive north in the morning.",
        "If you want a five-star city hotel, you are in the wrong port. Book the Radisson when the morning matters. Book the Hilton when the beach matters and you will leave early. Either way, a high room rate does not tell you whether seven days of parking are included. Ask.",
      ],
      sections: [
        {
          heading: "What upscale means here",
          paragraphs: [
            "It means a proper lobby, a pool you might actually use, and a restaurant or a bar so you can stay on the property. It does not mean a private terminal entrance. You still use Exit 54A or 54B like everyone else.",
          ],
          links: [
            {
              href: "/port-canaveral/cocoa-beach-hotels",
              label: "All Cocoa Beach options",
            },
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "The upscale stays",
      hotelIntro:
        "Two different nights. One is beside the port. One is on the beach.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels near Port Canaveral",
      description:
        "Suite and resort hotels near Port Canaveral for families who need space, a kitchen, or a pool the night before embarkation.",
      h1: "Family hotels near Port Canaveral",
      kicker: "Space for the people and the bags",
      intro: [
        "Cruises out of Port Canaveral are full of families, and a standard room with two queens gets tight once the carry-ons come out. The local answer is a suite. Residence Inn and Homewood Suites on Astronaut Boulevard, SpringHill Suites and TownePlace Suites on West Central Boulevard, and Ron Jon Cape Caribe Resort on Shorewood Drive all give you more floor than a typical hotel room. Several have kitchens, which is the calm way to feed everyone before a boarding window that may not include a relaxed breakfast.",
        "The Radisson Resort at the Port is the full-service family option if you would rather have a resort pool than a kitchen. Hilton Cocoa Beach Oceanfront works when the kids want the beach and you are willing to drive. For Disney sailings in particular, do the space-center day on the day you arrive, not the morning the ship boards.",
      ],
      sections: [
        {
          heading: "A family morning that works",
          bullets: [
            "Pack the documents and medication bag the night before",
            "Eat at the hotel if the boarding window is early",
            "Confirm the shuttle has a seat per child, not per room",
            "Know whether the car seat stays in the parked car or goes to the terminal",
          ],
          paragraphs: [
            "If you are using park-and-cruise, ask where the car seats live. Some families need one for the shuttle to the ship and then do not need it again until they land at home. That is a hotel-shuttle question, not a cruise-line question.",
          ],
          links: [
            {
              href: "/cruise-lines/disney-cruise-line",
              label: "Disney Cruise Line hotels in Florida",
            },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Hotels with more room",
      hotelIntro:
        "Suites and resorts. Confirm bed layout and parking for your actual headcount.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "Port Canaveral cruise parking guide",
      description:
        "How Port Canaveral terminal parking works, which garages sit on the north side, and how to compare it with a hotel park-and-cruise package.",
      h1: "Port Canaveral cruise parking",
      kicker: "Garage at the terminal, or car at the hotel",
      intro: [
        "Port Canaveral operates parking at the cruise terminals, including garages at the north-side terminals on Charles Rowland Drive. The port's directions say reservations are not required, and they tell drivers to use Exit 54A for Terminals 5, 6, 8, and 10 and Exit 54B for Terminals 1, 2, and 3. Rates are published by the port and change, so use the figure on the port's parking page for your sailing and multiply by every day the car will be there.",
        "Hotel parking is a different contract. The car stays in Cape Canaveral, not in the terminal garage, and you still need a shuttle or a rideshare to the ship and back. That can be a better trip if you wanted the hotel room anyway. It can be worse if the package is vague about return day, vehicle height, or a late ship. Read both offers on the same day. Do not compare a hotel's headline rate with a port rate you remember from last year.",
      ],
      sections: [
        {
          heading: "North-side garages",
          paragraphs: [
            "The port lists parking garages at Cruise Terminals 6, 8, and 10, all on Charles Rowland Drive, reached from Exit 54A. Passenger drop-off for those terminals is signed separately from the garage entrance. Follow the terminal number on your documents. A garage at Terminal 10 does not help you if the ship is at Terminal 3.",
          ],
        },
        {
          heading: "South side and hotel lots",
          paragraphs: [
            "Terminals 1, 2, and 3 are on the south side, off Exit 54B. If you are using a hotel lot instead, Shorewood Drive is the closest cluster to that side. Astronaut Boulevard works for either side as long as you leave time for the correct exit. Photograph the hotel's parking rules and the port's rate sheet before you leave home.",
          ],
          links: [
            {
              href: "/port-canaveral/park-and-cruise-hotels",
              label: "Hotels that may store the car",
            },
            {
              href: "/guides/cruise-parking-vs-hotel-parking",
              label: "Parking at the port versus parking at the hotel",
            },
          ],
        },
      ],
      showMap: true,
      faqs: [
        {
          q: "Do I need a parking reservation at Port Canaveral?",
          a: "The port says reservations are not required. You still need the right terminal. Check the day-of signs for garage entrance versus passenger drop-off.",
        },
        {
          q: "Should I park at the hotel for the whole cruise?",
          a: "Only if the hotel confirms multi-day parking, not just overnight parking for the room. Ask about the return day, height limits, and how you get back to the lot when the ship docks.",
        },
      ],
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to Port Canaveral cruise terminals",
      description:
        "Drive to the right Port Canaveral terminal from MCO, Melbourne, or a Cape hotel, including Exit 54A, Exit 54B, and rideshare.",
      h1: "Getting to Port Canaveral",
      kicker: "528 east, then the exit that matches your terminal",
      intro: [
        "From Orlando International, take the north airport exit onto State Road 528 east and stay on it to the port. The port describes this as about 45 minutes. Use Exit 54A for the north terminals on Charles Rowland Drive, which are Terminals 5, 6, 8, and 10. Use Exit 54B for the south terminals, which are Terminal 1 on Discovery Road and Terminals 2 and 3 on Christopher Columbus Drive. Put that street address in the GPS. A pin labeled only Port Canaveral can dump you at the wrong gate.",
        "From a Cape Canaveral hotel the drive is short and still worth rehearsing. Shorewood Drive feeds the south side. Astronaut Boulevard reaches either exit. From Cocoa Beach, allow more than the empty-road estimate on a Saturday. Melbourne's airport is south of the port and is the better flight only if the fare already favors it. There is no Brightline station and no cruise-port rail spur.",
      ],
      sections: [
        {
          heading: "Rideshare and private transfer",
          paragraphs: [
            "Rideshare from MCO to the port is common and can surge when several ships board. A prebooked transfer is the calmer version if nobody in the party wants a rental car. From a Cape Canaveral hotel, rideshare is usually the backup when a shuttle does not serve your terminal. Tell the driver the terminal street address, and allow time for the port checkpoint.",
          ],
          links: [
            {
              href: "/port-canaveral/hotels-near-orlando-airport",
              label: "When to sleep at MCO instead",
            },
            {
              href: "/port-canaveral/airports-near-port-canaveral",
              label: "Which nearby airport to fly into",
            },
          ],
        },
        {
          heading: "Coming back",
          paragraphs: [
            "Debarkation mornings at Canaveral are busy in the opposite direction. If the car is in a terminal garage, follow the port's return signs to that garage, not to a different terminal. If the car is at a hotel, know where the shuttle or the rideshare pickup is supposed to be. Ships do not always open the gangway at the minute you hoped.",
          ],
        },
      ],
      showMap: true,
      viator: [
        {
          label: "Transfers between MCO, hotels, and Port Canaveral",
          path: "/Cape-Canaveral-tours/Transfers-and-Ground-Transport/d22936-g15",
          detail:
            "Use this when the whole party is flying and a private car is simpler than a rental you would only drive twice.",
        },
      ],
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a Port Canaveral cruise",
      description:
        "Kennedy Space Center, Jetty Park, Cocoa Beach, and what not to schedule on the morning your ship boards at Port Canaveral.",
      h1: "Things to do before a Port Canaveral cruise",
      kicker: "The day before, not the morning of",
      intro: [
        "The Space Coast is easy to overschedule. Kennedy Space Center Visitor Complex is about 20 to 30 minutes from the port and is the outing worth planning. Do it the day before you sail. A morning-of visit collides with boarding, luggage, and traffic on State Road 528. Jetty Park, next to the south-side terminals, is the local beach and a public place to watch a rocket launch when one is actually on the calendar.",
        "Cocoa Beach pier and the Atlantic are the simple version: swim, eat, and be back in Cape Canaveral for an early night. Exploration Tower at the port is an hour, not a day. Cocoa Village and Merritt Island wildlife refuges are for a full extra day, not for a family that still has to check in online and tag the bags.",
      ],
      sections: [
        {
          heading: "A sensible day-before",
          bullets: [
            "Kennedy Space Center if you have five or six hours",
            "Cocoa Beach pier if you have two",
            "Jetty Park if a launch is scheduled and you already checked the scrub risk",
            "Dinner at the port, then the hotel, if embarkation is early",
          ],
          paragraphs: [
            "Orlando theme parks are the other direction. They are a separate vacation day, not a prelude to a 45-minute toll-road drive with suitcases. If you do both, sleep in Cape Canaveral afterward, not on International Drive.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Kennedy Space Center and Cape Canaveral tours",
          path: "/Cape-Canaveral/d22936",
          detail:
            "Choose a tour that returns the day before embarkation. Do not book a ship-to-space-center excursion for a morning you are supposed to be boarding.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near Port Canaveral",
      description:
        "Where to eat in Cape Canaveral and Cocoa Beach the night before a cruise, without a long drive back to the hotel.",
      h1: "Restaurants near Port Canaveral",
      kicker: "Eat near the room",
      intro: [
        "The night before a cruise is a bad night for a far-flung dinner. If the hotel is on Astronaut Boulevard or Shorewood Drive, eat at the port. Grills Seafood, Fishlips, Rusty's, and Milliken's Reef are the waterfront standbys in Cape Canaveral. They fill up when several ships are in, so go earlier than you would at home.",
        "If you are staying in Cocoa Beach, Coconuts on the Beach, the pier, and The Fat Snook are the reasons you chose the beach. Do that dinner on the night you arrive. Embarkation morning is coffee and the hotel breakfast, not a second trip down Atlantic Avenue.",
      ],
      sections: [
        {
          heading: "What not to plan",
          paragraphs: [
            "Orlando dining districts and a late seating are how people start embarkation already tired. Kennedy Space Center food is fine in the middle of a day-before visit. It is not a dinner plan once you are back at the port. Many hotel restaurants will do, and boring is a virtue when the alarm is early.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "Port Canaveral cruise lines and terminals",
      description:
        "Port Canaveral terminal addresses for Cruise Terminals 1 through 10, which exit to use, and the lines that homeport here.",
      h1: "Cruise lines and terminals at Port Canaveral",
      kicker: "Use the address on your documents",
      intro: [
        "Disney Cruise Line, Carnival, Royal Caribbean, Norwegian, and MSC all sail from Port Canaveral. The port does not promise that a line keeps one terminal forever. Ships move. Your boarding documents name the terminal, and that name should be the pin in your GPS.",
        "Geography is stable even when the ship is not. North-side terminals 5, 6, 8, and 10 are on Charles Rowland Drive, Exit 54A from SR 528. South-side terminals 1, 2, and 3 are on Discovery Road and Christopher Columbus Drive, Exit 54B. Garages are called out at the north-side terminals. Drop-off lanes are signed separately from parking entrances.",
      ],
      sections: [
        {
          heading: "Terminal addresses",
          paragraphs: [
            "These are the addresses the port publishes for drivers. Check them again the week you sail in case a ship has been moved.",
          ],
          bullets: [
            "Terminal 1: 9050 Discovery Road",
            "Terminal 2: 180 Christopher Columbus Drive",
            "Terminal 3: 220 Christopher Columbus Drive",
            "Terminal 5: 9245 Charles Rowland Drive",
            "Terminal 6: 9241 Charles Rowland Drive",
            "Terminal 8: 9155 Charles Rowland Drive",
            "Terminal 10: 9005 Charles Rowland Drive",
          ],
          links: [
            {
              href: "/port-canaveral/getting-to-the-port",
              label: "How to drive each exit",
            },
            {
              href: "/cruise-lines/disney-cruise-line",
              label: "Disney Cruise Line in Florida",
            },
            {
              href: "/cruise-lines/carnival",
              label: "Carnival hotels by Florida port",
            },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "Port Canaveral cruise hotel FAQ",
      description:
        "Short answers on Port Canaveral hotels, parking, shuttles, Orlando versus Cape Canaveral, and which exit matches your terminal.",
      h1: "Port Canaveral hotel FAQ",
      kicker: "Before you book the night",
      intro: [
        "These are the questions that decide a Port Canaveral hotel. They are about streets, exits, and contracts. They are not about a single nightly rate, because those move every time a ship fills the Cape.",
      ],
      sections: [
        {
          heading: "Still comparing?",
          paragraphs: [
            "If you are driving, start with park-and-cruise and the port garage. If you are flying into MCO with no car, start with a transfer and a Cape Canaveral hotel, or an airport hotel only if the flight is late.",
          ],
          links: [
            {
              href: "/port-canaveral/park-and-cruise-hotels",
              label: "Park-and-cruise",
            },
            {
              href: "/port-canaveral/hotels-near-orlando-airport",
              label: "MCO airport hotels",
            },
            {
              href: "/guides/night-before-cruise-checklist",
              label: "Night-before checklist",
            },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "What is the closest hotel to Port Canaveral?",
          a: "The closest cluster is in Cape Canaveral, on Astronaut Boulevard, West Central Boulevard, and Shorewood Drive. Radisson Resort at the Port, Residence Inn, Homewood Suites, Country Inn & Suites, SpringHill Suites, TownePlace Suites, Holiday Inn Express, and Ron Jon Cape Caribe Resort are the names to compare. Shorewood Drive is the closer road to the south-side terminals.",
        },
        {
          q: "Which exit do I use?",
          a: "From SR 528, Exit 54A serves Terminals 5, 6, 8, and 10 on Charles Rowland Drive. Exit 54B serves Terminals 1, 2, and 3 on Discovery Road and Christopher Columbus Drive.",
        },
        {
          q: "How long is the drive from Orlando International?",
          a: "The port says about 45 minutes by SR 528 east in ordinary traffic. Cruise Saturdays and rush hour take longer. Melbourne is a smaller airport to the south if your flights already use it.",
        },
        {
          q: "Do Cape Canaveral hotels have free cruise shuttles?",
          a: "Some run shuttles, some charge, and some only transport guests on a park-and-cruise package. Ask which terminals are served, the departure time, the bag limit, and whether there is a return ride. Do not assume free.",
        },
        {
          q: "Is Cocoa Beach close enough?",
          a: "Close enough for a beach night, not ideal if you want the shortest possible morning. It is a few miles south of the terminals. Leave extra time on Atlantic Avenue.",
        },
        {
          q: "Can I do Kennedy Space Center on embarkation day?",
          a: "You should not. The visitor complex is a half-day at minimum and sits inland of the port. Go the day before, then sleep in Cape Canaveral.",
        },
      ],
    },
  ],
};

export default port;
