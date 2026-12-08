import {
  STAY22_AID,
  VIATOR_MCID,
  VIATOR_MEDIUM,
  VIATOR_PID,
} from "@/lib/config";
import type { Hotel } from "@/content/types";

/** Stay22 campaign labels treat hyphens as separators, so use underscores. */
export function campaignId(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
}

export function stay22MapSrc(options: {
  lat: number;
  lng: number;
  campaign: string;
  address?: string;
  zoom?: number;
}): string {
  const params = new URLSearchParams({
    aid: STAY22_AID,
    lat: String(options.lat),
    lng: String(options.lng),
    campaign: campaignId(options.campaign),
    zoom: String(options.zoom ?? 13),
    showhotels: "true",
  });
  if (options.address) params.set("address", options.address);
  return `https://www.stay22.com/embed/gm?${params.toString()}`;
}

/** Stay22 Allez deep link. `roam` lets Stay22 choose the booking provider. */
export function stay22HotelLink(hotel: Hotel, campaign: string): string {
  const params = new URLSearchParams({
    aid: STAY22_AID,
    campaign: campaignId(campaign),
    hotelname: hotel.name,
    address: `${hotel.address}, Florida, USA`,
  });
  if (typeof hotel.lat === "number" && typeof hotel.lng === "number") {
    params.set("lat", String(hotel.lat));
    params.set("lng", String(hotel.lng));
  }
  return `https://www.stay22.com/allez/roam?${params.toString()}`;
}

export function stay22AreaLink(options: {
  label: string;
  lat: number;
  lng: number;
  campaign: string;
}): string {
  const params = new URLSearchParams({
    aid: STAY22_AID,
    campaign: campaignId(options.campaign),
    address: options.label,
    lat: String(options.lat),
    lng: String(options.lng),
  });
  return `https://www.stay22.com/allez/roam?${params.toString()}`;
}

/**
 * Build a Viator affiliate URL.
 * `path` is a path on viator.com, optionally with its own query string,
 * for example `/Cape-Canaveral/d22936`.
 */
export function viatorUrl(path: string): string {
  const url = new URL(path, "https://www.viator.com");
  url.searchParams.set("pid", VIATOR_PID);
  url.searchParams.set("mcid", VIATOR_MCID);
  url.searchParams.set("medium", VIATOR_MEDIUM);
  return url.toString();
}
