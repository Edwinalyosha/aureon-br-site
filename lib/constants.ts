import type { NavItem, Service, PricingTier } from "@/types";

export const NAV_LINKS: NavItem[] = [
  { label: "Services",      href: "/services" },
  { label: "How It Works",  href: "/#how-it-works" },
  { label: "Pricing",       href: "/pricing" },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Services",      href: "/services" },
  { label: "How It Works",  href: "/#how-it-works" },
  { label: "Pricing",       href: "/pricing" },
  { label: "Custom Builds", href: "/custom" },
  { label: "After-Hours Answering", href: "/after-hours-answering" },
  { label: "For Shops",     href: "/for-shops" },
  { label: "Blog",          href: "/blog" },
  { label: "Forwarding Setup", href: "/forwarding" },
  { label: "Contact",       href: "/contact" },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "Privacy Policy",   href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const SERVICES: Service[] = [
  {
    id: "booking",
    title: "Booking Automation",
    description:
      "AI-powered scheduling that handles inbound requests, confirms appointments, and sends reminders — without a single manual touchpoint.",
    icon: "calendar",
  },
  {
    id: "followup",
    title: "Automated Follow-Up",
    description:
      "Email and SMS sequences that nurture customers post-visit, request reviews, and re-engage lapsed clients on a schedule you set once and forget.",
    icon: "mail",
  },
  {
    id: "communication",
    title: "Customer Communication",
    description:
      "AI-assisted responses to inquiries and reviews, plus a conversational booking intake that feels human even when it's not.",
    icon: "message",
  },
  {
    id: "reporting",
    title: "Reporting & Visibility",
    description:
      "A single dashboard showing your booking rate, follow-up performance, review scores, and revenue trends — updated in real time.",
    icon: "chart",
  },
  {
    id: "crm",
    title: "CRM Integration",
    description:
      "Your customer data in one place, connected to every other tool we build. No more copying and pasting between systems.",
    icon: "network",
  },
];

// ─── Business details (single source for footer, contact page, structured data) ─
export const SITE_URL = "https://aureonnbridge.com";

export const CONTACT = {
  email: "info@aureonnbridge.com",
  phoneDisplay: "(240) 660-4547",
  phoneHref: "tel:+12406604547",
  // Aureon Bridge LLC's own address, exactly as on the IRS EIN letter (A2P texting reviewers check it).
  // Empty = not shown anywhere (footer, /contact, JSON-LD). Never use 6713 Ammendale Rd: that is Morgatech's.
  streetAddress: "",
  addressLocality: "",
  hours: [
    { days: "Monday–Friday", time: "8:00 am – 6:00 pm" },
    { days: "Saturday", time: "9:00 am – 2:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
  calendarUrl: "https://cal.com/edwin-ssekyondwa-pfuhrv/30min",
};

// Public demo line (AUDB "demo line SAFE", 2026-12-02; hive/handoffs/2026-12-02-ABRG-demo-number-go.md).
// Answers as "Ridgebrand Auto", an invented shop; up to 3 minutes a call. Missouri area code: never call it a
// Maryland number. It never quotes prices, so don't suggest asking for one. No Spanish mention until AUDB says so.
// Never use (240) 660-4547 or (667) 297-3927 here. Set to null to hide the "Hear it yourself" sections.
export const DEMO_PHONE: { display: string; href: string; shopName: string; maxMinutes: number } | null = {
  display: "(417) 228-4039",
  href: "tel:+14172284039",
  shopName: "Ridgebrand Auto",
  maxMinutes: 3,
};

// Aureon Phone app (Android) is in Google Play open testing (hive/handoffs/2026-12-02-ABRG-phone-app-in-testing.md).
// Say "early access" or "in testing"; never "on the Play Store", no Play badge, no "Get it on Google Play".
// When APHN/Edwin say it's public: swap url for the store page and add the badge (2026-11-26 handoff, Part B).
export const PHONE_APP = {
  status: "early access",
  url: "https://play.google.com/apps/testing/com.aureonbridge.phone",
};

// Founding offer for shops Edwin cold-calls (Edwin, 2026-11-30; hive/handoffs/2026-11-30-ABRG-founding-offer.md).
// Replaces the 7-day no-card trial. Card first on AUDB's sign-up page, which counts the 10 places and shows
// "all taken" + the regular price when they're gone, so the site never counts. Lives on /for-shops only
// (/trial redirects there). Inbound visitors still get a free consultation first (CTA below).
// 2026-12-02 (Edwin, hive/handoffs/2026-12-02-AUDB-ABRG-founding-12-months.md): $79 for the first 12 months, then
// the regular Line + AI price; never "for as long as you stay". Setup: the line works right away, the AI answers
// within one business day (never "set up the same day"). Every Line plan includes 1 user; extra people $20/month
// (AUDB, LIVE 2026-12-03).
export const FOUNDING_OFFER = {
  plan: "Line + AI",
  monthly: 79,
  lockMonths: 12,
  regularMonthly: 99,
  places: 10,
  refundDays: 30,
  extraUserMonthly: 20,
  href: "https://app.aureonnbridge.com/signup?offer=founding",
  cta: "Claim a founding spot",
};

// The contact form (primary) lands the lead in admin → Prospects; the calendar (secondary) is for
// people who would rather pick a time themselves. The secondary href is external: new tab.
export const CTA = {
  primary: { label: "Book a free consultation", href: "/contact" },
  secondary: { label: "Pick a time on our calendar", href: CONTACT.calendarUrl },
};

// Lead intake on the dashboard: website forms post here so the lead lands in admin → Prospects
// (and, with a phone number, on the callback list in the phone app). Contract: docs/lead-intake-api.md
// in the aureon repo. Browser calls from aureonnbridge.com are allowed by CORS.
export const LEAD_API_URL = "https://app.aureonnbridge.com/api/public/lead";

// Texting opt-in wording (A2P 10DLC registration). Must match the dashboard's
// lib/sms-consent-text.ts word for word, and the privacy/terms SMS sections.
export const SMS_CONSENT_TEXT =
  "Text me about my consultation and Aureon Bridge's services. Up to 4 msgs/month. Msg & data rates may apply. " +
  "Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.";

// Custom builds (/custom). DRAFT — Edwin hasn't decided to offer these yet (2026-11-10).
// Starter prices, expected to rise after the first few builds (~$3,000–6,000 build, $300–500/mo care).
// Change them here only; the page, pricing-page line and metadata all read from this.
export const CUSTOM_BUILDS = {
  href: "/custom",
  buildFrom: 1500,
  careFrom: 150,
  typicalWeeks: "2–4",
};

// TODO: confirm the overage rate after the Vapi per-minute cost check.
export const OVERAGE_PER_MINUTE = 0.25;

export const PRICING_TERMS = [
  "No setup fees. Billed monthly in advance. Month-to-month, no long-term contract.",
  "Cancel with 30 days' notice (60 days for Momentum). You keep your data, exported on request.",
  "Rates for existing clients rise at most once a year, by no more than 5%, with 30 days' notice.",
];

// Low to high: Catch is the plan on sale today; each step up adds a bigger job.
// Lineup approved by Edwin 2026-11-26 (hive/handoffs/2026-11-26-ABRG-pricing-lineup.md), Stage 1:
// Presence is gone; Catch becomes "Line + AI" at Stage 2, when AUDB says it's live in Stripe.
// A plan moves from "coming-soon" to "available" only when the piece it depends on works:
//   Pipeline → Tekmetric sync · Momentum → after Pipeline.
export const PRICING_TIERS: PricingTier[] = [
  {
    id: "catch",
    name: "Catch",
    tagline: "Never lose a missed call.",
    monthly: 99,
    includedMinutes: 150,
    status: "available",
    availability: "Available now",
    noticeDays: 30,
    description:
      "Keeps your number and your phone. When you can't pick up, the AI answers and tells you who called and why.",
    features: [
      "AI answers missed and after-hours calls on your current number",
      "Takes the caller's name, number and reason, and can note the vehicle when set up for your shop",
      "Summary and transcript emailed after every call",
      "Callback list in your dashboard",
      "Monthly missed-call report",
    ],
    highlighted: true,
  },
  {
    id: "pipeline",
    name: "Pipeline",
    tagline: "Bring customers back. Runs itself.",
    monthly: 349,
    includedMinutes: 600,
    status: "coming-soon",
    availability: "Coming soon · Tekmetric shops first",
    noticeDays: 30,
    description:
      "Everything in Catch, plus your business line in the Aureon Phone app and reminders, reviews and campaigns that go out on their own.",
    features: [
      "Everything in Catch",
      "Aureon Phone app (Android): your business line on your cell",
      "Texting with customers from your business number, once carrier registration is approved",
      "Syncs with your shop management system: customer details in texts and on the ring screen",
      "Appointment and service-due reminders",
      "Review requests after each repair",
      "2 campaigns a month, written for you",
    ],
  },
  {
    id: "momentum",
    name: "Momentum",
    tagline: "We do your marketing too.",
    monthly: 799,
    includedMinutes: 1000,
    status: "coming-soon",
    availability: "Coming soon · Limited places",
    noticeDays: 60,
    description:
      "Everything in Pipeline, plus people who do the follow-up and marketing for you.",
    features: [
      "Everything in Pipeline",
      "Follow-up calls to your customers, made for you",
      "Google Ads management and social media posts",
      "4 campaigns a month",
      "Monthly call with you",
    ],
  },
];
