import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHER } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Privacy", path: "/privacy" },
];

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Florida Cruise Hotels uses cookies, affiliate partners, and advertising, and how to reach the publisher in Alpharetta, Georgia.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy policy</h1>
        <p>This policy describes floridacruisehotels.com, published by {PUBLISHER.name} in {PUBLISHER.locality}, {PUBLISHER.region}. It was last updated in December 2026.</p>
        <h2>What we collect</h2>
        <p>
          The site is a collection of static pages. It does not ask you to create an account. If
          you email {PUBLISHER.email}, we receive whatever you put in that message and use it to
          reply. Do not send passport numbers or payment card numbers.
        </p>
        <h2>Cookies and advertising</h2>
        <p>
          Google AdSense may set cookies to show and measure ads. Google's description of
          advertising cookies is at{" "}
          <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>.
          You can control personalized ads through Google's ad settings.
        </p>
        <h2>Affiliate partners</h2>
        <p>
          Stay22 maps load inside the page from stay22.com and can set their own cookies. Viator
          links take you to viator.com, which has its own cookies and privacy policy. Those
          companies process the booking if you make one. We receive aggregate reporting about
          affiliate bookings, not your full payment details.
        </p>
        <h2>Hosting</h2>
        <p>
          The site is hosted on Vercel. The host may keep standard server logs, such as IP
          address, browser type, and the page requested, for security and operations.
        </p>
        <h2>Children</h2>
        <p>
          The site is written for adults booking travel. It is not directed at children under 13,
          and we do not knowingly collect their personal information.
        </p>
        <h2>Your requests</h2>
        <p>
          Email {PUBLISHER.email} to ask what we hold from a message you sent, or to ask us to
          delete that correspondence. We do not sell personal information.
        </p>
      </article>
    </>
  );
}
