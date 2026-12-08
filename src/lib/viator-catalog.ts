import { readFileSync } from "node:fs";
import path from "node:path";
import { VIATOR_MCID, VIATOR_MEDIUM, VIATOR_PID } from "@/lib/config";

export type ViatorProduct = {
  productCode: string;
  title: string;
  description?: string;
  image?: { url: string; width: number; height: number; alt?: string };
  rating?: number;
  reviewCount?: number;
  priceFrom?: number;
  currency?: string;
  durationLabel?: string;
  productUrl: string;
};

type Snapshot = {
  fetchedAt: string | null;
  ports: Record<string, ViatorProduct[]>;
};

let cached: Snapshot | null = null;

function loadSnapshot(): Snapshot {
  if (cached) return cached;
  try {
    const file = path.join(process.cwd(), "data", "viator-products.json");
    const parsed = JSON.parse(readFileSync(file, "utf8")) as Snapshot;
    cached = {
      fetchedAt: parsed.fetchedAt ?? null,
      ports: parsed.ports && typeof parsed.ports === "object" ? parsed.ports : {},
    };
  } catch {
    cached = { fetchedAt: null, ports: {} };
  }
  return cached;
}

const PRODUCT_PAGES = new Set([
  "",
  "things-to-do",
  "getting-to-the-port",
  "getting-to-key-west",
  "hotels-near-orlando-airport",
  "hotels-near-miami-airport",
  "hotels-near-fort-lauderdale-airport",
  "hotels-near-tampa-airport",
  "hotels-near-jacksonville-airport",
  "hotels-near-palm-beach-airport",
]);

export function productsForPage(portSlug: string, pageSlug: string): ViatorProduct[] {
  if (!PRODUCT_PAGES.has(pageSlug)) return [];
  const list = loadSnapshot().ports[portSlug];
  if (!Array.isArray(list)) return [];
  return list.filter((item) => item && item.productCode && item.title && item.productUrl).slice(0, 8);
}

export function affiliateProductUrl(productUrl: string): string {
  try {
    const url = new URL(productUrl);
    url.searchParams.set("pid", VIATOR_PID);
    url.searchParams.set("mcid", VIATOR_MCID);
    url.searchParams.set("medium", VIATOR_MEDIUM);
    return url.toString();
  } catch {
    return productUrl;
  }
}

export function formatPrice(amount?: number, currency = "USD"): string | undefined {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return undefined;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
