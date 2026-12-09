import Link from "next/link";
import { allGuides, guidePath } from "@/content";
import { blogCategories, posts } from "@/content/blog";
import { guideHero, photos } from "@/content/photos";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export const metadata = pageMetadata({
  title: "Florida cruise hotel blog",
  description:
    "Articles on Florida cruise hotels: park-and-cruise, port terminals, airport transfers, and the night before you sail.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">Blog</p>
          <h1>Notes for the night before</h1>
          <p className="lede">
            Practical pieces on Florida cruise hotels, terminals, and timing. The evergreen
            checklists stay at their original guide addresses and are listed here too.
          </p>
        </header>
        <ul className="text-links">
          {blogCategories.map((category) => (
            <li key={category.slug}>
              <Link href={`/blog/category/${category.slug}`}>{category.name}</Link>
            </li>
          ))}
        </ul>
        <ul className="blog-grid">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </ul>
        <section className="home-section">
          <h2>Planning guides</h2>
          <p>These URLs stay put. They are the longer references the articles point to.</p>
          <ul className="blog-grid">
            {allGuides.map((guide) => (
              <li key={guide.slug}>
                <Link className="blog-card" href={guidePath(guide)}>
                  <SiteImage photo={photos[guideHero[guide.slug]]} sizes="(max-width: 700px) 100vw, 360px" />
                  <span className="card-copy">
                    <small>Guide</small>
                    <strong>{guide.h1}</strong>
                    <span>{guide.description}</span>
                    <span className="read-more">Read more</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
