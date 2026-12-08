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
const PER_QUERY = 20;
const DESTINATION_POOL = 50;
const PER_PORT = 12;

const PORTS = [
  {
    slug: "port-canaveral",
    searches: [
      { destination: "22936", term: "Port Canaveral cruise transfer" },
      { destination: "22936", term: "Port Canaveral shuttle" },
      { destination: "22936", term: "Port Canaveral" },
      { destination: "663", term: "Kennedy Space Center from cruise port" },
      { destination: "22936", term: "Cocoa Beach cruise excursion" },
    ],
  },
  {
    slug: "portmiami",
    searches: [
      { destination: "662", term: "Miami cruise port transfer" },
      { destination: "662", term: "PortMiami shuttle" },
      { destination: "662", term: "Miami cruise" },
      { destination: "662", term: "Miami shore excursion" },
    ],
  },
  {
    slug: "port-everglades",
    searches: [
      { destination: "660", term: "Port Everglades cruise transfer" },
      { destination: "660", term: "Fort Lauderdale cruise port shuttle" },
      { destination: "660", term: "Fort Lauderdale cruise" },
      { destination: "660", term: "Fort Lauderdale shore excursion" },
    ],
  },
  {
    slug: "port-tampa-bay",
    searches: [
      { destination: "666", term: "Tampa cruise port transfer" },
      { destination: "666", term: "Tampa cruise shuttle" },
      { destination: "666", term: "Tampa cruise" },
      { destination: "666", term: "Tampa shore excursion" },
    ],
  },
  {
    slug: "jaxport",
    searches: [
      { destination: "4373", term: "Jacksonville cruise port transfer" },
      { destination: "4373", term: "Jacksonville cruise" },
      { destination: "4373", term: "Jacksonville shore excursion" },
      { destination: "4373", term: "St. Augustine" },
    ],
  },
  {
    slug: "port-of-palm-beach",
    searches: [
      { destination: "24204", term: "Port of Palm Beach cruise transfer" },
      { destination: "24204", term: "Palm Beach cruise" },
      { destination: "24204", term: "Palm Beach shore excursion" },
      { destination: "24204", term: "Peanut Island" },
    ],
  },
  {
    slug: "key-west",
    searches: [
      { destination: "661", term: "Key West cruise port" },
      { destination: "661", term: "Key West shore excursion" },
      { destination: "661", term: "Key West snorkel" },
      { destination: "661", term: "Key West sunset sail" },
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

let freetextSort = "REVIEW_AVG_RATING";

async function searchTerm(destination, term) {
  const request = () =>
    api("/search/freetext", {
      method: "POST",
      body: {
        searchTerm: term,
        productFiltering: { destination },
        // /search/freetext rejects TRAVELER_RATING ("Invalid sort"); REVIEW_AVG_RATING is the
        // freetext sort used by the Orlando/Boulder scripts. Dropped if it still gets a 400.
        ...(freetextSort ? { productSorting: { sort: freetextSort, order: "DESCENDING" } } : {}),
        searchTypes: [{ searchType: "PRODUCTS", pagination: { start: 1, count: PER_QUERY } }],
        currency: "USD",
      },
    });
  let data;
  try {
    data = await request();
  } catch (err) {
    if (freetextSort && /Invalid sort/i.test(err.message)) {
      console.warn(`freetext rejected sort ${freetextSort}; retrying without productSorting`);
      freetextSort = null;
      data = await request();
    } else {
      throw err;
    }
  }
  return data?.products?.results || [];
}

async function searchDestination(destination) {
  const data = await api("/products/search", {
    method: "POST",
    body: {
      filtering: { destination },
      sorting: { sort: "TRAVELER_RATING", order: "DESCENDING" },
      pagination: { start: 1, count: DESTINATION_POOL },
      currency: "USD",
    },
  });
  return data?.products || [];
}

// --- Relevance + dedupe helpers -------------------------------------------

// Strong cruise-intent words in the title.
const STRONG_CRUISE = [
  /\bcruise\b/i,
  /\bcruise (port|terminal|ship)\b/i,
  /\bshore excursion/i,
  /\bport (transfer|shuttle)\b/i,
  /\b(transfer|shuttle)\b.*\bport\b/i,
  /\bport\b.*\b(transfer|shuttle)\b/i,
  /\bport (canaveral|everglades|miami)\b/i,
  /\bportmiami\b/i,
  /\bjaxport\b/i,
  /\breturn to (the )?(cruise )?ship\b/i,
];
// Pre/post-cruise friendly day trips (weaker signal).
const PRE_POST_CRUISE = [
  /\bkennedy space center\b/i,
  /\bksc\b/i,
  /\bairport\b.*\b(transfer|shuttle)\b/i,
  /\b(transfer|shuttle)\b.*\bairport\b/i,
];

function cruiseScore(product) {
  const title = product.title || "";
  let score = 0;
  if (STRONG_CRUISE.some((re) => re.test(title))) score += 3;
  if (PRE_POST_CRUISE.some((re) => re.test(title))) score += 2;
  if (/\b(transfer|shuttle)\b/i.test(title)) score += 1;
  return score;
}

const TITLE_STOPWORDS = new Set([
  "a", "an", "the", "and", "with", "in", "of", "for", "to", "from", "at", "on", "by", "or",
  "private", "tour", "tours", "experience",
]);

function titleTokens(title) {
  return new Set(
    (title || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((w) => w && !TITLE_STOPWORDS.has(w)),
  );
}

function supplierId(productCode) {
  return String(productCode || "").split("P")[0];
}

// Near-identical titles within a port: one token set contains the other, and they share the
// same supplier (e.g. "4 hour Fishing Charter" vs "4 hour Fishing Charter with a Tampa Native"),
// or the Jaccard overlap is very high.
function titlesNearIdentical(a, b) {
  const ta = titleTokens(a.title);
  const tb = titleTokens(b.title);
  if (!ta.size || !tb.size) return false;
  const inter = [...ta].filter((w) => tb.has(w)).length;
  const union = new Set([...ta, ...tb]).size;
  const contained = inter === Math.min(ta.size, tb.size) && Math.min(ta.size, tb.size) >= 2;
  if (contained && supplierId(a.productCode) === supplierId(b.productCode)) return true;
  return inter / union >= 0.8;
}

function quality(product) {
  const rating = typeof product.rating === "number" ? product.rating : 0;
  const reviews = typeof product.reviewCount === "number" ? product.reviewCount : 0;
  return rating * Math.log10(reviews + 10);
}

function rankCandidates(list) {
  return [...list].sort((a, b) => cruiseScore(b) - cruiseScore(a) || quality(b) - quality(a));
}

class PortCollector {
  constructor() {
    this.codes = new Set();
    this.items = [];
  }
  // Returns true if added, false if duplicate (by code or near-identical title).
  tryAdd(product, source) {
    if (this.codes.has(product.productCode)) return false;
    if (this.items.some((existing) => titlesNearIdentical(existing, product))) return false;
    this.codes.add(product.productCode);
    this.items.push({ ...product, source });
    return true;
  }
  get size() {
    return this.items.length;
  }
}

const ports = {};
let keywordFailures = 0;
try {
  for (const port of PORTS) {
    const keywordPool = [];
    const keywordCodes = new Set();
    let keywordOk = 0;
    for (const search of port.searches) {
      try {
        const raw = await searchTerm(search.destination, search.term);
        keywordOk += 1;
        for (const item of raw) {
          const trimmed = trimProduct(item);
          if (!trimmed || keywordCodes.has(trimmed.productCode)) continue;
          keywordCodes.add(trimmed.productCode);
          keywordPool.push(trimmed);
        }
        console.log(`${port.slug} keyword "${search.term}": ${raw.length} results`);
      } catch (err) {
        keywordFailures += 1;
        console.warn(`${port.slug} keyword "${search.term}" failed: ${err.message}`);
      }
      await sleep(200);
    }

    const collector = new PortCollector();
    for (const product of rankCandidates(keywordPool)) {
      if (collector.size >= PER_PORT) break;
      collector.tryAdd(product, "keyword");
    }
    const fromKeywords = collector.size;

    let fromDestination = 0;
    if (collector.size < PER_PORT) {
      try {
        const raw = await searchDestination(port.searches[0].destination);
        const pool = [];
        for (const item of raw) {
          const trimmed = trimProduct(item);
          if (trimmed) pool.push(trimmed);
        }
        for (const product of rankCandidates(pool)) {
          if (collector.size >= PER_PORT) break;
          collector.tryAdd(product, "destination");
        }
        fromDestination = collector.size - fromKeywords;
      } catch (err) {
        console.warn(`${port.slug} destination search: ${err.message}`);
      }
    }

    // Strip the internal source marker before saving.
    ports[port.slug] = collector.items.map(({ source, ...rest }) => rest);
    const cruiseRelevant = collector.items.filter((p) => cruiseScore(p) > 0).length;
    console.log(
      `${port.slug}: ${collector.size} products (${fromKeywords} keyword, ${fromDestination} destination fallback; ` +
        `${cruiseRelevant} cruise-relevant; keyword searches ok ${keywordOk}/${port.searches.length})`,
    );
  }
} catch (err) {
  finish(1, `Viator fetch failed: ${err.message}`);
}

if (keywordFailures) {
  // Surface broken keyword searches in CI instead of silently falling back.
  finish(1, `${keywordFailures} keyword searches failed. Snapshot not updated.`);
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
