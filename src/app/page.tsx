import Link from "next/link";
import { ports, portPath, allGuides, guidePath } from "@/content";
import { photos, portHero } from "@/content/photos";
import { SiteImage } from "@/components/SiteImage";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Disclosure } from "@/components/Disclosure";
import { PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/config";
import { pageMetadata, faqJsonLd } from "@/lib/seo";

const faqs = [
  {
    q: "Do I need a hotel the night before a Florida cruise?",
    a: "If you are flying in, or driving more than a couple of hours, yes. Embarkation mornings are earlier and more crowded than a normal hotel checkout. Sleeping near the correct terminal removes a highway from that morning.",
  },
  {
    q: "What is park-and-cruise?",
    a: "A hotel night plus a place to leave the car for the cruise, usually with a shuttle or rideshare to the ship. It is common at Port Canaveral and on 17th Street at Port Everglades. It is a weaker fit in downtown Miami and Key West. Confirm the number of parking days before you book.",
  },
  {
    q: "Which Florida cruise port is closest to an airport?",
    a: "Fort Lauderdale-Hollywood is beside Port Everglades, and Palm Beach International is a short hop from the Port of Palm Beach. Miami International is also close to PortMiami. Orlando International is about 45 minutes from Port Canaveral before Saturday traffic.",
  },
  {
    q: "Can I walk from a hotel to the ship?",
    a: "At Key West's Mallory Square hotels, yes. In Tampa's Channel District, almost, if you are traveling light. At PortMiami, no. The terminals are on Dodge Island. At JAXPORT there is no hotel at the gate.",
  },
  {
    q: "How does this site make money?",
    a: "Hotel maps and rate buttons are Stay22 affiliate links. Tour links are Viator affiliate links. Ads are Google AdSense. You do not pay extra. We do not invent rates, shuttle schedules, or reviews.",
  },
];

export const metadata = pageMetadata({
  title: "Florida cruise port hotels",
  description:
    "Find a hotel for the night before a Florida cruise. Port guides for Canaveral, Miami, Everglades, Tampa, Jacksonville, Palm Beach, and Key West.",
  path: "/",
});

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    email: PUBLISHER.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: PUBLISHER.locality,
      addressRegion: "GA",
      addressCountry: "US",
    },
    founder: { "@type": "Person", name: PUBLISHER.name },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Hotel guides for cruise passengers staying near Florida ports the night before or after a sailing.",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <>
      <JsonLd data={[organization, website, faqJsonLd(faqs)]} />
      <section className="home-hero">
        <div className="hero-media" aria-hidden="false">
          <SiteImage photo={photos.cruiseShips} priority fill sizes="100vw" />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-copy">
        <p className="eyebrow">Florida cruise ports</p>
        <h1>A hotel for the night before the ship.</h1>
        <p>
          Cruise passengers use these guides to sleep near the right terminal, compare
          park-and-cruise with the port garage, and avoid a Saturday morning drive from the wrong
          side of the state. Every port is its own set of pages. The hotels are real. The rates
          are not invented here.
        </p>
        <p>
          Published by {PUBLISHER.name} in {PUBLISHER.locality}, {PUBLISHER.region}.
        </p>
        </div>
        <svg className="wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 24c120 16 240 16 360 0s240-16 360 0 240 16 360 0 240-16 360 0v24H0z" />
        </svg>
      </section>

      <section className="home-section" aria-labelledby="ports-heading">
        <h2 id="ports-heading">Choose the port on your documents</h2>
        <p>The terminal city decides the hotel. A Miami beach photo will not get you to Cape Canaveral.</p>
        <ul className="port-grid">
          {ports.map((port) => (
            <li key={port.slug}>
              <Link className="port-card" href={portPath(port)}>
                <SiteImage photo={photos[portHero[port.slug]]} sizes="(max-width: 700px) 100vw, 280px" />
                <span className="port-code">{port.airportCode}</span>
                <strong>{port.name}</strong>
                <span>{port.summary}</span>
                <span>{port.driveSummary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section split">
        <div className="panel">
          <h2>Why stay the night before</h2>
          <p>
            Boarding windows open early, port roads stack up when more than one ship sails, and a
            GPS pin that only says the port name can send you to the wrong gate. A hotel near the
            correct entrance turns that into a short ride with the documents already in a folder.
          </p>
          <p>
            Park-and-cruise adds a place for the car. It is a contract: days of parking, vehicle
            height, and a ride to a specific terminal. If the hotel will not write those down, use
            the port garage or do not bring the car.
          </p>
          <p>
            <Link href="/guides/night-before-cruise-checklist">Night-before checklist</Link>
          </p>
        </div>
        <div className="panel">
          <h2>Featured park-and-cruise ports</h2>
          <p>
            The product is strongest where hotels and terminals share a neighborhood.
          </p>
          <ul className="text-links">
            <li>
              <Link href="/port-canaveral/park-and-cruise-hotels">Port Canaveral</Link>
            </li>
            <li>
              <Link href="/port-everglades/park-and-cruise-hotels">Port Everglades, 17th Street</Link>
            </li>
            <li>
              <Link href="/port-tampa-bay/park-and-cruise-hotels">Port Tampa Bay</Link>
            </li>
            <li>
              <Link href="/guides/park-and-cruise-explained">How the package should read</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="home-section">
        <h2>
          <Link href="/blog">From the blog</Link> and guides
        </h2>
        <ul className="guide-grid">
          {allGuides.map((guide) => (
            <li key={guide.slug}>
              <Link className="guide-card" href={guidePath(guide)}>
                <strong>{guide.h1}</strong>
                <span>{guide.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Disclosure />
      <FaqList faqs={faqs} />
    </>
  );
}
