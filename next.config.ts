import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
  // RANK's article feed (lib/content-feed.ts). Baked in at build time so the VPS needs no new env vars;
  // a local `CONTENT_SITE=rank-test.invalid npm run dev` still overrides it for testing. Never ship rank-test.invalid.
  env: {
    CONTENT_SITE: process.env.CONTENT_SITE ?? "aureonnbridge.com",
    CONTENT_API_URL: process.env.CONTENT_API_URL ?? "https://n8n.sagehive.cloud/webhook/rank/content",
  },
  async redirects() {
    return [
      // The no-card trial was replaced by the founding offer on /for-shops (AUDB handoff 2026-11-30).
      { source: "/trial", destination: "/for-shops", permanent: true },
    ];
  },
};

export default nextConfig;
