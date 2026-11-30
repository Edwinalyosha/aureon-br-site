import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getArticles } from "@/lib/content-feed";

// Articles are written and approved in RANK and served from its feed; this page only lists them.
export const revalidate = 900;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain answers for independent auto repair shop owners on phones, missed calls and after-hours answering, from the team at Aureon Bridge.",
  alternates: { canonical: "/blog" },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function BlogPage() {
  const articles = (await getArticles()).sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );

  return (
    <div className="bg-white min-h-[70dvh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <SectionLabel>Blog</SectionLabel>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
          For shop owners who are tired of missing calls.
        </h1>
        <p className="text-grey text-base leading-relaxed mb-12 max-w-2xl">
          Straight answers on phones, missed calls and after-hours answering at an
          independent shop.
        </p>

        {articles.length === 0 ? (
          <p className="border-l-4 border-gold bg-cream px-5 py-4 text-sm text-grey">
            Articles for shop owners, coming soon.
          </p>
        ) : (
          <ul className="space-y-6">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="block border-l-4 border-gold bg-cream px-6 py-6 hover:-translate-y-0.5 transition-transform"
                >
                  <h2 className="text-lg sm:text-xl font-bold text-navy mb-2">{a.title}</h2>
                  {a.excerpt && <p className="text-sm text-grey leading-relaxed mb-3">{a.excerpt}</p>}
                  <p className="text-xs text-grey/70">
                    {fmt(a.updatedAt ?? a.publishedAt)}
                    {a.readingTime ? ` · ${a.readingTime} min read` : ""}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
