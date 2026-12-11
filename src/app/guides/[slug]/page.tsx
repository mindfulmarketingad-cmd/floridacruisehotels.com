import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { allGuides, getGuide, guidePath } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { guideHero, photos } from "@/content/photos";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: guidePath(guide),
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return (
    <ArticleView
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
        { name: guide.nav, path: guidePath(guide) },
      ]}
      kicker={guide.kicker}
      title={guide.h1}
      intro={guide.intro}
      sections={guide.sections}
      faqs={guide.faqs}
      photo={photos[guideHero[guide.slug]]}
      description={guide.description}
      path={guidePath(guide)}
      updated={guide.updated}
    />
  );
}
