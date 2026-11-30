import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { articleSitemap } from "@/lib/content-feed";

// Articles come from RANK's feed; re-read it hourly.
export const revalidate = 3600;

// lastModified = the date the page's content last really changed. Update it in the same commit
// as the change, so Google only re-crawls pages that are new.
const PAGES: { path: string; updated: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "",                       updated: "2026-11-30", changeFrequency: "weekly",  priority: 1.0 },
  { path: "/after-hours-answering", updated: "2026-11-30", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact",               updated: "2026-11-30", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services",              updated: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pricing",               updated: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/for-shops",             updated: "2026-11-30", changeFrequency: "monthly", priority: 0.7 },
  { path: "/custom",                updated: "2026-11-30", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog",                  updated: "2026-11-30", changeFrequency: "weekly",  priority: 0.7 },
  { path: "/privacy",               updated: "2026-11-30", changeFrequency: "yearly",  priority: 0.2 },
  { path: "/terms",                 updated: "2026-11-30", changeFrequency: "yearly",  priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...PAGES.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: new Date(p.updated),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...(await articleSitemap(SITE_URL)),
  ];
}
