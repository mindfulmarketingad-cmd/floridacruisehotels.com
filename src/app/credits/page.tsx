import { allPhotos } from "@/content/photos";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Photo credits", path: "/credits" },
];

export const metadata = pageMetadata({
  title: "Photo credits",
  description:
    "Unsplash and Pexels photos used on Florida Cruise Hotels, with source URLs and the licenses that allow reuse.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="prose">
        <p className="eyebrow">Credits</p>
        <h1>Photo credits</h1>
        <p>
          Photographs are downloaded and stored in this site. They are not hotlinked. The logo,
          icons, and default social image are the publisher&apos;s own files. Stock photos are used
          under the Unsplash License or the Pexels License.
        </p>
        <ul>
          {allPhotos.map((photo) => (
            <li key={photo.src}>
              {photo.alt}. Source: <a href={photo.creditUrl}>{photo.creditName}</a>. License:{" "}
              <a href={photo.license}>{photo.license.replace("https://", "")}</a>.
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
