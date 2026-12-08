export type HotelTag =
  | "park"
  | "shuttle"
  | "terminal"
  | "beach"
  | "airport"
  | "budget"
  | "luxury"
  | "family"
  | "downtown"
  | "brickell"
  | "parking";

export type Hotel = {
  id: string;
  name: string;
  address: string;
  area: string;
  lat?: number;
  lng?: number;
  tags: HotelTag[];
  note: string;
};

export type Faq = { q: string; a: string };

export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};

export type ViatorPick = {
  label: string;
  path: string;
  detail: string;
};

export type ClusterPage = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string[];
  sections: Section[];
  hotelTags?: HotelTag[];
  hotelTitle?: string;
  hotelIntro?: string;
  showMap?: boolean;
  map?: { lat: number; lng: number; label: string; zoom?: number };
  faqs?: Faq[];
  viator?: ViatorPick[];
};

export type Terminal = {
  name: string;
  address: string;
  notes: string;
};

export type PlaceNote = {
  name: string;
  area: string;
  note: string;
};

export type Port = {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  lat: number;
  lng: number;
  mapLabel: string;
  summary: string;
  airportCode: string;
  airportName: string;
  driveSummary: string;
  cruiseLines: string[];
  terminals: Terminal[];
  hotels: Hotel[];
  restaurants: PlaceNote[];
  activities: PlaceNote[];
  pages: ClusterPage[];
};

export type Guide = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string[];
  sections: Section[];
  faqs?: Faq[];
};

export type CruiseLine = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string[];
  sections: Section[];
  faqs?: Faq[];
  portSlugs: string[];
};
