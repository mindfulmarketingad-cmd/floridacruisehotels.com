import type { Port } from "@/content/types";

const port: Port = {
  slug: "port-tampa-bay",
  name: "Port Tampa Bay",
  shortName: "Tampa",
  city: "Tampa",
  lat: 27.9455,
  lng: -82.4442,
  mapLabel: "Port Tampa Bay Cruise Terminal 3, Channelside, Tampa",
  summary:
    "Cruise ships sail from the Channel District, next to Water Street hotels, the Florida Aquarium, and Sparkman Wharf.",
  airportCode: "TPA",
  airportName: "Tampa International Airport",
  driveSummary: "About 15 to 25 minutes from TPA to Channelside in ordinary traffic.",
  cruiseLines: [
    "Carnival Cruise Line",
    "Royal Caribbean",
    "Celebrity Cruises",
    "Margaritaville at Sea",
  ],
  terminals: [
    {
      name: "Cruise Terminal 2",
      address: "651 Channelside Drive, Tampa, FL 33602",
      notes: "Channel District, with Terminals 3 and 6.",
    },
    {
      name: "Cruise Terminal 3",
      address: "815 Channelside Drive, Tampa, FL 33602",
      notes:
        "The central terminal. The port says the parking garage is across the street from this building.",
    },
    {
      name: "Cruise Terminal 6",
      address: "1333 McKay Street, Tampa, FL 33602",
      notes:
        "Margaritaville at Sea uses Terminal 6. The port's address is 1333 McKay Street. Follow the line's boarding instructions for arrival windows.",
    },
  ],
  hotels: [
    {
      id: "edition-tampa",
      name: "The Tampa EDITION",
      address: "500 Channelside Drive, Tampa",
      area: "Channelside / Water Street",
      lat: 27.94379,
      lng: -82.4508698,
      tags: ["terminal", "luxury", "park"],
      note: "The closest stylish hotel to the cruise terminals, on Channelside Drive. Ask whether the garage will keep a car for the whole cruise. A one-night rate is not park-and-cruise.",
    },
    {
      id: "marriott-water",
      name: "Tampa Marriott Water Street",
      address: "505 Water Street, Tampa",
      area: "Water Street",
      lat: 27.9409148,
      lng: -82.4538716,
      tags: ["terminal", "luxury", "family", "park"],
      note: "Water Street Marriott, a short walk or ride from Channelside. Full-service and large enough for families. Confirm multi-day parking if the car is staying after you sail.",
    },
    {
      id: "jw-water",
      name: "JW Marriott Tampa Water Street",
      address: "510 Water Street, Tampa",
      area: "Water Street",
      lat: 27.9419057,
      lng: -82.453668,
      tags: ["terminal", "luxury", "park"],
      note: "The luxury hotel on Water Street, next to its Marriott sibling. Book it for the room, then use the port garage or a written hotel parking deal for the car.",
    },
    {
      id: "westin-tampa",
      name: "The Westin Tampa Waterside",
      address: "Harbour Island, Tampa",
      area: "Harbour Island",
      lat: 27.9384724,
      lng: -82.4548871,
      tags: ["terminal", "luxury", "family", "park"],
      note: "Harbour Island hotel just south of the cruise terminals. A longtime pre-cruise stay. The walk looks tempting on a map and is less fun with luggage, so plan a short ride if the party is loaded down.",
    },
    {
      id: "embassy-tampa",
      name: "Embassy Suites by Hilton Tampa Downtown Convention Center",
      address: "513 South Florida Avenue, Tampa",
      area: "Downtown",
      lat: 27.9422765,
      lng: -82.4550433,
      tags: ["family", "downtown", "park"],
      note: "Suites by the convention center, slightly inland from the waterfront hotels and still downtown. The extra room is the point. Ask about cruise-length parking before you treat it as park-and-cruise.",
    },
    {
      id: "le-meridien-tampa",
      name: "Le Méridien Tampa",
      address: "Downtown Tampa",
      area: "Downtown",
      lat: 27.950071,
      lng: -82.4574671,
      tags: ["downtown", "luxury"],
      note: "Downtown hotel a bit farther from Channelside than the Water Street pair. A good night if you want to walk Franklin Street or the Riverwalk and will rideshare to the terminal in the morning.",
    },
    {
      id: "courtyard-tampa",
      name: "Courtyard Tampa Downtown",
      address: "Downtown Tampa",
      area: "Downtown",
      lat: 27.951206,
      lng: -82.4609102,
      tags: ["downtown", "budget"],
      note: "A simpler downtown room when Water Street pricing is more than the night requires. You will want a short ride to Channelside with luggage rather than a long walk.",
    },
    {
      id: "residence-tampa",
      name: "Residence Inn Tampa Downtown",
      address: "Downtown Tampa",
      area: "Downtown",
      lat: 27.9515314,
      lng: -82.4610222,
      tags: ["downtown", "family", "budget"],
      note: "Extended-stay suites downtown, with a kitchen for a family breakfast before an early boarding window. Not on the water. Budget the rideshare.",
    },
    {
      id: "grand-hyatt-tpa",
      name: "Grand Hyatt Tampa Bay",
      address: "2900 Bayport Drive, Tampa",
      area: "Near the airport / Westshore",
      lat: 27.965209,
      lng: -82.5501194,
      tags: ["airport", "luxury"],
      note: "Bayfront hotel on the airport side of town, not in the Channel District. The right luxury room if you are flying into TPA and sailing the next day without needing downtown. The morning drive is the one you would have done anyway.",
    },
    {
      id: "hilton-tampa-dt",
      name: "Hilton Tampa Downtown",
      address: "Downtown Tampa",
      area: "Downtown",
      tags: ["downtown", "family"],
      note: "Downtown Hilton, inland from Channelside. Useful when you want a full-service flag and the Water Street hotels are sold out. Confirm the morning ride to Terminal 2, 3, or 6.",
    },
  ],
  restaurants: [
    {
      name: "Sparkman Wharf",
      area: "Channelside",
      note: "Food stalls beside the cruise terminals. The easiest dinner if you are staying on Water Street and do not want a project.",
    },
    {
      name: "Ulele",
      area: "Riverwalk, north of downtown",
      note: "A Tampa restaurant on the Riverwalk. Worth a reservation the night before if you are not boarding at dawn.",
    },
    {
      name: "Columbia Restaurant",
      area: "Ybor City",
      note: "The historic Cuban-Spanish restaurant in Ybor. A streetcar or a short ride from downtown. Go the evening you arrive, not the hour before the terminal opens.",
    },
    {
      name: "Oxford Exchange",
      area: "Downtown",
      note: "Bookstore, cafe, and restaurant in a downtown building. A calm lunch if you have the afternoon.",
    },
    {
      name: "Bern's Steak House",
      area: "South Tampa",
      note: "The famous one. Book ahead and do not put it on embarkation day. It is a night, not a prelude to a gangway.",
    },
    {
      name: "Armature Works",
      area: "Heights",
      note: "Food hall in the Heights, across the river. A good casual dinner if you have a car or a rideshare and an unhurried evening.",
    },
  ],
  activities: [
    {
      name: "The Florida Aquarium",
      area: "Channelside, next to the terminals",
      note: "The activity that does not require a commute. It sits beside the cruise terminals. Easy with children the afternoon before.",
    },
    {
      name: "Riverwalk",
      area: "Downtown waterfront",
      note: "A flat walk from Channelside toward downtown. Do it without luggage.",
    },
    {
      name: "Ybor City",
      area: "East of downtown",
      note: "Cigars, Columbia, and brick streets. The TECO streetcar connects it with Channelside when you are not hauling suitcases.",
    },
    {
      name: "Busch Gardens",
      area: "North Tampa",
      note: "A full theme-park day in the wrong direction for embarkation morning. Only if you have a separate day and will sleep downtown afterward.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "Port Tampa Bay hotels for cruise night",
      description:
        "Where to stay before a Port Tampa Bay cruise: Water Street, Channelside, and downtown hotels beside Terminals 2, 3, and 6.",
      h1: "Port Tampa Bay hotels for the night before your cruise",
      kicker: "Channelside cruise terminals",
      intro: [
        "Port Tampa Bay's cruise ships use three terminals in the Channel District. Terminal 2 is at 651 Channelside Drive, Terminal 3 is at 815 Channelside Drive, and Terminal 6 is at 1333 McKay Street. The port says its garage sits across from Terminal 3. Margaritaville at Sea uses Terminal 6. Carnival is the port's mainline homeport customer, with Royal Caribbean and Celebrity also on the schedule.",
        "This is one of the Florida ports where the good hotels are actually next to the ships. The Tampa EDITION is on Channelside Drive. Tampa Marriott Water Street and JW Marriott Tampa Water Street are a few blocks west. The Westin is on Harbour Island. You can see the aquarium and Sparkman Wharf without crossing the city. Tampa International is about 15 to 25 minutes away in ordinary traffic.",
      ],
      sections: [
        {
          heading: "Three terminals, one neighborhood",
          paragraphs: [
            "Do not treat Terminal 6 as the same curb as Terminal 3. McKay Street and Channelside Drive are close and still different pins. Set the GPS from the boarding pass. Downtown hotels such as Embassy Suites, Le Méridien, the Courtyard, and the Residence Inn are a short ride rather than a walk with bags.",
          ],
          links: [
            { href: "/port-tampa-bay/channelside-and-water-street-hotels", label: "Water Street and Channelside" },
            { href: "/port-tampa-bay/hotels-near-the-terminals", label: "Hotels by terminal" },
            { href: "/port-tampa-bay/cruise-lines-and-terminals", label: "Lines and terminal addresses" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Hotels closest to the terminals",
      hotelIntro: "Water Street, Channelside, and Harbour Island. Confirm parking if the car stays for the cruise.",
      showMap: true,
      faqs: [
        {
          q: "How far is Tampa airport from the cruise port?",
          a: "Tampa International is typically 15 to 25 minutes from Channelside without heavy traffic. The drive is straightforward compared with Port Canaveral's toll-road morning.",
        },
        {
          q: "Can I walk to the ship?",
          a: "From the EDITION, the Water Street hotels, or the Westin, you are close. With luggage, a short ride is still the sane choice, especially to Terminal 6 on McKay Street.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "Port Tampa Bay park-and-cruise hotels",
      description:
        "Park-and-cruise at Port Tampa Bay means a downtown garage that agrees to keep the car. What to confirm, and when the port garage is simpler.",
      h1: "Park-and-cruise hotels at Port Tampa Bay",
      kicker: "A written yes, or use the port garage",
      intro: [
        "Tampa's cruise parking garage is part of the port, across from Terminal 3, and Terminal 6 has its own parking instructions, including prepaid options the line points passengers toward. That is the simple contract. A hotel park-and-cruise offer is only better if you already wanted the room and the hotel will keep the car through debarkation day.",
        "Water Street and Harbour Island garages are real garages. They are not automatically cruise lots. Ask for the number of days, the daily total, the height limit, and whether you can get the car if the ship is late. If the hotel talks about overnight parking for registered guests, you do not have a cruise package.",
      ],
      sections: [
        {
          heading: "Who this is for",
          paragraphs: [
            "Drivers coming down I-75 who want one night in Tampa and no airport rental. Fly-in passengers usually should not add a car just to store it. Grand Hyatt Tampa Bay is the airport-side hotel if the flight, not the Channelside dinner, is the constraint.",
          ],
          links: [
            { href: "/port-tampa-bay/cruise-parking", label: "Port garage details" },
            { href: "/guides/park-and-cruise-explained", label: "What the package should include" },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "Hotels to ask about multi-day parking",
      hotelIntro: "Close to the terminals. The parking promise still has to be explicit.",
      showMap: true,
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "Port Tampa Bay hotels and shuttles",
      description:
        "Why most Port Tampa Bay hotel guests rideshare or walk a short hop instead of relying on a cruise shuttle.",
      h1: "Getting from a Tampa hotel to the cruise terminal",
      kicker: "The distance is the amenity",
      intro: [
        "Channelside is close enough that a dedicated cruise shuttle is less important than it is at JAXPORT or even Port Canaveral. From the EDITION, the two Water Street Marriotts, or the Westin, you are in the terminal neighborhood. A rideshare is a few minutes. A walk is possible for a light packer and a bad idea for a family with four roller bags.",
        "If a hotel sells a shuttle, ask whether it serves Terminal 6 as well as Terminal 3. Margaritaville passengers using McKay Street should not assume a Channelside loop includes them. Downtown hotels farther up Florida Avenue should assume a rideshare unless a schedule says otherwise.",
      ],
      sections: [
        {
          heading: "Airport hotels",
          paragraphs: [
            "From Westshore or the Grand Hyatt, you need a car or a transfer in the morning. That ride is the same trip as coming from TPA. Book it the night before if your party needs more than a standard car.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Hotels close enough to skip a long shuttle",
      hotelIntro: "Proximity, not a promised van. Confirm any hotel transfer yourself.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-terminals",
      nav: "Near the terminals",
      title: "Hotels near Port Tampa Bay terminals",
      description:
        "The hotels closest to Port Tampa Bay Cruise Terminals 2, 3, and 6 in the Channel District and on Water Street.",
      h1: "Hotels near the Tampa cruise terminals",
      kicker: "Channelside and Water Street",
      intro: [
        "The Tampa EDITION at 500 Channelside Drive is the hotel that shares the cruise neighborhood most literally. Tampa Marriott Water Street and JW Marriott Tampa Water Street are on Water Street, a few blocks inland and still in the same district. The Westin Tampa Waterside is on Harbour Island, just south. The Florida Aquarium and Sparkman Wharf are the landmarks you will actually see.",
        "Terminal 6 on McKay Street is the one to separate. It is in the Channel District and it is not the front door of the EDITION. If your documents say Terminal 6, use 1333 McKay Street as the pin. Everyone else should still confirm Terminal 2 versus Terminal 3, because the garage the port describes is tied to Terminal 3.",
      ],
      sections: [
        {
          heading: "Slightly farther, still downtown",
          paragraphs: [
            "Embassy Suites, Hilton Tampa Downtown, Le Méridien, Courtyard, and Residence Inn are downtown hotels rather than terminal hotels. They are the right call when the waterfront three are full or you want a suite and a kitchen. Add a short morning ride.",
          ],
          links: [
            { href: "/port-tampa-bay/channelside-and-water-street-hotels", label: "The waterfront short list" },
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Closest hotels",
      hotelIntro: "Channel District and Harbour Island.",
      showMap: true,
    },
    {
      slug: "channelside-and-water-street-hotels",
      nav: "Channelside",
      title: "Channelside and Water Street cruise hotels",
      description:
        "Channelside and Water Street hotels for a Tampa cruise, including the EDITION, both Water Street Marriotts, and the Westin.",
      h1: "Channelside and Water Street hotels",
      kicker: "The neighborhood the ships use",
      intro: [
        "Water Street is Tampa's newer downtown waterfront, and it happens to end at the cruise terminals. Staying here means Sparkman Wharf for dinner, the aquarium if you have children, and a short morning. The EDITION is the design hotel on Channelside. The Marriott and the JW Marriott are the pair on Water Street itself. The Westin has been the Harbour Island choice for longer than Water Street has looked like this.",
        "You do not need a car inside this neighborhood. You might still want the port garage if you drove to Tampa and the hotel will not store the car. Walk the Riverwalk in the evening. Save Ybor for a streetcar ride before you are responsible for luggage.",
      ],
      sections: [
        {
          heading: "If the waterfront is sold out",
          paragraphs: [
            "Step inland to Embassy Suites or the Residence Inn rather than leaping to the airport. You keep the downtown dinner and add five or ten minutes in the morning. The airport hotel is for flight timing, not for a Channelside weekend.",
          ],
        },
      ],
      hotelTags: ["terminal"],
      hotelTitle: "Waterfront hotels",
      hotelIntro: "The short list for a Tampa embarkation.",
      showMap: true,
      map: { lat: 27.9412, lng: -82.4525, label: "Channelside and Water Street, Tampa", zoom: 14 },
    },
    {
      slug: "hotels-near-tampa-airport",
      nav: "Tampa airport",
      title: "Tampa airport hotels before a cruise",
      description:
        "When a Tampa International hotel makes sense before Port Tampa Bay, and when you should continue to Channelside.",
      h1: "Hotels near Tampa International before a cruise",
      kicker: "TPA is close. Downtown is closer to the ship.",
      intro: [
        "Tampa International is a calm airport and a short drive from the cruise terminals, often 15 to 25 minutes. An airport hotel, including Grand Hyatt Tampa Bay on Bayport Drive, is the right night when you land late or fly out early the day after you return. It is a voluntary extra drive if you land at lunch and want the city.",
        "Channelside and Water Street are where you should sleep if the cruise is the reason for the trip and you have an evening. You will eat better, and embarkation will not start with a highway. Westshore business hotels exist for conferences. They are fine and they are not the port.",
      ],
      sections: [
        {
          heading: "Rental cars",
          paragraphs: [
            "Skip the car if the itinerary is airport, hotel, ship. Book a transfer or rideshare twice. Take the car if you are also driving to Clearwater or St. Petersburg for a day, and then decide whether the car sleeps at the port garage or at a hotel that agreed to it.",
          ],
          links: [
            { href: "/port-tampa-bay/channelside-and-water-street-hotels", label: "Continue downtown" },
          ],
        },
      ],
      hotelTags: ["airport"],
      hotelTitle: "Airport-side",
      hotelIntro: "Grand Hyatt Tampa Bay is the named hotel on this side of town. The map is centered on the airport.",
      showMap: true,
      map: { lat: 27.9755, lng: -82.5332, label: "Tampa International Airport", zoom: 12 },
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near Port Tampa Bay",
      description:
        "Lower-cost downtown hotels before a Tampa cruise, and why a cheap room across town costs more on sailing morning.",
      h1: "Budget hotels near Port Tampa Bay",
      kicker: "Downtown, not the interstate",
      intro: [
        "The money-saving Tampa cruise hotel is a downtown limited-service room, not a bargain by the airport or in Brandon. Courtyard Tampa Downtown and Residence Inn Tampa Downtown keep you in the city. You give up the Water Street lobby and you keep a short ride to the terminal. Embassy Suites is the step up when the suite matters more than the rate.",
        "Water Street pricing climbs when a ship is full. If the JW Marriott is out of range, step downtown before you step out to the suburbs. A suburban rate that requires a 30-minute rideshare with luggage is not the cheaper night.",
      ],
      sections: [
        {
          heading: "Parking can erase the discount",
          paragraphs: [
            "Ask the parking question first. A low room rate plus a downtown garage that bills every cruise day can pass the port's own parking price in the wrong direction. Compare the totals.",
          ],
        },
      ],
      hotelTags: ["budget"],
      hotelTitle: "Simpler downtown hotels",
      hotelIntro: "Still in Tampa proper. Confirm the ride and the parking.",
      showMap: true,
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Luxury hotels near Port Tampa Bay",
      description:
        "Luxury hotels for a Port Tampa Bay cruise: the EDITION, JW Marriott Water Street, the Westin, and Grand Hyatt near the airport.",
      h1: "Luxury hotels near the Tampa cruise port",
      kicker: "Water Street or the bay by the airport",
      intro: [
        "JW Marriott Tampa Water Street and The Tampa EDITION are the luxury nights that also sit near the ships. The Westin Tampa Waterside is the Harbour Island classic. Le Méridien is the downtown hotel if you want something polished a few blocks off the water. Grand Hyatt Tampa Bay is the luxury room for people whose schedule is ruled by TPA.",
        "Choose Water Street when embarkation matters. Choose the Grand Hyatt when the flight lands at 11 p.m. Do not book Busch Gardens as the evening activity either way.",
      ],
      sections: [
        {
          heading: "What you are paying for",
          paragraphs: [
            "The room and the neighborhood. Not a private entrance to Terminal 3. You will still use the port's roads in the morning with everyone else.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "Upscale hotels",
      hotelIntro: "Waterfront first. Airport bay hotel if the flight decides.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels near Port Tampa Bay",
      description:
        "Family hotels before a Tampa cruise, with space for bags and a short path to the Florida Aquarium and the terminals.",
      h1: "Family hotels near Port Tampa Bay",
      kicker: "Suites, or a big Water Street room",
      intro: [
        "Tampa Marriott Water Street and the Westin have the scale families need. Embassy Suites and Residence Inn Downtown have the separate sleeping space and, at the Residence Inn, a kitchen. The aquarium next to the terminals is the easy afternoon with children. Sparkman Wharf feeds everyone without a long sit-down meal.",
        "If the boarding window is early, stay near Channelside so breakfast is boring and close. A suite in a distant suburb looks practical until you are loading the car at 6 a.m. to cross town.",
      ],
      sections: [
        {
          heading: "Terminal 6 families",
          paragraphs: [
            "Margaritaville at Sea passengers should put McKay Street in the plan, not only Channelside. Ask the hotel or the driver for Terminal 6 specifically. The line assigns arrival windows. Being early is not the same as being in the right lane.",
          ],
          links: [
            { href: "/cruise-lines/margaritaville-at-sea", label: "Margaritaville at Sea ports" },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Hotels that fit a family",
      hotelIntro: "Larger rooms and suites. Confirm bed counts.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "Port Tampa Bay cruise parking guide",
      description:
        "Port Tampa Bay parking at Terminal 3 and Terminal 6, and how it compares with leaving the car at a Water Street hotel.",
      h1: "Port Tampa Bay cruise parking",
      kicker: "Garage across from Terminal 3",
      intro: [
        "The port says the cruise parking garage is across the street from Terminal 3 at 815 Channelside Drive, and that signs on site direct you. Terminal 2 is at 651 Channelside Drive. Terminal 6, used by Margaritaville at Sea, is at 1333 McKay Street, and that sailing has its own parking notes, including prepaid self-parking for closer spaces. Use the guide for the terminal on your documents. Do not park at Terminal 3 and walk to a ship that is at Terminal 6 unless the port tells you that works that day.",
        "Hotel parking is attractive because the hotels are so close. It is only attractive if the number of days is agreed. Otherwise pay the port, sleep in the hotel, and pick the car up at the garage when you get off the ship.",
      ],
      sections: [
        {
          heading: "Compare like with like",
          paragraphs: [
            "Port daily rate times days away, versus hotel package minus the room you wanted anyway. Include return day if it is billed. Height limits apply in garages. A cargo box is the usual surprise.",
          ],
          links: [
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "Port lot versus hotel lot" },
          ],
        },
      ],
      showMap: true,
      faqs: [
        {
          q: "Where is the main cruise garage?",
          a: "The port directs drivers to the garage across from Cruise Terminal 3, 815 Channelside Drive. Terminal 6 parking is a separate set of instructions.",
        },
      ],
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to Port Tampa Bay cruise terminals",
      description:
        "Drive or rideshare to Port Tampa Bay from TPA or downtown, with separate pins for Channelside and Terminal 6 on McKay Street.",
      h1: "Getting to Port Tampa Bay",
      kicker: "Channelside Drive or McKay Street",
      intro: [
        "From Tampa International, the usual drive is toward downtown on I-275 or via the Selmon Expressway, then into the Channel District. In ordinary traffic it is about 15 to 25 minutes. Use 815 Channelside Drive for Terminal 3, 651 Channelside Drive for Terminal 2, and 1333 McKay Street for Terminal 6. Those are the port's addresses.",
        "From a Water Street hotel, leave time for a short ride rather than assuming you will walk it with bags. From St. Petersburg or Clearwater, this is a bay-crossing drive. Do it the night before if you can. Weekend cruise traffic and downtown events change the Selmon and I-275 equally, just in different places.",
      ],
      sections: [
        {
          heading: "Without a car",
          paragraphs: [
            "Rideshare from TPA is a standard move. From downtown, the same. The streetcar is for Ybor and the Riverwalk when you are unpacked, not for embarkation. Tell any driver the terminal number. Pickup on return is easier if you name the terminal before the ship docks.",
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a Tampa cruise",
      description:
        "The Florida Aquarium, Riverwalk, Ybor City, and why Busch Gardens does not belong on embarkation morning in Tampa.",
      h1: "Things to do before a Port Tampa Bay cruise",
      kicker: "Stay in the Channel District",
      intro: [
        "The kind pre-cruise day in Tampa is already next to the hotel. The Florida Aquarium is beside the terminals. Sparkman Wharf is dinner. The Riverwalk connects the waterfront without a tour bus. Ybor City and Columbia Restaurant are a streetcar ride when you have the afternoon and not when you are due at McKay Street.",
        "Busch Gardens is a full day north of downtown. It is a fine Tampa day and a bad embarkation day. If you go, sleep downtown afterward, not at the park, unless you enjoy starting the cruise morning on the interstate.",
      ],
      sections: [
        {
          heading: "With children",
          paragraphs: [
            "Aquarium first. Riverwalk second. A late dinner reservation third, only if boarding is not early. The port neighborhood does not require a schedule more complicated than that.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Tampa tours and the aquarium",
          path: "/Tampa/d666",
          detail: "Aquarium tickets and short bay cruises fit. A theme park does not fit the morning you sail.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near Port Tampa Bay",
      description:
        "Where to eat near Tampa's cruise terminals: Sparkman Wharf, Ulele, Columbia in Ybor, and dinners that will not wreck embarkation.",
      h1: "Restaurants near the Tampa cruise port",
      kicker: "Eat in Channelside or one ride away",
      intro: [
        "Sparkman Wharf is the default because it is next to the terminals and nobody has to commit to a two-hour meal. Ulele, on the Riverwalk, is the reservation if you want a Tampa restaurant and an unhurried night. Columbia in Ybor is the historic one, best on the day you arrive. Oxford Exchange is the downtown lunch. Bern's is a destination dinner that needs its own evening, not a slot before a 7 a.m. alarm.",
        "Armature Works in the Heights is the casual food-hall alternative if Channelside is crowded with other passengers doing the same thing you are doing. Go early. Cruise weekends are not quiet in this neighborhood.",
      ],
      sections: [
        {
          heading: "Morning",
          paragraphs: [
            "Hotel breakfast. Channelside is not a place to hunt for coffee while the terminal opens. If the hotel breakfast is grim, you will have learned that the night before, not at 6:30.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "Port Tampa Bay cruise lines and terminals",
      description:
        "Terminal addresses for Port Tampa Bay, including Terminal 6 for Margaritaville at Sea, and the lines that sail from Channelside.",
      h1: "Cruise lines and terminals at Port Tampa Bay",
      kicker: "Three addresses",
      intro: [
        "Port Tampa Bay publishes three cruise terminals, all in the Channel District. Terminal 2 is 651 Channelside Drive. Terminal 3 is 815 Channelside Drive, and the garage the port describes is across from it. Terminal 6 is 1333 McKay Street. Carnival is the port's primary year-round cruise line. Royal Caribbean and Celebrity sail from Tampa as well. Margaritaville at Sea uses Terminal 6 and tells passengers to follow an assigned arrival window.",
        "The hotels on Water Street and Channelside work for all three terminals, with Terminal 6 as its own pin. Do not follow a sign for the aquarium and assume you are at the right berth. The aquarium is the landmark next door, not the terminal.",
      ],
      sections: [
        {
          heading: "Read next",
          paragraphs: ["Line pages point back here and to the hotel cluster that matches the way that line uses Florida."],
          links: [
            { href: "/cruise-lines/carnival", label: "Carnival" },
            { href: "/cruise-lines/margaritaville-at-sea", label: "Margaritaville at Sea" },
            { href: "/cruise-lines/royal-caribbean", label: "Royal Caribbean" },
            { href: "/cruise-lines/celebrity", label: "Celebrity" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "Port Tampa Bay cruise hotel FAQ",
      description:
        "FAQ on Tampa cruise hotels, the airport drive, Terminal 6 versus Terminal 3, parking, and whether you can walk to the ship.",
      h1: "Port Tampa Bay hotel FAQ",
      kicker: "Channelside questions",
      intro: [
        "Tampa is the Florida cruise port where the hotel decision is mostly which downtown waterfront building, not which city. These are the exceptions.",
      ],
      sections: [
        {
          heading: "Related guides",
          paragraphs: ["Parking and the night-before list sit one click away."],
          links: [
            { href: "/port-tampa-bay/cruise-parking", label: "Parking" },
            { href: "/guides/night-before-cruise-checklist", label: "Night-before checklist" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "What is the closest hotel to the Tampa cruise port?",
          a: "The Tampa EDITION on Channelside Drive, the Tampa Marriott and JW Marriott on Water Street, and The Westin Tampa Waterside on Harbour Island. Use the terminal address on your documents for the last few minutes.",
        },
        {
          q: "Where is Terminal 6?",
          a: "1333 McKay Street, according to Port Tampa Bay. Margaritaville at Sea sails from Terminal 6. It is in the Channel District and it is not the same curb as Terminal 3.",
        },
        {
          q: "How long from Tampa airport?",
          a: "Often 15 to 25 minutes to Channelside. An airport hotel is for a late flight, not because the port is far.",
        },
        {
          q: "Does the port have a parking garage?",
          a: "Yes. The port points drivers to the garage across from Terminal 3 at 815 Channelside Drive. Terminal 6 has separate parking instructions. Confirm the current rate.",
        },
        {
          q: "Is Busch Gardens a good idea the day I sail?",
          a: "No. It is a full day north of downtown. Go only if you have another day, and sleep near Channelside afterward.",
        },
      ],
    },
  ],
};

export default port;
