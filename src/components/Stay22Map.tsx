import { stay22MapSrc } from "@/lib/affiliates";
import { Disclosure } from "@/components/Disclosure";

export function Stay22Map({
  lat,
  lng,
  label,
  campaign,
  zoom,
  headingId = "stay22-heading",
  title = "Hotels on the map",
}: {
  lat: number;
  lng: number;
  label: string;
  campaign: string;
  zoom?: number;
  headingId?: string;
  title?: string;
}) {
  const src = stay22MapSrc({ lat, lng, campaign, address: label, zoom });
  return (
    <section className="map-block" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId}>{title}</h2>
        <p>
          The map is centered on {label}. Pins are live Stay22 listings, so availability moves
          with the dates you choose inside the map.
        </p>
      </div>
      <Disclosure compact />
      <div className="map-frame">
        <iframe
          title={`Map of hotels near ${label}`}
          src={src}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
