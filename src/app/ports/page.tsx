import Link from "next/link";
import { ports, portPath } from "@/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Ports", path: "/ports" },
];

export const metadata = pageMetadata({
  title: "Florida cruise ports",
  description:
    "Compare Florida cruise ports and the hotels that match them, from Port Canaveral and PortMiami to JAXPORT and Key West.",
  path: "/ports",
});

export default function PortsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">All ports</p>
          <h1>Florida cruise ports and their hotels</h1>
          <p className="lede">
            Seven port hubs. Each one has its own pages for park-and-cruise, shuttles, the
            airport, parking, restaurants, and the terminal list. Start with the city on your
            boarding pass.
          </p>
        </header>
        <ul className="port-grid">
          {ports.map((port) => (
            <li key={port.slug}>
              <Link className="port-card" href={portPath(port)}>
                <span className="port-code">{port.airportCode}</span>
                <strong>{port.name}</strong>
                <span>{port.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
