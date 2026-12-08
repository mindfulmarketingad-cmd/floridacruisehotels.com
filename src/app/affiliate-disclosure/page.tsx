import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { STAY22_AID, VIATOR_MCID, VIATOR_PID } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Affiliate disclosure", path: "/affiliate-disclosure" },
];

export const metadata = pageMetadata({
  title: "Affiliate disclosure",
  description:
    "Florida Cruise Hotels earns commissions from Stay22 hotel links and Viator tours. Rates and schedules still have to be confirmed.",
  path: "/affiliate-disclosure",
});

export default function DisclosurePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">Disclosure</p>
        <h1>Affiliate disclosure</h1>
        <p>
          Florida Cruise Hotels is an affiliate site. Some links earn a commission if you book.
          That commission is paid by the partner, not added to your rate. You should still compare
          the total, including parking and taxes, before you reserve.
        </p>
        <h2>Stay22</h2>
        <p>
          Hotel maps and the buttons labeled as rate checks are Stay22 links. The affiliate id
          used on this site is {STAY22_AID}. Stay22 may send you to a booking site such as
          Booking.com, Expedia, or Hotels.com. The map is an embedded Stay22 page. Their site has
          its own cookies and privacy policy once it loads.
        </p>
        <h2>Viator</h2>
        <p>
          Tour and transfer links go to Viator with partner id {VIATOR_PID} and mcid {VIATOR_MCID}.
          A tour that looks convenient can still return after your boarding window. Read the end
          time before you buy.
        </p>
        <h2>Advertising</h2>
        <p>
          Google AdSense may show ads. AdSense uses cookies as described in the privacy policy.
          Ads are not endorsements of a hotel, a parking garage, or a cruise line.
        </p>
        <h2>What the commission does not cover</h2>
        <p>
          We do not control hotel rates, shuttle schedules, park-and-cruise rules, or port parking
          prices. A page can be accurate about where a hotel sits and still be wrong about this
          week's package. Confirm the offer with the hotel or the port.
        </p>
      </article>
    </>
  );
}
