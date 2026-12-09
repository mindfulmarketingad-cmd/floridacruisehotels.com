import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CONTENT_REVIEWED, PUBLISHER } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const metadata = pageMetadata({
  title: "About Florida Cruise Hotels",
  description:
    "Florida Cruise Hotels is published by the Florida Cruise Hotels Editorial Team in Alpharetta, Georgia. How the port guides are researched and how the site is funded.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">About</p>
        <h1>About this site</h1>
        <p>
          Florida Cruise Hotels is published by {PUBLISHER.name} in {PUBLISHER.locality},{" "}
          {PUBLISHER.region}. It is a directory for people who need a hotel near a Florida cruise
          port the night before or after a sailing, especially drivers comparing park-and-cruise
          with the port's own garage.
        </p>
        <h2>How the guides are put together</h2>
        <p>
          Port pages start from the port authority's terminal addresses and the geography around
          them: which exit, which island, which street of hotels. Hotel names are real properties
          in those neighborhoods. The notes describe location and what to ask. They are not
          reviews, scores, or a promise that a shuttle is free this week.
        </p>
        <p>
          When a price, a parking rule, or a shuttle schedule changes often, the page says to
          confirm it. The copy was checked in {CONTENT_REVIEWED}. Ships move between terminals.
          Your boarding documents outrank this site.
        </p>
        <h2>How the site is funded</h2>
        <p>
          Hotel maps and rate buttons are Stay22 affiliate links. Tour recommendations are Viator
          affiliate links. Display advertising is Google AdSense. A commission does not change the
          price you pay the hotel or the tour operator. The commercial relationship is explained
          on the affiliate disclosure page, and a short notice sits next to the maps and buttons.
        </p>
        <h2>What this site is not</h2>
        <p>
          It is not a travel agency, a cruise line, or a hotel. It does not take bookings, hold
          rooms, or operate shuttles. If a detail is wrong, write to {PUBLISHER.email}.
        </p>
      </article>
    </>
  );
}
