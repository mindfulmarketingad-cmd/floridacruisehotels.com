/**
 * Pulls Viator products for each Florida cruise port and saves a trimmed
 * snapshot to data/viator-products.json. The site renders from this file,
 * so pages do not need the API key at request time.
 *
 * Same secret as thingstodoorlando.com:
 *   VIATOR_API_KEY=... node scripts/fetch-viator.mjs
 *
 * Without a key the script exits 0 and leaves any existing snapshot in place.
 * GitHub Actions sets VIATOR_FETCH_STRICT=1 so a failed refresh is visible.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const KEY = process.env.VIATOR_API_KEY;
const BASE = (process.env.VIATOR_API_BASE || "https://api.viator.com/partner").replace(/\/$/, "");
const OUT = "data/viator-products.json";
const STRICT = process.env.VIATOR_FETCH_STRICT === "1";
const PER_QUERY = 8;
const PER_PORT = 12;

const PORTS = [
  {
    slug: "port-canaveral",
    searches: [
      { destination: "22936", term: "Port Canaveral" },
      { destination: "663", term: "Kennedy Space Center" },
      { destination: "22936", term: "cruise transfer" },
    ],
  },
  {
    slug: "portmiami",
    searches: [
      { destination: "662", term: "Everglades airboat" },
      { destination: "662", term: "Miami cruise port transfer" },
      { destination: "662", term: "Biscayne" },
    ],
  },
  {
    slug: "port-everglades",
    searches: [
      { destination: "660", term: "Everglades airboat" },
      { destination: "660", term: "Fort Lauderdale cruise" },
      { destination: "660", term: "Las Olas" },
    ],
  },
  {
    slug: "port-tampa-bay",
    searches: [
      { destination: "666", term: "Tampa cruise" },
      { destination: "666", term: "dolphin" },
      { destination: "666", term: "Florida Aquarium" },
    ],
  },
  {
    slug: "jaxport",
    searches: [
      { destination: "4373", term: "St. Augustine" },
      { destination: "4373", term: "Jacksonville" },
    ],
  },
  {
    slug: "port-of-palm-beach",
    searches: [
      { destination: "24204", term: "Peanut Island" },
      { destination: "24204", term: "Palm Beach" },
    ],
  },
  {
    slug: "key-west",
    searches: [
      { destination: "661", term: "snorkel" },
      { destination: "661", term: "sunset sail" },
      { destination: "661", term: "Key West" },
    ],
  },
];

function finish(code, message) {
  if (message) console[code ? "error" : "log"](message);
  if (!STRICT && code) process.exit(0);
  process.exit(code);
}

if (!KEY) {
  console.log("VIATOR_API_KEY is not set. Keeping the existing snapshot.");
  process.exit(0);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, { method = "GET", body } = {}) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        "exp-api-key": KEY,
        Accept: "application/json;version=2.0",
        "Accept-Language": "en-US",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.ok) return res.json();
    const text = await res.text();
    if (res.status === 429 || res.status >= 500) {
      await sleep(1500 * attempt);
      continue;
    }
    throw new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 240)}`);
  }
  throw new Error(`${method} ${path} failed after retries`);
}

function trimImage(images = []) {
  const sorted = [...images].sort((a, b) => Number(!!b.isCover) - Number(!!a.isCover));
  for (const img of sorted) {
    const variants = (img.variants || []).filter((v) => v.url && v.width && v.height);
    if (!variants.length) continue;
    const pick =
      variants.filter((v) => v.width >= 720).sort((a, b) => a.width - b.width)[0] ||
      variants.sort((a, b) => b.width - a.width)[0];
    return {
      url: pick.url,
      width: pick.width,
      height: pick.height,
      alt: (img.caption || "").replace(/\s+/g, " ").trim(),
    };
  }
  return undefined;
}

function durationLabel(duration) {
  if (!duration) return undefined;
  const from = duration.fixedDurationInMinutes ?? duration.variableDurationFromMinutes;
  const to = duration.variableDurationToMinutes;
  const fmt = (m) => {
    if (!m) return undefined;
    if (m >= 1440) {
      const d = Math.round(m / 1440);
      return `${d} day${d > 1 ? "s" : ""}`;
    }
    const h = Math.floor(m / 60);
    const r = m % 60;
    if (!h) return `${r} min`;
    return r ? `${h} hr ${r} min` : `${h} hour${h > 1 ? "s" : ""}`;
  };
  if (!from) return duration.unstructuredDuration;
  if (to && to !== from) return `${fmt(from)} to ${fmt(to)}`;
  return fmt(from);
}

function trimProduct(p) {
  if (!p?.productCode || !p.title || !p.productUrl) return null;
  return {
    productCode: p.productCode,
    title: p.title,
    description: (p.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 320),
    image: trimImage(p.images),
    rating: p.reviews?.combinedAverageRating,
    reviewCount: p.reviews?.totalReviews,
    priceFrom: p.pricing?.summary?.fromPrice,
    currency: p.pricing?.currency || "USD",
    durationLabel: durationLabel(p.duration),
    productUrl: p.productUrl,
  };
}

async function searchTerm(destination, term) {
  const data = await api("/search/freetext", {
    method: "POST",
    body: {
      searchTerm: term,
      productFiltering: { destination },
      productSorting: { sort: "TRAVELER_RATING", order: "DESCENDING" },
      searchTypes: [{ searchType: "PRODUCTS", pagination: { start: 1, count: PER_QUERY } }],
      currency: "USD",
    },
  });
  return data?.products?.results || [];
}

async function searchDestination(destination) {
  const data = await api("/products/search", {
    method: "POST",
    body: {
      filtering: { destination },
      sorting: { sort: "TRAVELER_RATING", order: "DESCENDING" },
      pagination: { start: 1, count: PER_QUERY },
      currency: "USD",
    },
  });
  return data?.products || [];
}

const ports = {};
try {
  for (const port of PORTS) {
    const seen = new Set();
    const products = [];
    const add = (raw) => {
      for (const item of raw) {
        const trimmed = trimProduct(item);
        if (!trimmed || seen.has(trimmed.productCode)) continue;
        seen.add(trimmed.productCode);
        products.push(trimmed);
        if (products.length >= PER_PORT) return;
      }
    };
    for (const search of port.searches) {
      if (products.length >= PER_PORT) break;
      try {
        add(await searchTerm(search.destination, search.term));
      } catch (err) {
        console.warn(`${port.slug} "${search.term}": ${err.message}`);
      }
      await sleep(200);
    }
    if (products.length < 4) {
      try {
        add(await searchDestination(port.searches[0].destination));
      } catch (err) {
        console.warn(`${port.slug} destination search: ${err.message}`);
      }
    }
    ports[port.slug] = products;
    console.log(`${port.slug}: ${products.length} products`);
  }
} catch (err) {
  finish(1, `Viator fetch failed: ${err.message}`);
}

const total = Object.values(ports).reduce((n, list) => n + list.length, 0);
if (!total) {
  finish(1, "No products returned. Keeping the existing snapshot.");
}

mkdirSync("data", { recursive: true });
let previous = null;
try {
  previous = JSON.parse(readFileSync(OUT, "utf8"));
} catch {
  previous = null;
}
if (previous && total < 3) {
  finish(1, "Snapshot would shrink too far. Keeping the existing file.");
}

writeFileSync(
  OUT,
  JSON.stringify({ fetchedAt: new Date().toISOString(), ports }, null, 2) + "\n",
);
console.log(`Saved ${total} products to ${OUT}`);
