import { assertMeta, metaProblems } from "@/content/meta";
import type { ClusterPage, CruiseLine, Guide, Port } from "@/content/types";
import { allTags, blogCategories, posts } from "@/content/blog";
import guides from "@/content/guides";
import lines from "@/content/lines";
import canaveral from "@/content/ports/canaveral";
import everglades from "@/content/ports/everglades";
import jax from "@/content/ports/jax";
import keyWest from "@/content/ports/key-west";
import miami from "@/content/ports/miami";
import palmBeach from "@/content/ports/palm-beach";
import tampa from "@/content/ports/tampa";

export const ports: Port[] = [
  canaveral,
  miami,
  everglades,
  tampa,
  jax,
  palmBeach,
  keyWest,
];

export const allGuides: Guide[] = guides;
export const allLines: CruiseLine[] = lines;

export function portPath(port: Port, page?: ClusterPage): string {
  if (!page || page.slug === "") return `/${port.slug}`;
  return `/${port.slug}/${page.slug}`;
}

export function guidePath(guide: Guide): string {
  return `/guides/${guide.slug}`;
}

export function linePath(line: CruiseLine): string {
  return `/cruise-lines/${line.slug}`;
}

export type RouteEntry = {
  path: string;
  title: string;
  description: string;
  kind: "home" | "page" | "port" | "guide" | "line" | "blog";
  /** ISO date of the last substantive edit, used as the sitemap lastmod. */
  updated?: string;
};

const staticPages: RouteEntry[] = [
  {
    path: "/",
    title: "Florida cruise port hotels",
    description:
      "Find a hotel for the night before a Florida cruise. Port guides for Canaveral, Miami, Everglades, Tampa, Jacksonville, Palm Beach, and Key West.",
    kind: "home",
  },
  {
    path: "/ports",
    title: "Florida cruise ports",
    description:
      "Compare Florida cruise ports and the hotels that match them, from Port Canaveral and PortMiami to JAXPORT and Key West.",
    kind: "page",
  },
  {
    path: "/blog",
    title: "Florida cruise hotel blog",
    description:
      "Articles on Florida cruise hotels: park-and-cruise, port terminals, airport transfers, and the night before you sail.",
    kind: "blog",
  },
  {
    path: "/credits",
    title: "Photo credits",
    description:
      "Unsplash and Pexels photos used on Florida Cruise Hotels, with source URLs and the licenses that allow reuse.",
    kind: "page",
  },
  {
    path: "/guides",
    title: "Florida cruise hotel guides",
    description:
      "Night-before checklist, a plain explanation of park-and-cruise, and how port parking compares with leaving the car at a hotel.",
    kind: "page",
  },
  {
    path: "/cruise-lines",
    title: "Cruise line hotels in Florida",
    description:
      "Royal Caribbean, Carnival, Disney, Norwegian, and other lines mapped to the Florida ports they actually use.",
    kind: "page",
  },
  {
    path: "/about",
    title: "About Florida Cruise Hotels",
    description:
      "Florida Cruise Hotels is published by the Florida Cruise Hotels Editorial Team in Alpharetta, Georgia. How the port guides are researched and how the site is funded.",
    kind: "page",
  },
  {
    path: "/contact",
    title: "Contact Florida Cruise Hotels",
    description:
      "Contact the Florida Cruise Hotels Editorial Team in Alpharetta, Georgia, for corrections, terminal updates, and partnership notes.",
    kind: "page",
  },
  {
    path: "/privacy",
    title: "Privacy policy",
    description:
      "How Florida Cruise Hotels uses cookies, affiliate partners, and advertising, and how to reach the publisher in Alpharetta, Georgia.",
    kind: "page",
  },
  {
    path: "/terms",
    title: "Terms of use",
    description:
      "Terms for using Florida Cruise Hotels: information only, no booking contract, and affiliate relationships with Stay22 and Viator.",
    kind: "page",
  },
  {
    path: "/affiliate-disclosure",
    title: "Affiliate disclosure",
    description:
      "Florida Cruise Hotels earns commissions from Stay22 hotel links and Viator tours. Rates and schedules still have to be confirmed.",
    kind: "page",
  },
];

function buildRoutes(): RouteEntry[] {
  const routes: RouteEntry[] = [...staticPages];
  for (const port of ports) {
    for (const page of port.pages) {
      routes.push({
        path: portPath(port, page),
        title: page.title,
        description: page.description,
        kind: "port",
        updated: page.updated,
      });
    }
  }
  for (const guide of allGuides) {
    routes.push({
      path: guidePath(guide),
      title: guide.title,
      description: guide.description,
      kind: "guide",
      updated: guide.updated,
    });
  }
  for (const line of allLines) {
    routes.push({
      path: linePath(line),
      title: line.title,
      description: line.description,
      kind: "line",
      updated: line.updated,
    });
  }
  for (const post of posts) {
    routes.push({
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      kind: "blog",
      updated: post.date,
    });
  }
  for (const category of blogCategories) {
    routes.push({
      path: `/blog/category/${category.slug}`,
      title: category.title,
      description: category.description,
      kind: "blog",
    });
  }
  for (const tag of allTags()) {
    const label = tag.replaceAll("-", " ");
    routes.push({
      path: `/blog/tag/${tag}`,
      title: `${label} cruise hotel posts`,
      description: `Florida cruise hotel articles tagged ${label}, covering where to stay, how to reach the port, and what to confirm before you sail.`,
      kind: "blog",
    });
  }
  for (const route of routes) {
    assertMeta(route.path, route.title, route.description);
  }
  const issues = metaProblems();
  if (issues.length > 0) {
    throw new Error(`Metadata problems:\n${issues.join("\n")}`);
  }
  return routes;
}

export const routes: RouteEntry[] = buildRoutes();

export function getPort(slug: string): Port | undefined {
  return ports.find((port) => port.slug === slug);
}

export function getPortPage(portSlug: string, pageSlug = ""): { port: Port; page: ClusterPage } | undefined {
  const port = getPort(portSlug);
  if (!port) return undefined;
  const page = port.pages.find((item) => item.slug === pageSlug);
  if (!page) return undefined;
  return { port, page };
}

export function getGuide(slug: string): Guide | undefined {
  return allGuides.find((guide) => guide.slug === slug);
}

export function getLine(slug: string): CruiseLine | undefined {
  return allLines.find((line) => line.slug === slug);
}

export function hotelsFor(port: Port, tags?: ClusterPage["hotelTags"]) {
  if (!tags || tags.length === 0) return [];
  return port.hotels.filter((hotel) => tags.some((tag) => hotel.tags.includes(tag)));
}
