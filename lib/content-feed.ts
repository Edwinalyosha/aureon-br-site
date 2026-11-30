// content-feed.ts: articles from any CONTENT-API source (Overrank or HIVE_Content_API).
// Copy to lib/content-feed.ts in a Next.js App Router site (15 or 16). No dependencies.
// Env: CONTENT_API_URL (default Overrank), CONTENT_SITE (bare domain, required).
// Spec: kit/seo-content/CONTENT-API.md in the MTECH repo.

const API =
  process.env.CONTENT_API_URL ?? "https://www.overrank.ai/api/articles/public";
const SITE = process.env.CONTENT_SITE ?? "";
export const REVALIDATE = 900; // 15 minutes

const SLUG = /^[a-z0-9-]{1,200}$/;

export interface FeedItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  metaDescription: string | null;
  thumbnailUrl: string | null;
  publishedAt: string;
  readingTime: number | null;
  updatedAt?: string | null; // ext
  track?: "question" | "local" | null; // ext
  topic?: string | null; // ext
}

export interface FeedArticle extends FeedItem {
  content: string;
  wordCount: number | null;
  siteName: string;
  faqs: { question: string; answer: string }[];
  relatedArticles: {
    id: string;
    title: string;
    slug: string;
    thumbnailUrl: string | null;
    readingTime: number | null;
  }[];
  ctaButton?: { enabled: boolean; url: string; label: string };
  moneyPage?: { url: string; label: string } | null; // ext
  author?: { name: string; role: string; url?: string } | null; // ext
  sources?: { title: string; url: string }[]; // ext
}

export const isValidSlug = (slug: string) => SLUG.test(slug);

/** Every published article, newest first. [] on any error so /blog never breaks. */
export async function getArticles(): Promise<FeedItem[]> {
  if (!SITE) return [];
  try {
    const res = await fetch(`${API}?site=${encodeURIComponent(SITE)}`, {
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.articles) ? data.articles : [];
  } catch {
    return [];
  }
}

/** One article. null = not in the feed. Other errors throw so Next.js keeps the cached copy. */
export async function getArticle(slug: string): Promise<FeedArticle | null> {
  if (!SITE || !isValidSlug(slug)) return null;
  const res = await fetch(
    `${API}?site=${encodeURIComponent(SITE)}&slug=${slug}`,
    { next: { revalidate: REVALIDATE } }
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Content API ${res.status}`);
  return res.json();
}

/** Adds an id to each h2 and returns table-of-contents entries. */
export function withHeadingIds(html: string) {
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const out = html.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/g,
    (_m, attrs: string, inner: string) => {
      const text = inner
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .trim();
      let id =
        text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) ||
        "section";
      while (used.has(id)) id += "-2";
      used.add(id);
      toc.push({ id, text });
      return `<h2${attrs} id="${id}">${inner}</h2>`;
    }
  );
  return { html: out, toc };
}

/** The local business, as it should appear as publisher in Article schema. */
export interface Business {
  name: string;
  url: string; // https://example.com (no trailing slash)
  type?: string; // schema.org type, e.g. "AutoRepair", "LocalBusiness"
  telephone?: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
}

/** Article + FAQPage JSON-LD. Render each with <script type="application/ld+json">. */
export function articleSchemas(a: FeedArticle, biz: Business, path = "/blog") {
  const url = `${biz.url}${path}/${a.slug}`;
  const publisher = {
    "@type": biz.type ?? "LocalBusiness",
    name: biz.name,
    url: biz.url,
    ...(biz.telephone && { telephone: biz.telephone }),
    ...(biz.address && { address: { "@type": "PostalAddress", ...biz.address } }),
  };
  const out: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.metaDescription ?? a.excerpt ?? undefined,
      image: a.thumbnailUrl ?? undefined,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt ?? a.publishedAt,
      author: a.author
        ? { "@type": "Person", name: a.author.name, jobTitle: a.author.role, url: a.author.url }
        : { "@type": "Organization", name: biz.name, url: biz.url },
      publisher,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
  ];
  if (a.faqs?.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return out;
}

/** Safe string for dangerouslySetInnerHTML inside a JSON-LD script tag. */
export const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/** Sitemap entries for every article. Spread into app/sitemap.ts (export const revalidate = 3600). */
export async function articleSitemap(baseUrl: string, path = "/blog") {
  return (await getArticles()).map((a) => ({
    url: `${baseUrl}${path}/${a.slug}`,
    lastModified: new Date(a.updatedAt ?? a.publishedAt),
  }));
}
