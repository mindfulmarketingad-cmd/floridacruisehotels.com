import Link from "next/link";
import { hotelsFor, portPath, ports } from "@/content";
import type { ClusterPage, Port } from "@/content/types";
import { CONTENT_REVIEWED } from "@/lib/config";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, faqJsonLd, formatDate, type Crumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { HotelGrid } from "@/components/HotelGrid";
import { JsonLd } from "@/components/JsonLd";
import { PortSubnav } from "@/components/PortSubnav";
import { Stay22Map } from "@/components/Stay22Map";
import { ViatorList } from "@/components/ViatorList";
import { ViatorProducts } from "@/components/ViatorProducts";
import { SiteImage } from "@/components/SiteImage";
import { SectionLinks, SectionTable } from "@/components/SectionExtras";
import { photos, portHero, portInline, type PhotoKey } from "@/content/photos";
import { productsForPage } from "@/lib/viator-catalog";

/** Topic pages where readers need the exact terminal street address for a GPS or a driver. */
const TERMINAL_LIST_PAGES = new Set(["", "cruise-lines-and-terminals", "getting-to-the-port", "cruise-parking"]);

function PlaceList({
  title,
  items,
}: {
  title: string;
  items: Port["restaurants"];
}) {
  return (
    <section className="place-list">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p className="eyebrow">{item.area}</p>
            <p>{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ClusterView({ port, page }: { port: Port; page: ClusterPage }) {
  const path = portPath(port, page);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: port.name, path: portPath(port) },
  ];
  if (page.slug) crumbs.push({ name: page.nav, path });

  const hotels = hotelsFor(port, page.hotelTags);
  const products = productsForPage(port.slug, page.slug);
  const photoKey = (page.slug === "" ? portHero[port.slug] : portInline[port.slug]) as PhotoKey | undefined;
  const photo = photoKey ? photos[photoKey] : undefined;
  const campaign = `${port.slug}_${page.slug || "overview"}`;
  const map = page.map ?? { lat: port.lat, lng: port.lng, label: port.mapLabel, zoom: 13 };
  const jsonLd: Record<string, unknown>[] = [breadcrumbJsonLd(crumbs)];
  if (page.faqs && page.faqs.length > 0) jsonLd.push(faqJsonLd(page.faqs));
  if (page.slug) {
    jsonLd.push(
      articleJsonLd({
        headline: page.h1,
        description: page.description,
        path,
        updated: page.updated,
        image: photo?.src,
      }),
    );
  }
  if (!page.slug) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": ["TouristDestination", "Place"],
      name: port.name,
      description: port.summary,
      url: absoluteUrl(path),
      touristType: "Cruise passengers",
      geo: {
        "@type": "GeoCoordinates",
        latitude: port.lat,
        longitude: port.lng,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: port.city,
        addressRegion: "FL",
        addressCountry: "US",
      },
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          {photo ? (
            <figure className="page-photo">
              <SiteImage photo={photo} priority={page.slug === ""} sizes="(max-width: 800px) 100vw, 1120px" />
            </figure>
          ) : null}
          <p className="eyebrow">{page.kicker}</p>
          <h1>{page.h1}</h1>
          {page.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="lede">
              {paragraph}
            </p>
          ))}
          <dl className="facts">
            <div>
              <dt>Airport</dt>
              <dd>
                {port.airportCode} · {port.airportName}
              </dd>
            </div>
            <div>
              <dt>Getting there</dt>
              <dd>{port.driveSummary}</dd>
            </div>
            <div>
              <dt>Lines</dt>
              <dd>{port.cruiseLines.join(", ")}</dd>
            </div>
          </dl>
          {page.updated ? (
            <p className="reviewed">
              Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </p>
          ) : null}
          <p className="reviewed">Checked {CONTENT_REVIEWED}. Confirm details for your sailing.</p>
        </header>
        <PortSubnav port={port} current={page.slug} />
        {page.sections.map((section) => (
          <section key={section.heading} className="prose-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 64)}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? <SectionTable table={section.table} /> : null}
            {section.links ? <SectionLinks links={section.links} /> : null}
          </section>
        ))}
        {TERMINAL_LIST_PAGES.has(page.slug) && port.terminals.length > 0 && (
          <section className="place-list">
            <h2>Terminal addresses</h2>
            <ul>
              {port.terminals.map((terminal) => (
                <li key={terminal.name}>
                  <h3>{terminal.name}</h3>
                  <p className="eyebrow">{terminal.address}</p>
                  <p>{terminal.notes}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {page.slug === "restaurants" ? (
          <PlaceList title="Places to eat" items={port.restaurants} />
        ) : null}
        {page.slug === "things-to-do" ? (
          <PlaceList title="Outings that fit a cruise timetable" items={port.activities} />
        ) : null}
        <HotelGrid
          hotels={hotels}
          title={page.hotelTitle ?? "Hotels to compare"}
          intro={page.hotelIntro}
          campaign={campaign}
        />
        {page.showMap !== false ? (
          <Stay22Map
            lat={map.lat}
            lng={map.lng}
            label={map.label}
            zoom={map.zoom}
            campaign={campaign}
          />
        ) : null}
        {products.length > 0 ? <ViatorProducts products={products} /> : <ViatorList picks={page.viator} />}
        {page.faqs ? <FaqList faqs={page.faqs} /> : null}
        <section className="related">
          <h2>More {port.shortName} guides</h2>
          <ul className="text-links">
            {port.pages
              .filter((item) => item.slug !== page.slug)
              .map((item) => (
                <li key={item.slug || "overview"}>
                  <Link href={portPath(port, item)}>{item.nav}</Link>
                </li>
              ))}
          </ul>
          <h2>Other Florida ports</h2>
          <ul className="text-links">
            {ports
              .filter((item) => item.slug !== port.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link href={portPath(item)}>{item.name}</Link>
                </li>
              ))}
          </ul>
        </section>
      </article>
    </>
  );
}
