import Link from "next/link";
import type { LinePortDetails as Details, Port } from "@/content/types";
import { HotelGrid } from "@/components/HotelGrid";
import { Stay22Map } from "@/components/Stay22Map";

/**
 * One departure port for a cruise line, laid out the way cruise lines
 * present their own port pages: terminal and port facts first, then the
 * airport ride, other transport, and the hotels that fit that terminal.
 */
export function LinePortDetails({
  details,
  port,
  lineSlug,
}: {
  details: Details;
  port: Port;
  lineSlug: string;
}) {
  const hotels = details.hotelIds
    .map((id) => port.hotels.find((hotel) => hotel.id === id))
    .filter((hotel) => hotel !== undefined);
  const campaign = `${lineSlug}_${details.id}`;
  const prefix = `${details.id}-`;

  return (
    <section className="port-details" id={details.id} aria-labelledby={`${prefix}heading`}>
      <div className="section-head">
        <p className="eyebrow">{details.role}</p>
        <h2 id={`${prefix}heading`}>
          {details.label} cruise port details: <Link href={`/${port.slug}`}>{port.name}</Link>
        </h2>
      </div>

      <div className="detail-panel">
        <h3>Terminal and port information</h3>
        <p>{details.terminalIntro}</p>
        <div className="detail-grid">
          <div className="detail-card">
            <p className="detail-label">Terminal addresses</p>
            <ul className="plain-list">
              {details.terminals.map((terminal) => (
                <li key={terminal.name}>
                  <strong>{terminal.name}</strong>
                  <br />
                  {terminal.address}
                </li>
              ))}
            </ul>
            {details.addressNote ? <p className="fine">{details.addressNote}</p> : null}
          </div>
          <div className="detail-card">
            <p className="detail-label">Nearest airport</p>
            <p>
              <strong>
                {details.airport.name} ({details.airport.code})
              </strong>
              <br />
              {details.airport.address}
            </p>
          </div>
          <div className="detail-card">
            <p className="detail-label">Parking</p>
            {details.parking.map((line) => (
              <p key={line.slice(0, 40)}>{line}</p>
            ))}
            {details.parkingLink ? (
              <p>
                <Link href={details.parkingLink.href}>{details.parkingLink.label}</Link>
              </p>
            ) : null}
          </div>
          <div className="detail-card">
            <p className="detail-label">Luggage storage</p>
            <p>{details.luggage}</p>
          </div>
        </div>
      </div>

      <div className="detail-panel">
        <h3>Taxi and rideshare</h3>
        <dl className="facts transfer-facts">
          <div>
            <dt>Route</dt>
            <dd>{details.transfer.route}</dd>
          </div>
          <div>
            <dt>Distance</dt>
            <dd>{details.transfer.distance}</dd>
          </div>
          <div>
            <dt>Fare</dt>
            <dd>{details.transfer.fare}</dd>
          </div>
        </dl>
        <p>{details.transfer.options}</p>
        <p className="fine">{details.transfer.note}</p>
      </div>

      {details.otherTransport.length > 0 ? (
        <div className="detail-panel">
          <h3>Other ways to reach the port</h3>
          {details.otherTransport.map((line) => (
            <p key={line.slice(0, 40)}>{line}</p>
          ))}
        </div>
      ) : null}

      <HotelGrid
        hotels={hotels}
        title={details.hotelTitle}
        intro={details.hotelIntro}
        campaign={campaign}
        headingId={`${prefix}hotels-heading`}
        sectionId={`${prefix}hotels`}
      />
      <Stay22Map
        lat={details.map.lat}
        lng={details.map.lng}
        label={details.map.label}
        zoom={details.map.zoom}
        campaign={campaign}
        headingId={`${prefix}map-heading`}
        title={`${details.label} hotels on the map`}
      />

      {details.links && details.links.length > 0 ? (
        <ul className="text-links">
          {details.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
