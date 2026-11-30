import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, PhoneMissed, Wrench, DollarSign } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CalloutBlock } from "@/components/ui/CalloutBlock";
import { DiagonalDivider } from "@/components/ui/DiagonalDivider";
import { FadeUp } from "@/components/ui/FadeUp";
import { ParticleField } from "@/components/ui/ParticleField";
import { CONTACT, CTA, FOUNDING_OFFER } from "@/lib/constants";

// The cold-call follow-up page. Sells the founding offer (card first, on AUDB's sign-up page).
// Search visitors land on /after-hours-answering instead, which leads with a free consultation.
export const metadata: Metadata = {
  title: "AI Receptionist for Auto Repair Shops",
  description:
    "Your shop's line on your phone, with an AI receptionist for the calls you miss. Founding price $79/month for the first 10 shops, 30-day refund.",
  alternates: { canonical: "/for-shops" },
  robots: { index: true, follow: true },
};

// The 60-second version: three short columns a manager can read on a phone.
const SUMMARY = [
  {
    icon: <PhoneMissed size={22} />,
    title: "The problem",
    points: [
      "Calls come in while everyone's busy with customers or cars",
      "Most callers don't leave a voicemail",
      "They call the next shop instead",
    ],
  },
  {
    icon: <Wrench size={22} />,
    title: "What I set up",
    points: [
      "Your business line rings on your phone (Aureon Phone app, Android)",
      "When nobody picks up, the AI answers and takes name, number and what's wrong",
      "Emails you a summary and transcript after every AI call",
      "Keeps a callback list so nobody gets forgotten",
    ],
  },
  {
    icon: <DollarSign size={22} />,
    title: "What it costs",
    points: [
      `$${FOUNDING_OFFER.monthly} a month, locked in for as long as you stay`,
      `Founding price for the first ${FOUNDING_OFFER.places} shops only`,
      "No setup fee. Set up the same day",
      `Not happy in the first ${FOUNDING_OFFER.refundDays} days? Full refund`,
    ],
  },
];

export default function ForShopsPage() {
  return (
    <>
      {/* ── Section 1: Hero ──────────────────────────────────────────────── */}
      <section className="relative bg-navy text-white overflow-hidden">
        <ParticleField />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1
              className="hero-anim text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5"
              style={{ animationDelay: "0ms" }}
            >
              Thanks for taking my call. Here&apos;s what I meant.
            </h1>
            <p
              className="hero-anim text-base sm:text-lg text-cream/80 leading-relaxed mb-8"
              style={{ animationDelay: "150ms" }}
            >
              I put your shop&apos;s line on your phone, with an AI receptionist
              behind it. When nobody can get to the phone, the AI answers, takes
              the customer&apos;s details and emails you a summary. The first{" "}
              {FOUNDING_OFFER.places} shops get it for ${FOUNDING_OFFER.monthly} a
              month, locked in.
            </p>
            <a
              href="#the-short-version"
              className="hero-anim inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-cream transition-colors"
              style={{ animationDelay: "280ms" }}
            >
              See the 60-second version <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </section>

      <DiagonalDivider from="#1A1A2E" to="#ffffff" />

      {/* ── Section 2: The 60-second version ─────────────────────────────── */}
      <section id="the-short-version" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel>The 60-Second Version</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-10 max-w-xl">
              Your customers call the same number. The missed calls stop getting lost.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {SUMMARY.map((col, i) => (
              <FadeUp key={col.title} delay={i * 80}>
                <div className="border-l-4 border-gold bg-cream px-6 py-6 h-full">
                  <div className="text-gold mb-3">{col.icon}</div>
                  <h3 className="text-base font-bold text-navy mb-3">{col.title}</h3>
                  <ul className="space-y-2">
                    {col.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold" />
                        <span className="text-sm text-grey leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={240}>
            <p className="text-sm text-grey max-w-2xl">
              Set up the same day: your business number, the Aureon Phone app
              (Android, in testing on Google Play) and the AI receptionist. You
              can keep the number customers already have by forwarding it.
            </p>
          </FadeUp>
        </div>
      </section>

      <DiagonalDivider from="#ffffff" to="#FAF7F0" flip />

      {/* ── Section 3: One proof point ───────────────────────────────────── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel>In Practice</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-8 max-w-xl">
              Already running at a shop like yours.
            </h2>
          </FadeUp>

          <FadeUp delay={80}>
            <CalloutBlock className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-gold mb-3">
                Running live at a Maryland independent shop
              </p>
              <p className="text-sm text-grey leading-relaxed">
                Our first auto repair client is an independent shop in Maryland. The AI answers the
                calls the shop can&apos;t get to, and we built the shop a website
                assistant that books appointments, email follow-up, Google Ads
                and a dashboard that shows it all in one place.
              </p>
            </CalloutBlock>
          </FadeUp>
        </div>
      </section>

      <DiagonalDivider from="#FAF7F0" to="#1A1A2E" flip />

      {/* ── Section 4: Founding offer ────────────────────────────────────── */}
      <section id="founding" className="bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel light>Founding Offer</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4 max-w-xl">
              ${FOUNDING_OFFER.monthly} a month, for the first {FOUNDING_OFFER.places} shops.
            </h2>
            <p className="text-cream/70 text-base leading-relaxed mb-10 max-w-xl">
              {FOUNDING_OFFER.plan} for ${FOUNDING_OFFER.monthly} a month, locked in for as
              long as you stay. Sign up with a card and we set you up the same day.
              Not happy in the first {FOUNDING_OFFER.refundDays} days? You get a full
              refund. Want to show your owner first? Book a call and we&apos;ll walk
              through it together.
            </p>
          </FadeUp>

          <FadeUp delay={100}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={FOUNDING_OFFER.href}
                className="inline-flex items-center gap-2 bg-gold hover:bg-goldlight text-white text-sm font-semibold px-8 py-4 transition-colors"
              >
                {FOUNDING_OFFER.cta} →
              </a>
              <Link
                href={CTA.primary.href}
                className="inline-flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-white text-sm font-semibold px-8 py-4 transition-colors"
              >
                {CTA.primary.label} →
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={200}>
            <p className="mt-8 text-xs text-cream/40 max-w-md">
              Or call me directly at{" "}
              <a href={CONTACT.phoneHref} className="text-cream/60 hover:text-cream underline">
                {CONTACT.phoneDisplay}
              </a>
              . Renews monthly; cancel any time in Billing. You keep your data no matter what.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
