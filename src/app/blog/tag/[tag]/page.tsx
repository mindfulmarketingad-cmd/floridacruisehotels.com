import { notFound } from "next/navigation";
import { allTags, postsByTag } from "@/content/blog";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return allTags().map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  if (!allTags().includes(tag)) return {};
  const label = tag.replaceAll("-", " ");
  return pageMetadata({
    title: `${label} cruise hotel posts`,
    description: `Florida cruise hotel articles tagged ${label}, covering where to stay, how to reach the port, and what to confirm before you sail.`,
    path: `/blog/tag/${tag}`,
  });
}

export default async function BlogTagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  if (!allTags().includes(tag)) notFound();
  const label = tag.replaceAll("-", " ");
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: label, path: `/blog/tag/${tag}` },
  ];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">Tag</p>
          <h1>{label}</h1>
          <p className="lede">Posts that mention {label}.</p>
        </header>
        <ul className="blog-grid">
          {postsByTag(tag).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </ul>
      </article>
    </>
  );
}
