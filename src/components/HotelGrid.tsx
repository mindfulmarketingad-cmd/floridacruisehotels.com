import Link from "next/link";
import { stay22HotelLink } from "@/lib/affiliates";
import type { Hotel } from "@/content/types";
import { Disclosure } from "@/components/Disclosure";

export function HotelGrid({
  hotels,
  title,
  intro,
  campaign,
}: {
  hotels: Hotel[];
  title: string;
  intro?: string;
  campaign: string;
}) {
  if (hotels.length === 0) return null;
  return (
    <section className="hotel-block" aria-labelledby="hotel-heading">
      <div className="section-head">
        <h2 id="hotel-heading">{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      <Disclosure compact />
      <ul className="hotel-grid">
        {hotels.map((hotel) => (
          <li key={hotel.id}>
            <article className="hotel-card">
              <p className="eyebrow">{hotel.area}</p>
              <h3>{hotel.name}</h3>
              <p className="hotel-address">{hotel.address}</p>
              <p>{hotel.note}</p>
              <a
                className="button"
                href={stay22HotelLink(hotel, campaign)}
                rel="sponsored noopener noreferrer"
              >
                Check rates for {hotel.name}
              </a>
            </article>
          </li>
        ))}
      </ul>
      <p className="fine">
        Rates, shuttle times, and parking packages change. The button searches the hotel through
        Stay22. It is not a direct reservation with the property. See also the{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
      </p>
    </section>
  );
}
