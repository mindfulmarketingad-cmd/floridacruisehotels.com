import type { Port } from "@/content/types";

const port: Port = {
  slug: "jaxport",
  name: "JAXPORT",
  shortName: "JAXPORT",
  city: "Jacksonville",
  lat: 30.4071,
  lng: -81.5763,
  mapLabel: "JAXPORT Cruise Terminal, 9810 August Drive, Jacksonville",
  summary:
    "A single cruise terminal off Heckscher Drive. Carnival sails year-round. The hotels are downtown, at the beach, or by the airport, not at the gate.",
  airportCode: "JAX",
  airportName: "Jacksonville International Airport",
  driveSummary:
    "The terminal is off Heckscher Drive near I-295. Downtown and the airport are each typically 20 to 35 minutes, depending on traffic.",
  cruiseLines: ["Carnival Cruise Line", "Norwegian Cruise Line"],
  terminals: [
    {
      name: "JAXPORT Cruise Terminal",
      address: "9810 August Drive, Jacksonville, FL 32226",
      notes:
        "The port's only cruise terminal, off Heckscher Drive near I-295 in northeast Jacksonville. Carnival sails year-round. Norwegian has offered seasonal Bahamas service. Parking is on the terminal property.",
    },
  ],
  hotels: [
    {
      id: "hyatt-jax",
      name: "Hyatt Regency Jacksonville Riverfront",
      address: "225 East Coastline Drive, Jacksonville",
      area: "Downtown riverfront",
      lat: 30.3243709,
      lng: -81.6559505,
      tags: ["downtown", "luxury", "park"],
      note: "The downtown riverfront hotel most cruise passengers recognize. You are a drive from August Drive, not a shuttle hop across the street. Ask before you assume the garage will hold a car for a four- or five-night Bahamas cruise.",
    },
    {
      id: "marriott-jax",
      name: "Marriott Jacksonville Downtown",
      address: "245 Water Street, Jacksonville",
      area: "Downtown",
      lat: 30.3259375,
      lng: -81.6619579,
      tags: ["downtown", "family", "park"],
      note: "Downtown Marriott on Water Street. A full-service alternative to the Hyatt if you want to walk the riverfront the night before. The terminal is in a different part of the city. Budget the morning drive.",
    },
    {
      id: "doubletree-jax",
      name: "DoubleTree by Hilton Jacksonville Riverfront",
      address: "1201 Riverplace Boulevard, Jacksonville",
      area: "Southbank",
      lat: 30.3201116,
      lng: -81.6579716,
      tags: ["downtown", "family"],
      note: "Southbank riverfront hotel, across the river from downtown. Pleasant for a night in the city. Same embarkation math as the other downtown hotels: a real drive to Heckscher Drive.",
    },
    {
      id: "hgi-jax-airport",
      name: "Hilton Garden Inn Jacksonville Airport",
      address: "Jacksonville International Airport area",
      area: "Airport",
      lat: 30.4816744,
      lng: -81.6508566,
      tags: ["airport", "budget"],
      note: "Airport hotel for a late flight or an early flight home. The cruise terminal is northeast of downtown, so the airport is not a terrible starting point. It is still a drive, and there is nothing to do at the gate the night before.",
    },
    {
      id: "fairfield-jax-airport",
      name: "Fairfield Inn & Suites Jacksonville Airport",
      address: "Jacksonville International Airport area",
      area: "Airport",
      lat: 30.4817995,
      lng: -81.6519834,
      tags: ["airport", "budget", "family"],
      note: "A simpler airport suite hotel next to the same cluster as the Hilton Garden Inn. Practical, not scenic. Confirm a morning rideshare will pick up at that specific hotel, not at the terminal curb only.",
    },
    {
      id: "hampton-jax-beach",
      name: "Hampton Inn Jacksonville Beach Oceanfront",
      address: "Jacksonville Beach",
      area: "Jacksonville Beach",
      lat: 30.302903,
      lng: -81.391849,
      tags: ["beach", "budget"],
      note: "Oceanfront limited-service hotel in Jacksonville Beach. A beach night if you have a car and will drive to the terminal in the morning. The beach is east. The cruise terminal is north. They are not the same trip.",
    },
    {
      id: "one-ocean",
      name: "One Ocean Resort & Spa",
      address: "Atlantic Beach",
      area: "Atlantic Beach",
      tags: ["beach", "luxury"],
      note: "The nicer beach resort in Atlantic Beach. Book it if the ocean is the point of the extra night. Do not book it for a short ride to the ship. Give the morning more time than a downtown departure.",
    },
  ],
  restaurants: [
    {
      name: "Singleton's Seafood Shack",
      area: "Mayport",
      note: "A long-running seafood shack in Mayport, which is the part of town nearest the cruise terminal's side of the river. The right casual meal if you are already northeast.",
    },
    {
      name: "BB's",
      area: "Downtown",
      note: "A downtown breakfast room. Useful if you are staying on the river and the boarding window allows a sit-down morning. If it does not, use the hotel.",
    },
    {
      name: "Orsay",
      area: "San Marco",
      note: "A neighborhood restaurant south of downtown. A good dinner the night you arrive if you want to leave the cruise terminal out of the evening.",
    },
    {
      name: "Maple Street Biscuit Company",
      area: "Several Jacksonville locations",
      note: "A reliable breakfast if you want something more than a lobby spread and your boarding window is not extremely early.",
    },
    {
      name: "Cowford Chophouse",
      area: "Downtown",
      note: "A downtown steakhouse for a slower night. Reserve. Do not put it between you and an early Heckscher Drive departure.",
    },
    {
      name: "Poe's Tavern",
      area: "Atlantic Beach",
      note: "The casual beach burger if you stayed in Atlantic Beach or Jacksonville Beach. Not a detour from a downtown hotel on sailing eve.",
    },
  ],
  activities: [
    {
      name: "Jacksonville Beach or Atlantic Beach",
      area: "The beaches",
      note: "The best use of a free afternoon if you have a car. Go the day before, not on the way to the terminal.",
    },
    {
      name: "Downtown riverfront",
      area: "Northbank and Southbank",
      note: "A walk by the Hyatt and across to the Southbank if you are staying downtown. Friendship Fountain is the photo that does not require a ticket.",
    },
    {
      name: "Mayport",
      area: "Near the mouth of the river",
      note: "Ferry, shrimp boats, and Singleton's. Geographically the closest 'day out' to the cruise terminal, and still not a terminal attraction.",
    },
    {
      name: "Kathryn Abbey Hanna Park",
      area: "Between the beaches and Mayport",
      note: "Beach and woods if you want a swim without a boardwalk. Give yourself time to get back and clean up.",
    },
  ],
  pages: [
    {
      slug: "",
      nav: "Overview",
      title: "JAXPORT hotels for cruise night",
      description:
        "Where to stay before a JAXPORT cruise: downtown, the beaches, or the airport. The terminal at 9810 August Drive is not a hotel district.",
      h1: "JAXPORT hotels for the night before your cruise",
      kicker: "Jacksonville cruise terminal",
      intro: [
        "JAXPORT's cruise terminal is a single building at 9810 August Drive, off Heckscher Drive near I-295 in northeast Jacksonville. Carnival sails from it year-round, mostly short Bahamas trips. Norwegian has offered seasonal service. The port owns the terminal and runs a fenced parking area beside it. There is not a row of hotels at the gate. The neighborhood is industrial on purpose.",
        "You pick a hotel for the night you want, then you drive or ride to August Drive in the morning. Downtown riverfront hotels are the city night. Jacksonville Beach and Atlantic Beach are the ocean night. Airport hotels are the late-flight night. All three are typically 20 to 35 minutes from the terminal, and the route is not interchangeable with a pin that says JAXPORT and lands on a cargo gate. Use 9810 August Drive.",
      ],
      sections: [
        {
          heading: "Choose the night, then the ride",
          paragraphs: [
            "If you want to walk to dinner, stay downtown at the Hyatt Regency, the Marriott on Water Street, or the DoubleTree on the Southbank. If you want the Atlantic, stay at the beach and drive up in the morning. If the plane lands late at Jacksonville International, stay there and make the terminal the first stop of the day.",
          ],
          links: [
            { href: "/jaxport/downtown-jacksonville-hotels", label: "Downtown hotels" },
            { href: "/jaxport/jacksonville-beach-hotels", label: "Beach hotels" },
            { href: "/jaxport/hotels-near-jacksonville-airport", label: "Airport hotels" },
          ],
        },
      ],
      hotelTags: ["downtown"],
      hotelTitle: "Downtown hotels cruise passengers actually use",
      hotelIntro:
        "These are a drive from the terminal. That is normal here. Confirm any parking package before you leave the car downtown for the cruise.",
      showMap: true,
      faqs: [
        {
          q: "Is there a hotel at the JAXPORT cruise terminal?",
          a: "No. The terminal is at 9810 August Drive in an industrial area off Heckscher Drive. Plan a downtown, beach, or airport hotel and a morning ride.",
        },
        {
          q: "Which cruise line sails from Jacksonville?",
          a: "Carnival offers year-round Bahamas cruises. JAXPORT says Norwegian has offered seasonal service. Confirm the ship on your documents.",
        },
      ],
    },
    {
      slug: "park-and-cruise-hotels",
      nav: "Park and cruise",
      title: "JAXPORT park-and-cruise hotels",
      description:
        "Park-and-cruise in Jacksonville means a hotel that will keep the car, or the terminal lot at 9810 August Drive. How to choose.",
      h1: "Park-and-cruise at JAXPORT",
      kicker: "The terminal lot is the straightforward one",
      intro: [
        "JAXPORT's own parking sits beside the cruise terminal, fenced and on port property. For a short Bahamas cruise, that is often the cleanest place to leave a car you drove to Jacksonville. You sleep somewhere else, ride to August Drive, and the car is waiting when you get back.",
        "A hotel park-and-cruise package only wins if the downtown, beach, or airport hotel states the number of days, the height limit, and how you get back to that lot after debarkation. Downtown garages are not cruise garages by default. Beach hotels are a long way from the car if the shuttle situation is vague. Get it in writing or use the port lot.",
      ],
      sections: [
        {
          heading: "A sensible split",
          paragraphs: [
            "Drive to the hotel the night before. In the morning, either move the car to the terminal lot if you did not buy multi-day hotel parking, or leave it and take the ride the hotel actually offers. Do not invent a third option in an unmarked lot near Heckscher Drive.",
          ],
          links: [
            { href: "/jaxport/cruise-parking", label: "Terminal parking" },
            { href: "/guides/park-and-cruise-explained", label: "What to confirm in a package" },
          ],
        },
      ],
      hotelTags: ["park"],
      hotelTitle: "Downtown hotels to ask",
      hotelIntro: "Ask. The port lot does not require the hotel to cooperate.",
      showMap: true,
    },
    {
      slug: "hotels-with-cruise-shuttle",
      nav: "Cruise shuttles",
      title: "JAXPORT hotels with cruise shuttles",
      description:
        "Shuttle reality at JAXPORT: the terminal is not next to hotels, so confirm the ride or plan a car to 9810 August Drive.",
      h1: "Hotels with a ride to the JAXPORT terminal",
      kicker: "Assume nothing, then ask",
      intro: [
        "Because the cruise terminal is isolated, a shuttle is either a real product or a rumor. Downtown hotels, beach hotels, and airport hotels have all, at times, pointed guests toward scheduled rides, taxis, or rideshare. The distance makes the question worth asking, and it makes a vague answer useless.",
        "If you book around a shuttle, you need the pickup time, the return pickup at 9810 August Drive, the price per person, and what happens if the ship is late. If the hotel cannot answer, schedule a rideshare or drive yourself and park at the terminal. August Drive is not a place you want to be negotiating transportation after the ship has docked.",
      ],
      sections: [
        {
          heading: "Rideshare works",
          paragraphs: [
            "From downtown or the airport, a rideshare to the terminal address is a normal plan. From the beach, it is a longer and more expensive one. Name the cruise terminal, not JAXPORT in general, because the port's cargo gates are not your berth.",
          ],
        },
      ],
      hotelTags: ["downtown"],
      hotelTitle: "Downtown hotels where you should ask",
      hotelIntro: "A listing is not a shuttle schedule. Confirm the ride for your sailing date.",
      showMap: true,
    },
    {
      slug: "hotels-near-the-cruise-terminal",
      nav: "Near the terminal",
      title: "Hotels near the JAXPORT cruise terminal",
      description:
        "What 'near the JAXPORT terminal' really means: a drive from downtown, the airport, or the beaches to 9810 August Drive.",
      h1: "Hotels near the JAXPORT cruise terminal",
      kicker: "Near is a drive",
      intro: [
        "There is no hotel strip on August Drive. The closest useful choices are geographic, not walkable. Downtown is southwest, typically something like 20 to 30 minutes. Jacksonville International is northwest, often a similar range. Jacksonville Beach is southeast and can take longer, especially if you cross town at the wrong hour.",
        "Treat any hotel that markets itself as minutes from JAXPORT with the terminal address in your own map. Minutes from a cargo entrance or from a downtown billboard is not minutes from 9810 August Drive. Carnival passengers should still arrive inside the boarding window the line assigns, not whenever the map looks short.",
      ],
      sections: [
        {
          heading: "Where to stay instead of hunting a closer pin",
          paragraphs: [
            "Pick downtown if you want dinner and a river. Pick the airport if the flight is the constraint. Pick the beach if you want the Atlantic and you have a car. Then put August Drive in the phone the night before.",
          ],
          links: [
            { href: "/jaxport/downtown-jacksonville-hotels", label: "Downtown" },
            { href: "/jaxport/jacksonville-beach-hotels", label: "Beaches" },
            { href: "/jaxport/getting-to-the-port", label: "The drive itself" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "carnival-cruise-hotels",
      nav: "Carnival",
      title: "Carnival Cruise Port Jacksonville: Hotels, Address, Parking",
      description:
        "Carnival sails from JAXPORT's only cruise terminal, 9810 August Drive. The address, the $17 daily lot, the airport ride, and where Carnival passengers sleep the night before.",
      h1: "Carnival cruise port in Jacksonville: hotels, address, and parking",
      kicker: "Carnival at JAXPORT",
      updated: "2026-12-13",
      intro: [
        "Carnival sails from the JAXPORT Cruise Terminal at 9810 August Drive, Jacksonville, FL 32226. JAXPORT says Carnival offers year-round four- and five-day cruises to the Bahamas from this terminal, and Carnival's own itinerary pages list Carnival Elation on Bahamas sailings from Jacksonville. Ships and itineraries change, so check the ship name on your booking.",
        "There is only one cruise terminal, so a Carnival passenger never has to pick a terminal number here. There is also no hotel at the gate. You sleep downtown, at the beaches, or near the airport, then drive or ride to August Drive in the morning. Below are the address, the parking rate, the airport ride, and the hotels that fit each plan.",
      ],
      sections: [
        {
          heading: "The Carnival terminal at a glance",
          paragraphs: [
            "Everything in this table comes from JAXPORT's own cruise pages, read on December 13, 2026.",
          ],
          table: {
            caption: "JAXPORT Cruise Terminal facts for Carnival passengers, read December 13, 2026",
            headers: ["Item", "Details"],
            rows: [
              ["Address", "9810 August Drive, Jacksonville, FL 32226"],
              ["Road in", "Heckscher Drive (SR 105), Exit 41, then signs to the cruise terminal and August Drive"],
              ["Parking", "$17 a day, tax included: $68 for a 4-day cruise, $85 for a 5-day cruise"],
              ["Paying for parking", "Credit card on arrival; the port no longer takes parking reservations"],
              ["Nearest airport", "Jacksonville International (JAX), about 12 miles"],
              ["Drop-off", "Curbside drop-off at the terminal is open to any vehicle"],
            ],
          },
        },
        {
          heading: "Where Carnival passengers stay the night before",
          paragraphs: [
            "Downtown is the pick for a night in the city: the riverfront Hyatt, the Marriott on Water Street, and the Southbank DoubleTree. The Points Guy puts trips from the port to downtown and the beaches at about 20 to 30 minutes.",
            "The beaches are the pick if you will swim the day before. The Points Guy puts Jacksonville Beach about 30 minutes from the port. Airport hotels are the pick for a late flight in or an early flight home.",
          ],
          links: [
            { href: "/jaxport/downtown-jacksonville-hotels", label: "Downtown Jacksonville hotels" },
            { href: "/jaxport/jacksonville-beach-hotels", label: "Beach hotels" },
            { href: "/jaxport/hotels-near-jacksonville-airport", label: "JAX airport hotels" },
          ],
        },
        {
          heading: "Parking for a Carnival sailing",
          paragraphs: [
            "The port lot is beside the terminal, open, with no assigned spaces, and JAXPORT says it is well lit and watched by port security around the clock. Space is not limited, so you do not need to book ahead. Oversized RVs pay $34 a day.",
            "A hotel can beat that only if it puts the parking for the whole cruise and the ride back to your car in writing. Most Carnival sailings here are four or five nights, so the port lot costs $68 or $85 in total.",
          ],
          links: [
            { href: "/jaxport/cruise-parking", label: "JAXPORT cruise parking" },
            { href: "/guides/florida-cruise-port-parking-costs", label: "Parking costs at every Florida port" },
          ],
        },
        {
          heading: "Sailing day and return day",
          paragraphs: [
            "Carnival gives each passenger an arrival appointment, and JAXPORT asks embarking passengers to come during that window. On return day, the port says self-assist debarkation starts around 7:15 a.m. and general debarkation around 10:15 a.m. Book a flight home with that in mind.",
            "From the airport, The Points Guy says rides often cost about $30 one way. JAXPORT says a franchised taxi service runs from the terminal to the airport.",
          ],
          links: [
            { href: "/jaxport/getting-to-the-port", label: "Directions to August Drive" },
            { href: "/cruise-lines/carnival", label: "Carnival hotels at other Florida ports" },
          ],
        },
        {
          heading: "Sources",
          paragraphs: [
            "Terminal, parking, airport, and debarkation details come from JAXPORT's cruise FAQ and parking pages. The ship comes from Carnival's itinerary page. Drive times and the airport fare come from The Points Guy's Jacksonville port guide. All were read on December 13, 2026.",
          ],
          links: [
            { href: "https://www.jaxport.com/cruise/cruise-faq/", label: "JAXPORT: cruise FAQ" },
            { href: "https://www.jaxport.com/cruise/parking-directions/", label: "JAXPORT: parking and directions" },
            { href: "https://carnival.com/itinerary/5-day-the-bahamas-cruise/jacksonville/elation/5-days/bm4", label: "Carnival: Bahamas from Jacksonville" },
            { href: "https://thepointsguy.com/cruise/jacksonville-cruise-port-guide/", label: "The Points Guy: Jacksonville cruise port guide" },
          ],
        },
      ],
      hotelTags: ["downtown", "beach", "airport"],
      hotelTitle: "Hotels for a Carnival night in Jacksonville",
      hotelIntro:
        "Downtown, beach, and airport hotels. Each is a drive to the terminal, so confirm any parking or shuttle with the hotel for your dates.",
      showMap: true,
      map: { lat: 30.4071, lng: -81.5763, label: "JAXPORT Cruise Terminal, 9810 August Drive", zoom: 11 },
      faqs: [
        {
          q: "What is the address of the Carnival cruise port in Jacksonville?",
          a: "9810 August Drive, Jacksonville, FL 32226. It is JAXPORT's only cruise terminal, off Heckscher Drive (SR 105) in northeast Jacksonville.",
        },
        {
          q: "How much is parking at the Jacksonville Carnival cruise port?",
          a: "JAXPORT charges $17 a day, tax included, for a car: $68 for a 4-day cruise and $85 for a 5-day cruise. Pay by credit card on arrival. The port no longer takes parking reservations.",
        },
        {
          q: "Which Carnival ship sails from Jacksonville?",
          a: "Carnival's itinerary pages list Carnival Elation on Bahamas cruises from Jacksonville. Ships can change, so check the ship on your booking.",
        },
        {
          q: "How far is the Jacksonville cruise port from the airport?",
          a: "JAXPORT says Jacksonville International is about 12 miles from the cruise terminal. The Points Guy puts the drive at about 20 to 25 minutes.",
        },
      ],
    },
    {
      slug: "downtown-jacksonville-hotels",
      nav: "Downtown",
      title: "Downtown Jacksonville Hotels Near the Cruise Port (2026)",
      description:
        "Downtown and Southbank hotels before a JAXPORT cruise: the drive to 9810 August Drive, the $17 daily terminal lot, the JAX airport distance, and which hotel fits which plan.",
      h1: "Downtown Jacksonville hotels before a cruise",
      kicker: "Riverfront night, terminal morning",
      updated: "2026-12-13",
      intro: [
        "Downtown is the best Jacksonville hotel neighborhood if you want an evening in the city before your cruise. Hyatt Regency Jacksonville Riverfront faces the St. Johns River. Marriott Jacksonville Downtown is on Water Street. DoubleTree by Hilton Jacksonville Riverfront is on the Southbank at 1201 Riverplace Boulevard. You can walk to dinner. You cannot walk to the ship.",
        "The cruise terminal is 9810 August Drive, off Heckscher Drive in northeast Jacksonville. The Points Guy puts trips between the port and downtown at about 20 to 30 minutes. Load the full address, leave a buffer for downtown traffic, and park at the terminal lot unless your hotel has agreed in writing to keep the car.",
      ],
      sections: [
        {
          heading: "Downtown against the other places to stay",
          paragraphs: [
            "Distances and drive times below come from JAXPORT and The Points Guy, read on December 13, 2026. Allow longer on a busy Saturday.",
          ],
          table: {
            caption: "Where to sleep before a JAXPORT cruise, read December 13, 2026",
            headers: ["Where you sleep", "Drive to the terminal", "Best for"],
            rows: [
              ["Downtown and Southbank", "About 20 to 30 minutes (The Points Guy)", "Dinner on the river and an evening in the city"],
              ["Jacksonville Beach and Atlantic Beach", "About 30 minutes (The Points Guy)", "A day at the ocean before you sail"],
              ["Jacksonville International (JAX) area", "About 12 miles (JAXPORT); about 20 to 25 minutes (The Points Guy)", "A late flight in or an early flight home"],
            ],
          },
          links: [
            { href: "/jaxport/jacksonville-beach-hotels", label: "Beach hotels" },
            { href: "/jaxport/hotels-near-jacksonville-airport", label: "JAX airport hotels" },
          ],
        },
        {
          heading: "The morning drive",
          paragraphs: [
            "JAXPORT's directions use Exit 41 for Heckscher Drive (SR 105), then signs to the cruise terminal and a turn onto August Drive. Type the street address, not just JAXPORT, because the port also runs cargo terminals that a map pin can send you to. Curbside drop-off at the cruise terminal is open to any vehicle, so a rideshare or a friend can drop you at the door.",
          ],
          links: [
            { href: "/jaxport/getting-to-the-port", label: "Directions to August Drive" },
          ],
        },
        {
          heading: "Parking: the terminal lot or the hotel",
          paragraphs: [
            "JAXPORT's lot is beside the terminal and costs $17 a day, tax included: $68 for a 4-day cruise and $85 for a 5-day cruise. You pay by credit card when you arrive, and the port says space is not limited.",
            "A downtown hotel garage is only the better choice if the hotel quotes a price for every night you are at sea and explains how you get back to the car. Without that in writing, drive to the terminal and park there.",
          ],
          links: [
            { href: "/jaxport/cruise-parking", label: "JAXPORT cruise parking" },
          ],
        },
        {
          heading: "Who should pick downtown",
          paragraphs: [
            "Anyone spending a full evening in Jacksonville, and anyone who would rather look at the river than at an airport parking lot. Beach people should pick an oceanfront hotel. Late flights should sleep near JAX and leave downtown for another trip.",
          ],
          links: [
            { href: "/jaxport/carnival-cruise-hotels", label: "Carnival at JAXPORT: address and parking" },
          ],
        },
        {
          heading: "Sources",
          paragraphs: [
            "Terminal, parking, and airport details come from JAXPORT's cruise FAQ and parking pages. Drive times come from The Points Guy's Jacksonville port guide. All were read on December 13, 2026.",
          ],
          links: [
            { href: "https://www.jaxport.com/cruise/cruise-faq/", label: "JAXPORT: cruise FAQ" },
            { href: "https://www.jaxport.com/cruise/parking-directions/", label: "JAXPORT: parking and directions" },
            { href: "https://thepointsguy.com/cruise/jacksonville-cruise-port-guide/", label: "The Points Guy: Jacksonville cruise port guide" },
          ],
        },
      ],
      hotelTags: ["downtown"],
      hotelTitle: "Downtown and Southbank",
      hotelIntro: "A drive from the terminal, which is the normal Jacksonville cruise stay.",
      showMap: true,
      map: { lat: 30.324, lng: -81.658, label: "Downtown Jacksonville", zoom: 13 },
      faqs: [
        {
          q: "How far is downtown Jacksonville from the cruise port?",
          a: "The Points Guy puts trips between the port and downtown at about 20 to 30 minutes. The terminal is 9810 August Drive, off Heckscher Drive in northeast Jacksonville.",
        },
        {
          q: "Which downtown Jacksonville hotels are closest to the cruise terminal?",
          a: "None of them is close enough to walk. The riverfront Hyatt Regency, Marriott Jacksonville Downtown, and the Southbank DoubleTree are all a drive or rideshare to August Drive.",
        },
        {
          q: "Can I park at a downtown hotel during my cruise?",
          a: "Only if the hotel agrees in writing and quotes a price for every night you are away. Otherwise park at the JAXPORT lot beside the terminal, $17 a day with tax included.",
        },
        {
          q: "Is downtown or the airport better before a Jacksonville cruise?",
          a: "Downtown is better for an evening out. An airport hotel is better for a late arrival or an early flight home. JAXPORT says the airport is about 12 miles from the terminal.",
        },
      ],
    },
    {
      slug: "jacksonville-beach-hotels",
      nav: "Beaches",
      title: "Jacksonville Beach hotels before JAXPORT",
      description:
        "Jacksonville Beach and Atlantic Beach hotels before a JAXPORT cruise, and the morning drive back to the terminal.",
      h1: "Beach hotels before a JAXPORT cruise",
      kicker: "Ocean east, terminal north",
      intro: [
        "Jacksonville Beach and Atlantic Beach are the reason some people add a night to a Carnival sailing out of JAXPORT. Hampton Inn Jacksonville Beach Oceanfront is the straightforward oceanfront room. One Ocean Resort & Spa in Atlantic Beach is the nicer resort version. Both are a drive from 9810 August Drive, and that drive is not the same as popping over from downtown.",
        "Stay out here if you will swim. Use Poe's or a beach breakfast the day before, not as a detour on sailing morning. If you also hoped to park the car at the beach for the whole cruise, get that in writing. Otherwise park at the terminal and accept that the beach hotel was only for the night.",
      ],
      sections: [
        {
          heading: "Timing",
          paragraphs: [
            "Beach traffic on a pretty Saturday is real. Leave earlier than a weeknight estimate. The terminal does not move closer because the weather is good.",
          ],
          links: [
            { href: "/jaxport/getting-to-the-port", label: "Routes to August Drive" },
          ],
        },
      ],
      hotelTags: ["beach"],
      hotelTitle: "Beach hotels",
      hotelIntro: "For the ocean. Not for a walk to the ship.",
      showMap: true,
      map: { lat: 30.29, lng: -81.39, label: "Jacksonville Beach", zoom: 12 },
    },
    {
      slug: "hotels-near-jacksonville-airport",
      nav: "JAX airport",
      title: "Jacksonville airport hotels before JAXPORT",
      description:
        "When to sleep at Jacksonville International before a JAXPORT cruise, and how that compares with driving downtown.",
      h1: "Hotels near Jacksonville airport before a cruise",
      kicker: "A late flight beats a dark drive downtown",
      intro: [
        "Jacksonville International is north of downtown, and the cruise terminal is northeast of downtown, so the airport is a plausible place to sleep. Hilton Garden Inn and Fairfield Inn & Suites at the airport are the practical pair. Use them when the flight arrives late or you fly home early after the ship. Use downtown when you have an evening worth spending.",
        "The morning ride still needs the August Drive address. Airport hotels do not share a gate with the cruise terminal. Rideshare pickup is ordinary. A rental car is unnecessary if you are not leaving the airport-hotel-terminal triangle.",
      ],
      sections: [
        {
          heading: "Parking the rental",
          paragraphs: [
            "If you did rent a car, the terminal lot is the place to leave it for the cruise. An airport hotel rate rarely includes a week of parking after you have sailed. Ask before you hand over the keys.",
          ],
        },
      ],
      hotelTags: ["airport"],
      hotelTitle: "Airport hotels",
      hotelIntro: "For flight timing. The map includes the airport cluster.",
      showMap: true,
      map: { lat: 30.4941, lng: -81.6879, label: "Jacksonville International Airport", zoom: 12 },
    },
    {
      slug: "budget-hotels",
      nav: "Budget",
      title: "Budget hotels near JAXPORT",
      description:
        "Lower-rate hotels that still make sense before JAXPORT: airport limited-service rooms and a beach Hampton, not a random exit.",
      h1: "Budget hotels for a JAXPORT cruise",
      kicker: "Save money in the right part of town",
      intro: [
        "The lower-rate nights that still work are the airport pair, Fairfield Inn and Hilton Garden Inn, and Hampton Inn at Jacksonville Beach if a simpler oceanfront room is enough. Downtown full-service hotels cost more because they are downtown. That premium is optional on a short Bahamas cruise.",
        "Do not chase the cheapest room on the west side or south of the river. Jacksonville is wide. A bargain that adds 40 minutes on embarkation morning is a bad bargain when the terminal itself is already a drive from the nice parts of town.",
      ],
      sections: [
        {
          heading: "The port lot is part of the budget",
          paragraphs: [
            "Price terminal parking into the trip. It can be cheaper than paying a hotel to invent a park-and-cruise product it does not really sell.",
          ],
        },
      ],
      hotelTags: ["budget"],
      hotelTitle: "Lower-rate hotels",
      hotelIntro: "Airport and beach. Downtown costs more and gives you the river.",
      showMap: true,
    },
    {
      slug: "luxury-hotels",
      nav: "Luxury",
      title: "Upscale JAXPORT cruise hotels",
      description:
        "The more comfortable hotels before a JAXPORT cruise: the downtown Hyatt and One Ocean Resort in Atlantic Beach.",
      h1: "Upscale hotels before a JAXPORT cruise",
      kicker: "River or Atlantic",
      intro: [
        "Jacksonville's cruise hotel list is not a luxury catalog. The two ends of it are Hyatt Regency Jacksonville Riverfront, which is the downtown special-occasion hotel, and One Ocean Resort & Spa in Atlantic Beach, which is the beach resort. Everything else on this site is a good hotel in a useful place, not a splurge.",
        "Pick the Hyatt if you want to walk the river and eat downtown. Pick One Ocean if the Atlantic is why you came a day early. Both still require a morning plan to reach 9810 August Drive. A higher rate does not move the terminal.",
      ],
      sections: [
        {
          heading: "What not to expect",
          paragraphs: [
            "A hotel concierge who can walk you to the gangway. Ask them to arrange a car to the cruise terminal address instead. That is the luxury, such as it is, on sailing morning.",
          ],
        },
      ],
      hotelTags: ["luxury"],
      hotelTitle: "The upscale pair",
      hotelIntro: "Different coasts of the same decision: city or beach.",
      showMap: true,
    },
    {
      slug: "family-hotels",
      nav: "Family",
      title: "Family hotels for a JAXPORT cruise",
      description:
        "Family hotel options before a Jacksonville cruise, from the downtown Marriott to airport suites and a beach Hampton.",
      h1: "Family hotels before a JAXPORT cruise",
      kicker: "Space, then a simple morning",
      intro: [
        "Short Bahamas cruises out of Jacksonville are family trips. The room needs to hold people who are excited and bags that are not. Marriott Jacksonville Downtown and the Southbank DoubleTree are the full-service city options. Fairfield Inn & Suites at the airport is the practical suite if you are flying. Hampton Inn at the beach works if the kids will use the ocean and you will leave early.",
        "Keep the evening close to the hotel. Mayport and the beach are day-before outings. Embarkation morning is the hotel breakfast and a car to August Drive. Confirm the rideshare has room for car seats if you are not driving yourselves.",
      ],
      sections: [
        {
          heading: "Documents",
          paragraphs: [
            "Carnival will want every child's identification in whatever form the line currently requires. Have it in one folder before you leave the room. The terminal is a poor place to discover a missing birth certificate.",
          ],
          links: [
            { href: "/guides/night-before-cruise-checklist", label: "Checklist" },
          ],
        },
      ],
      hotelTags: ["family"],
      hotelTitle: "Hotels that work for families",
      hotelIntro: "Confirm bed counts. The terminal is the same drive either way.",
      showMap: true,
    },
    {
      slug: "cruise-parking",
      nav: "Cruise parking",
      title: "JAXPORT cruise parking guide",
      description:
        "JAXPORT cruise parking is on site at 9810 August Drive. How it compares with leaving a car at a downtown or beach hotel.",
      h1: "JAXPORT cruise parking",
      kicker: "A lot next to the only terminal",
      intro: [
        "JAXPORT says cruise parking is on the terminal property at 9810 August Drive, in a lighted, fenced area patrolled around the clock, with accessible spaces. That is the parking product this port is built around. The rate is whatever the port is charging for your sailing dates. Read it there, then multiply by the days you will be gone.",
        "Hotel parking is the alternative only when the hotel is explicit. Downtown and beach garages can be fine for a night and wrong for a cruise. If you are comparing, compare the port's current daily rate with a written hotel offer that includes return day and a way back to the car. For most drivers on a four- or five-night Carnival trip, the terminal lot is the one that matches the way the port is laid out.",
      ],
      sections: [
        {
          heading: "Getting into the lot",
          paragraphs: [
            "Follow cruise parking signs to August Drive, not a general JAXPORT freight entrance. Arrive inside your boarding window with the parking decision already made. Debarkation returns you to the same lot. Do not tell a pickup driver to meet you at a downtown hotel if the car is at the terminal.",
          ],
          links: [
            { href: "/guides/cruise-parking-vs-hotel-parking", label: "Hotel lot versus port lot" },
            { href: "/jaxport/carnival-cruise-hotels", label: "Carnival at JAXPORT" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "getting-to-the-port",
      nav: "Getting there",
      title: "Getting to the JAXPORT cruise terminal",
      description:
        "Drive to JAXPORT's cruise terminal at 9810 August Drive from downtown, the airport, or the beaches without landing at a cargo gate.",
      h1: "Getting to the JAXPORT cruise terminal",
      kicker: "9810 August Drive",
      intro: [
        "The terminal is off Heckscher Drive near I-295 in northeast Jacksonville. From downtown, you are heading out of the core toward that interchange. From Jacksonville International, you are generally using I-95 and I-295 or Heckscher, and the trip is often in the same 20-to-35-minute band as downtown, traffic permitting. From Jacksonville Beach, you are coming from the east and should not trust a single online estimate on a Saturday.",
        "Type 9810 August Drive, Jacksonville, FL 32226. JAXPORT operates cargo terminals that will happily confuse a map pin. Passenger drop-off at the curb is allowed. The building itself is a restricted area for ticketed passengers. If someone is dropping you, they can use the curb. They cannot wander the berth.",
      ],
      sections: [
        {
          heading: "Rideshare and return",
          paragraphs: [
            "Schedule the return ride before you sail if you are not driving. Cell service and curb space at debarkation are workable and still slower than a driver who already knows the address. If you parked on site, you do not need that ride. You need the claim check or whatever the lot gave you.",
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "things-to-do",
      nav: "Things to do",
      title: "Things to do before a JAXPORT cruise",
      description:
        "Beaches, the downtown riverfront, and Mayport: realistic things to do the day before a Jacksonville cruise.",
      h1: "Things to do before a JAXPORT cruise",
      kicker: "The city is the outing",
      intro: [
        "JAXPORT does not have a Kennedy Space Center next door. The outing is the city or the beach. Downtown's riverwalk fills a couple of hours if that is where you slept. Jacksonville Beach and Atlantic Beach fill an afternoon if you have a car. Mayport, with the ferry and Singleton's Seafood, is the closest local flavor to the terminal's side of town.",
        "Hanna Park is the swim-and-trees version between the beach and Mayport. Do any of this the day before. The terminal area itself is not a place to kill two hours before boarding. Arrive when your window says to arrive.",
      ],
      sections: [
        {
          heading: "Skip the forced itinerary",
          paragraphs: [
            "A short Bahamas cruise does not need a sunrise tour, a distillery, and a beach. Pick one. Be back at the hotel in time to lay out documents and charge phones.",
          ],
        },
      ],
      showMap: false,
      viator: [
        {
          label: "Jacksonville tours",
          path: "/Jacksonville/d4373",
          detail: "Use a tour only if it ends with room to spare before your boarding window.",
        },
      ],
    },
    {
      slug: "restaurants",
      nav: "Restaurants",
      title: "Restaurants near JAXPORT",
      description:
        "Where to eat before a JAXPORT cruise, from Singleton's in Mayport to downtown Jacksonville and the beaches.",
      h1: "Restaurants before a JAXPORT cruise",
      kicker: "Eat where you are sleeping",
      intro: [
        "If you are northeast already, Singleton's in Mayport is the local seafood answer and the one restaurant that belongs in a JAXPORT guide for geography rather than for trend. If you are downtown, BB's covers breakfast, Cowford Chophouse covers a reserved dinner, and the hotel restaurants cover the night you do not want to move the car. Orsay in San Marco is the neighborhood dinner away from the riverfront hotels.",
        "At the beach, eat at the beach. Poe's Tavern in Atlantic Beach is the casual version. Do not cross the city for dinner the night before an early terminal call. Maple Street Biscuit Company is the breakfast upgrade if the timing works.",
      ],
      sections: [
        {
          heading: "Sailing morning",
          paragraphs: [
            "Hotel breakfast unless you have already scouted a place on the route to Heckscher Drive. This is not the morning to experiment.",
          ],
        },
      ],
      showMap: false,
    },
    {
      slug: "cruise-lines-and-terminals",
      nav: "Lines and terminals",
      title: "JAXPORT cruise lines and the terminal",
      description:
        "JAXPORT has one cruise terminal, at 9810 August Drive. Carnival sails year-round. Norwegian has sailed seasonally.",
      h1: "Cruise lines and the JAXPORT terminal",
      kicker: "One building",
      intro: [
        "Unlike Miami or Everglades, Jacksonville does not ask you to choose among lettered terminals. JAXPORT's cruise facility is 9810 August Drive, Jacksonville, FL 32226, off Heckscher Drive near I-295. The port says Carnival offers year-round four- and five-day Bahamas cruises, and that Norwegian has offered seasonal Bahamas service. The terminal building is staffed for those operations and is a restricted area. Passengers use the curb for drop-off.",
        "Hotel strategy does not change with the line as much as it does in South Florida, because there is nowhere to sleep at the gate. Downtown, beach, or airport, then a ride to this address. Parking is on the property if you are bringing a car onto the ship schedule.",
      ],
      sections: [
        {
          heading: "Related reading",
          paragraphs: ["Carnival is the line that defines this port. The hotel pages still depend on where you want to sleep."],
          links: [
            { href: "/jaxport/carnival-cruise-hotels", label: "Carnival at JAXPORT: hotels, address, parking" },
            { href: "/cruise-lines/carnival", label: "Carnival hotels by Florida port" },
            { href: "/cruise-lines/norwegian", label: "Norwegian in Florida" },
            { href: "/jaxport/getting-to-the-port", label: "Directions" },
          ],
        },
      ],
      showMap: true,
    },
    {
      slug: "faq",
      nav: "FAQ",
      title: "JAXPORT cruise hotel FAQ",
      description:
        "FAQ on JAXPORT hotels, the August Drive terminal, parking, beaches versus downtown, and Carnival sailings from Jacksonville.",
      h1: "JAXPORT hotel FAQ",
      kicker: "One terminal, three hotel areas",
      intro: [
        "Jacksonville cruise questions are about distance. The terminal is real and specific. The hotels are elsewhere on purpose.",
      ],
      sections: [
        {
          heading: "Next",
          paragraphs: ["Pick the area that matches the night you want."],
          links: [
            { href: "/jaxport/downtown-jacksonville-hotels", label: "Downtown" },
            { href: "/jaxport/cruise-parking", label: "Parking" },
            { href: "/jaxport/getting-to-the-port", label: "Directions" },
          ],
        },
      ],
      showMap: false,
      faqs: [
        {
          q: "Where is the JAXPORT cruise terminal?",
          a: "9810 August Drive, Jacksonville, FL 32226, off Heckscher Drive near I-295. Use that address. A pin that only says JAXPORT can point at a cargo gate.",
        },
        {
          q: "Is there a hotel within walking distance?",
          a: "No. Stay downtown, at Jacksonville Beach or Atlantic Beach, or by the airport, and ride to the terminal in the morning.",
        },
        {
          q: "Does Carnival sail from Jacksonville year-round?",
          a: "JAXPORT says yes, with four- and five-day Bahamas cruises. Confirm your specific sailing.",
        },
        {
          q: "Can I park at the terminal?",
          a: "Yes. The port describes a fenced, patrolled lot beside the terminal with accessible spaces. Confirm the current daily rate for your dates.",
        },
        {
          q: "Is the beach closer than downtown?",
          a: "Not in a way you can count on. Both are drives. Pick the beach for the ocean and downtown for the city, then leave extra time either way.",
        },
        {
          q: "How far is the airport?",
          a: "Jacksonville International is typically in a 20-to-35-minute range from the cruise terminal, similar to downtown and very dependent on traffic. A late flight is a good reason to sleep at the airport.",
        },
      ],
    },
  ],
};

export default port;
