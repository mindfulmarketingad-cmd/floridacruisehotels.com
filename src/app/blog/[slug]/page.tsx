import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, relatedPosts } from "@/content/blog";
import { photos } from "@/content/photos";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { PUBLISHER, SITE_NAME, SITE_URL } from "@/lib/config";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata, type Crumb } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const photo = photos[post.image];
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.h1, path: `/blog/${post.slug}` },
  ];
  const related = relatedPosts(post.slug);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.h1,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: absoluteUrl(photo.src),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Organization",
      name: PUBLISHER.name,
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: PUBLISHER.locality,
        addressRegion: "GA",
        addressCountry: "US",
      },
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo.png") },
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), articleLd]} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <figure className="post-hero">
            <SiteImage photo={photo} priority sizes="(max-width: 800px) 100vw, 1120px" />
          </figure>
          <p className="eyebrow">{post.category.replaceAll("-", " ")}</p>
          <h1>{post.h1}</h1>
          <p className="reviewed">
            {post.date} · {PUBLISHER.name}, {PUBLISHER.locality}, {PUBLISHER.region}
          </p>
          {post.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="lede">
              {paragraph}
            </p>
          ))}
        </header>
        {post.sections.map((section) => (
          <section key={section.heading} className="prose-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            {section.links ? (
              <ul className="text-links">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <p>
          Tags:{" "}
          {post.tags.map((tag) => (
            <Link key={tag} href={`/blog/tag/${tag}`}>
              {tag}{" "}
            </Link>
          ))}
        </p>
        <section>
          <h2>Related reading</h2>
          <ul className="blog-grid">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
