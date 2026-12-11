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
  /** Optional data table, rendered after the paragraphs. */
  table?: { caption: string; headers: string[]; rows: string[][] };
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
  /** ISO date (YYYY-MM-DD) of the last substantive edit. Drives the visible date, Article schema and sitemap lastmod. */
  updated?: string;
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
  /** ISO date (YYYY-MM-DD) of the last substantive edit. */
  updated?: string;
};

export type LinePortDetails = {
  /** Anchor id on the page, e.g. "fort-lauderdale". */
  id: string;
  portSlug: string;
  /** Short city label used in headings, e.g. "Fort Lauderdale". */
  label: string;
  role: string;
  terminalIntro: string;
  terminals: { name: string; address: string }[];
  addressNote?: string;
  airport: { code: string; name: string; address: string };
  parking: string[];
  parkingLink?: { href: string; label: string };
  luggage: string;
  transfer: {
    route: string;
    distance: string;
    fare: string;
    note: string;
    options: string;
  };
  otherTransport: string[];
  hotelIds: string[];
  hotelTitle: string;
  hotelIntro: string;
  map: { lat: number; lng: number; label: string; zoom?: number };
  links?: { href: string; label: string }[];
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
  /** Optional port-by-port departure details (terminal, airport, parking, transfers, hotels). */
  portDetails?: LinePortDetails[];
  cta?: { href: string; label: string }[];
  /** ISO date (YYYY-MM-DD) of the last substantive edit. */
  updated?: string;
};
