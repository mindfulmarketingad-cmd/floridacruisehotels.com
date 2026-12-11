import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { allLines, getLine, getPort, linePath, portPath } from "@/content";
import { pageMetadata } from "@/lib/seo";
import { lineHero, photos } from "@/content/photos";
import { LinePortDetails } from "@/components/LinePortDetails";
import { CONTENT_REVIEWED } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return allLines.map((line) => ({ slug: line.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const line = getLine(slug);
  if (!line) return {};
  return pageMetadata({
    title: line.title,
    description: line.description,
    path: linePath(line),
  });
}

export default async function CruiseLinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const line = getLine(slug);
  if (!line) notFound();
  const related = line.portSlugs
    .map((portSlug) => getPort(portSlug))
    .filter((port) => port !== undefined);

  return (
    <ArticleView
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Cruise lines", path: "/cruise-lines" },
        { name: line.name, path: linePath(line) },
      ]}
      kicker={line.kicker}
      title={line.h1}
      photo={photos[lineHero[line.slug]]}
      intro={line.intro}
      sections={line.sections}
      faqs={line.faqs}
      actions={line.cta}
      description={line.description}
      path={linePath(line)}
      updated={line.updated}
      reviewed={
        line.portDetails ? `Checked ${CONTENT_REVIEWED}. Confirm the terminal on your boarding documents.` : undefined
      }
    >
      {line.portDetails?.map((details) => {
        const port = getPort(details.portSlug);
        if (!port) return null;
        return <LinePortDetails key={details.id} details={details} port={port} lineSlug={line.slug} />;
      })}
      <section className="place-list">
        <h2>Florida ports for {line.name}</h2>
        <ul>
          {related.map((port) => (
            <li key={port.slug}>
              <h3>
                <Link href={portPath(port)}>{port.name}</Link>
              </h3>
              <p>{port.summary}</p>
              <p>{port.driveSummary}</p>
            </li>
          ))}
        </ul>
      </section>
    </ArticleView>
  );
}
