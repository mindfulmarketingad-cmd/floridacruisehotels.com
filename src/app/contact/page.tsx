import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHER } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const metadata = pageMetadata({
  title: "Contact Florida Cruise Hotels",
  description:
    "Contact the Florida Cruise Hotels Editorial Team in Alpharetta, Georgia, for corrections, terminal updates, and partnership notes.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">Contact</p>
        <h1>Contact</h1>
        <p>
          {PUBLISHER.name}
          <br />
          {PUBLISHER.locality}, {PUBLISHER.region}
        </p>
        <p>
          Email{" "}
          <a href={`mailto:${PUBLISHER.email}`}>{PUBLISHER.email}</a> for a correction, a terminal
          change, or a question about the site. Include the page address and the sailing month if
          the note is about a hotel or a port.
        </p>
        <p>
          This inbox is for the publisher. It cannot change a cruise booking, a hotel reservation,
          or a port parking charge. Those belong to the cruise line, the hotel, or the port.
        </p>
      </article>
    </>
  );
}
