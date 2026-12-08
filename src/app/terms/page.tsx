import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHER } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Terms", path: "/terms" },
];

export const metadata = pageMetadata({
  title: "Terms of use",
  description:
    "Terms for using Florida Cruise Hotels: information only, no booking contract, and affiliate relationships with Stay22 and Viator.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">Terms</p>
        <h1>Terms of use</h1>
        <p>
          These terms cover your use of floridacruisehotels.com, published by {PUBLISHER.name} in{" "}
          {PUBLISHER.locality}, {PUBLISHER.region}. If you use the site, you agree to them.
        </p>
        <h2>Information, not a booking</h2>
        <p>
          The pages are travel information. They are not an offer of a hotel room, a cruise, a
          parking space, or a tour. A reservation exists only when you complete it with the hotel,
          the cruise line, the port, or the tour seller. We are not a party to that contract and
          we cannot change it.
        </p>
        <h2>Accuracy</h2>
        <p>
          Terminal numbers, shuttle times, parking rates, and hotel policies change. We work from
          port-authority information and real hotel locations, and we tell you when something has
          to be confirmed. We do not warrant that a page is complete or current on the day you
          sail. Check your cruise documents and the hotel confirmation.
        </p>
        <h2>Affiliate links and ads</h2>
        <p>
          Some links are affiliate links, described on the affiliate disclosure page. Ads may be
          served by Google. A partner relationship does not make us the seller.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the site, attempt to break it, or copy the pages wholesale for another
          commercial site. You may link to any public page.
        </p>
        <h2>Liability</h2>
        <p>
          The site is provided as is. To the extent the law allows, {PUBLISHER.name} is not liable
          for missed ships, parking charges, shuttle no-shows, or other travel losses that follow
          from using the information here. Some places do not allow certain limitations. In those
          places, the limitation applies only as far as the law allows.
        </p>
        <h2>Law</h2>
        <p>
          These terms are governed by the laws of the State of Georgia, without regard to conflict
          of law rules. Questions can be sent to {PUBLISHER.email}.
        </p>
      </article>
    </>
  );
}
