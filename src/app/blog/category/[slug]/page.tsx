import { notFound } from "next/navigation";
import { blogCategories, postsByCategory } from "@/content/blog";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = blogCategories.find((item) => item.slug === slug);
  if (!category) return {};
  return pageMetadata({
    title: category.title,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = blogCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: category.name, path: `/blog/category/${category.slug}` },
  ];
  const list = postsByCategory(category.slug);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <article>
        <header className="page-hero">
          <p className="eyebrow">Category</p>
          <h1>{category.name}</h1>
          <p className="lede">{category.description}</p>
        </header>
        <ul className="blog-grid">
          {list.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </ul>
      </article>
    </>
  );
}
