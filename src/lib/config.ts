/**
 * Site-wide configuration.
 * Affiliate IDs live here and only here. Components must import them
 * rather than hardcoding IDs in pages.
 */

export const SITE_URL = "https://floridacruisehotels.com";
export const SITE_NAME = "Florida Cruise Hotels";
export const SITE_TAGLINE = "Hotels for the night before your Florida cruise";

export const PUBLISHER = {
  name: "Florida Cruise Hotels Editorial Team",
  locality: "Alpharetta",
  region: "Georgia",
  email: "contact@floridacruisehotels.com",
} as const;

/** Reviewed against port-authority pages and hotel locations. */
export const CONTENT_REVIEWED = "December 2026";

/** Default last-modified date for pages without their own `updated` date. */
export const SITE_LASTMOD = "2026-12-08";

/**
 * Stay22 affiliate id (aid). Used by every map embed and every Allez hotel link.
 * https://dev.stay22.com/docs/maps/quick-start
 */
export const STAY22_AID = "mindfulmarketingagen";

/**
 * Viator Partner Program identifiers.
 * Appended to every Viator URL as pid, mcid, and medium=link.
 */
export const VIATOR_PID = "P00320180";
export const VIATOR_MCID = "42383";
export const VIATOR_MEDIUM = "link";

/** Google AdSense publisher id. The matching ads.txt line is public/ads.txt. */
export const ADSENSE_CLIENT = "ca-pub-9332749804326149";
export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
