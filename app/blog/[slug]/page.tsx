import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CONTACT, CTA, SITE_URL } from "@/lib/constants";
import { articleSchemas, getArticle, jsonLd, withHeadingIds, type Business } from "@/lib/content-feed";

// Articles come from RANK's feed (sanitized HTML: h2 h3 p ul ol li a strong em, no h1). Slugs under
// /blog belong to RANK: don't add pages here by hand. Cached 15 minutes; on a feed error the cached copy stays.
export const revalidate = 900;

type Props = { params: Promise<{ slug: string }> };

const BUSINESS: Business = {
  name: "Aureon Bridge",
  url: SITE_URL,
  type: "ProfessionalService",
  telephone: CONTACT.phoneDisplay,
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found" };
  const description = article.metaDescription ?? article.excerpt ?? undefined;
  return {
    title: article.title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${slug}`,
      title: article.title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { html, toc } = withHeadingIds(article.content);
  const date = article.updatedAt ?? article.publishedAt;

  return (
    <article className="bg-white">
      {articleSchemas(article, BUSINESS).map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <Link href="/blog" className="text-xs font-semibold text-gold hover:text-goldlight">
          ← All articles
        </Link>
        <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
          {article.title}
        </h1>
        <p className="text-sm text-grey mb-10">
          {article.author ? `${article.author.name}, ${article.author.role}` : "Aureon Bridge"}
          {" · "}
          <time dateTime={date}>{fmt(date)}</time>
          {article.readingTime ? ` · ${article.readingTime} min read` : ""}
        </p>

        {toc.length > 2 && (
          <nav aria-label="On this page" className="border-l-4 border-gold bg-cream px-5 py-4 mb-10">
            <p className="text-xs font-bold tracking-widest uppercase text-gold mb-3">On this page</p>
            <ol className="space-y-1.5 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-grey hover:text-gold">
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

        {article.faqs?.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-navy mb-6">Questions shop owners ask</h2>
            <div>
              {article.faqs.map((f) => (
                <details key={f.question} className="group border-b border-gray-100 py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                    <span className="text-sm font-semibold text-navy">{f.question}</span>
                    <span className="flex-shrink-0 w-5 h-5 border border-gold text-gold flex items-center justify-center text-xs font-bold group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <p className="text-sm text-grey leading-relaxed mt-4">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {article.sources && article.sources.length > 0 && (
          <section className="mt-10 text-xs text-grey">
            <p className="font-semibold text-navy mb-2">Sources</p>
            <ul className="space-y-1">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-goldlight underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.moneyPage && (
          <p className="mt-12 text-base text-navy">
            <Link href={article.moneyPage.url} className="font-semibold text-gold hover:text-goldlight">
              {article.moneyPage.label} for your shop →
            </Link>
          </p>
        )}
      </div>

      <section className="bg-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <SectionLabel light>Talk to us</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
            Find out how many calls your shop is missing.
          </h2>
          <p className="text-cream/70 text-base leading-relaxed mb-8">
            A free 30-minute consultation. We look at how your shop handles calls today and tell
            you straight whether it&apos;s worth fixing.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={CTA.primary.href}
              className="inline-flex items-center gap-2 bg-gold hover:bg-goldlight text-white text-sm font-semibold px-8 py-4 transition-colors"
            >
              {CTA.primary.label} →
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-sm font-medium text-cream/70 hover:text-cream"
            >
              Or say hello: {CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
