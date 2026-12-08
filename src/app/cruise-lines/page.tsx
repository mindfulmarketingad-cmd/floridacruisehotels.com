import Link from "next/link";
import { allLines, linePath } from "@/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Cruise lines", path: "/cruise-lines" },
];

export const metadata = pageMetadata({
  title: "Cruise line hotels in Florida",
  description:
    "Royal Caribbean, Carnival, Disney, Norwegian, and other lines mapped to the Florida ports they actually use.",
  path: "/cruise-lines",
});

export default function CruiseLinesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">Cruise lines</p>
          <h1>Hotels by cruise line</h1>
          <p className="lede">
            The line tells you the port. The port tells you the hotel. These pages connect a
            Florida sailing to the terminal geography that should decide where you sleep.
          </p>
        </header>
        <ul className="guide-grid">
          {allLines.map((line) => (
            <li key={line.slug}>
              <Link className="guide-card" href={linePath(line)}>
                <strong>{line.name}</strong>
                <span>{line.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
