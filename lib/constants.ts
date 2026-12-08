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

// AUDB bills extra AI minutes at $0.25 on the next bill (Missed Calls handoff, 2026-12-08); emails at 80% and 100%.
export const OVERAGE_PER_MINUTE = 0.25;

// Missed Calls (AUDB LIVE 2026-12-08; hive/handoffs/2026-12-08-AUDB-ABRG-missed-calls-plan.md). Replaces Catch $99
// on the site; "Catch" now only names old custom deals. The trial is AUDB's: card at sign-up, nothing charged for
// 14 days or the first 60 AI minutes (whichever comes first), reminder email 2 days before it ends. The AI never
// stops: if the 60 minutes run out early, the plan starts then. No phone app, no ringing, no calling out, no texts.
export const MISSED_CALLS = {
  monthly: 69,
  trialDays: 14,
  trialMinutes: 60,
  reminderDaysBefore: 2,
  refundDays: 30,
  users: 1,
  href: "https://app.aureonnbridge.com/signup?plan=missed_calls",
  cta: "Try it free for 14 days",
  // AUDB's exact trial line (Checkout, sign-up, emails). Keep the site consistent with it.
  trialLine:
    "Free for 14 days or your first 60 AI minutes, whichever comes first. Then $69 / month, charged to this card. " +
    "Cancel any time before then in Billing and you pay nothing.",
};

export const PRICING_TERMS = [
  "No setup fees. Billed monthly in advance. Month-to-month, no long-term contract.",
  "Missed Calls: cancel any time in Billing. Pipeline: 30 days' notice; Momentum: 60. You keep your data, exported on request.",
  "Rates for existing clients rise at most once a year, by no more than 5%, with 30 days' notice.",
];

// Low to high: Missed Calls is the plan on sale today; each step up adds a bigger job.
// Lineup: hive/handoffs/2026-11-26-ABRG-pricing-lineup.md + 2026-12-08 Missed Calls. Line $30 and Line + AI $99
// are sold by AUDB (founding offer on /for-shops); they join this table at Stage 3 (Edwin's legal review).
// A plan moves from "coming-soon" to "available" only when the piece it depends on works:
//   Pipeline → Tekmetric sync · Momentum → after Pipeline.
export const PRICING_TIERS: PricingTier[] = [
  {
    id: "missed_calls",
    name: "Missed Calls",
    tagline: "Keep your number. Try it free for 14 days.",
    monthly: 69,
    includedMinutes: 200,
    status: "available",
    availability: "Available now · 14 days free",
    noticeDays: 0,
    description:
      "Keep your number and your phones. Forward the calls you can't answer to your Aureon number: the AI receptionist answers them, takes the message and emails it to you.",
    features: [
      "AI answers the calls you forward from your current number",
      "Takes the caller's name, number and what they need, and can note the vehicle when set up for your shop",
      "Each message emailed to you",
      "Callback list in your web dashboard",
      "English, or English and Spanish",
      "1 user. No phone app needed",
    ],
    highlighted: true,
    signup: { href: MISSED_CALLS.href, label: MISSED_CALLS.cta },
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
      "Everything in Missed Calls, plus your business line in the Aureon Phone app and reminders, reviews and campaigns that go out on their own.",
    features: [
      "Everything in Missed Calls",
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
