import Link from "next/link";
import { allGuides, guidePath } from "@/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export const metadata = pageMetadata({
  title: "Florida cruise hotel guides",
  description:
    "Night-before checklist, a plain explanation of park-and-cruise, and how port parking compares with leaving the car at a hotel.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">Guides</p>
          <h1>Before you book the hotel</h1>
          <p className="lede">
            Three decisions show up at every Florida cruise port: whether to stay the night
            before, whether the car sleeps at the hotel, and whether the port garage is the
            cleaner contract. These guides cover the decision. The port pages cover the streets.
          </p>
        </header>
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
      </article>
    </>
  );
}
