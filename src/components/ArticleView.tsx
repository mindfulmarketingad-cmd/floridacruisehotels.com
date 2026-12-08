import type { ReactNode } from "react";
import Link from "next/link";
import type { Faq, Section } from "@/content/types";
import type { Photo } from "@/content/photos";
import { SiteImage } from "@/components/SiteImage";
import { breadcrumbJsonLd, faqJsonLd, type Crumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";

export function ArticleView({
  crumbs,
  kicker,
  title,
  intro,
  sections,
  faqs,
  photo,
  children,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: string;
  intro: string[];
  sections: Section[];
  faqs?: Faq[];
  photo?: Photo;
  children?: ReactNode;
}) {
  const data: Record<string, unknown>[] = [breadcrumbJsonLd(crumbs)];
  if (faqs && faqs.length > 0) data.push(faqJsonLd(faqs));
  return (
    <>
      <JsonLd data={data} />
      <Breadcrumbs crumbs={crumbs} />
      <article className="article">
        <header className="page-hero">
          {photo ? (
            <figure className="page-photo">
              <SiteImage photo={photo} priority sizes="(max-width: 800px) 100vw, 1120px" />
            </figure>
          ) : null}
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="lede">
              {paragraph}
            </p>
          ))}
        </header>
        {sections.map((section) => (
          <section key={section.heading} className="prose-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 64)}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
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
        {children}
        {faqs ? <FaqList faqs={faqs} /> : null}
      </article>
    </>
  );
}
