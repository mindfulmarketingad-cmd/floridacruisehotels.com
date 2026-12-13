export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  creditName: string;
  creditUrl: string;
  license: string;
};

/** Source URL is the Unsplash image we downloaded. License: unsplash.com/license */
const unsplash = (file: string, photoId: string, alt: string): Photo => ({
  src: `/images/${file}.webp`,
  width: 1600,
  height: 1000,
  alt,
  creditName: "Unsplash",
  creditUrl: `https://images.unsplash.com/${photoId}`,
  license: "https://unsplash.com/license",
});

const pexels = (file: string, id: string, alt: string): Photo => ({
  src: `/images/${file}.webp`,
  width: 1600,
  height: 1000,
  alt,
  creditName: "Pexels",
  creditUrl: `https://www.pexels.com/photo/${id}/`,
  license: "https://www.pexels.com/license/",
});

export const photos = {
  cruiseShips: unsplash(
    "cruise-ships",
    "photo-1548574505-5e239809ee19",
    "Several cruise ships docked side by side along a sunny harbor pier",
  ),
  cruisePier: unsplash(
    "cruise-pier",
    "photo-1580541631950-7282082b53ce",
    "A large cruise ship tied to a long pier in clear water",
  ),
  miamiSkyline: unsplash(
    "miami-skyline",
    "photo-1506966953602-c20cc11f75e3",
    "Downtown Miami skyline along a wide bay under a cloudy sky",
  ),
  miamiBeach: unsplash(
    "miami-beach",
    "photo-1514214246283-d427a95c5d2f",
    "Palm trees and beachfront towers along a sandy shore",
  ),
  oceanDrive: unsplash(
    "ocean-drive",
    "photo-1533106497176-45ae19e68ba2",
    "Neon-lit oceanfront street at night, lined with palm trees",
  ),
  sunriseBeach: unsplash(
    "sunrise-beach",
    "photo-1507525428034-b723cf961d3e",
    "Sunrise over a calm beach with small waves on the sand",
  ),
  palmShore: unsplash(
    "palm-shore",
    "photo-1506953823976-52e1fdc0149a",
    "Palm trees leaning over a shallow turquoise shoreline",
  ),
  rocket: unsplash(
    "rocket-launch",
    "photo-1517976487492-5750f3195933",
    "A rocket lifting off a coastal pad, with the plume reflected in the water",
  ),
  openBeach: unsplash(
    "open-beach",
    "photo-1520942702018-0862200e6873",
    "A wide empty beach facing a deep blue horizon",
  ),
  airplane: unsplash(
    "airplane-wing",
    "photo-1436491865332-7a61a109cc05",
    "An airplane wing above clouds in warm evening light",
  ),
  documents: unsplash(
    "travel-documents",
    "photo-1578894381163-e72c17f2d45f",
    "A United States passport, camera, and map laid out for a trip",
  ),
  hotelRoom: pexels("hotel-room", "271624", "A tidy hotel room with a made bed and a window"),
  luggage: pexels(
    "airport-luggage",
    "1008155",
    "A traveler pulling a rolling suitcase through an airport",
  ),
  pool: pexels("rooftop-pool", "261102", "A rooftop hotel pool at dusk between city buildings"),
  kayak: pexels(
    "reef-kayak",
    "1320684",
    "Two people paddling a clear kayak over a shallow reef",
  ),
  parking: pexels(
    "parking-garage",
    "63294",
    "Cars stored on stacked levels inside a parking structure",
  ),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const allPhotos: Photo[] = Object.values(photos);

export const portHero: Record<string, PhotoKey> = {
  "port-canaveral": "rocket",
  portmiami: "miamiSkyline",
  "port-everglades": "cruisePier",
  "port-tampa-bay": "cruiseShips",
  jaxport: "openBeach",
  "port-of-palm-beach": "palmShore",
  "key-west": "kayak",
};

export const portInline: Record<string, PhotoKey> = {
  "port-canaveral": "cruiseShips",
  portmiami: "miamiBeach",
  "port-everglades": "miamiBeach",
  "port-tampa-bay": "cruisePier",
  jaxport: "sunriseBeach",
  "port-of-palm-beach": "sunriseBeach",
  "key-west": "palmShore",
};

export const lineHero: Record<string, PhotoKey> = {
  "royal-caribbean": "cruiseShips",
  carnival: "cruisePier",
  "disney-cruise-line": "rocket",
  norwegian: "cruiseShips",
  "msc-cruises": "cruisePier",
  celebrity: "miamiBeach",
  princess: "sunriseBeach",
  "virgin-voyages": "oceanDrive",
  "holland-america": "cruisePier",
  "margaritaville-at-sea": "palmShore",
};

export const guideHero: Record<string, PhotoKey> = {
  "night-before-cruise-checklist": "documents",
  "park-and-cruise-explained": "parking",
  "cruise-parking-vs-hotel-parking": "parking",
  "florida-cruise-port-parking-costs": "parking",
  "florida-cruise-port-airport-distances": "airplane",
  "florida-cruise-terminal-addresses": "cruisePier",
};
