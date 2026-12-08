import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CTAButton } from "@/components/ui/CTAButton";
import { DiagonalDivider } from "@/components/ui/DiagonalDivider";
import { FadeUp } from "@/components/ui/FadeUp";
import { CONTACT, CTA, MISSED_CALLS, PRICING_TERMS, PRICING_TIERS, SITE_URL } from "@/lib/constants";

// The inbound "money page": RANK's search articles link here (Edwin, 2026-11-30). Search visitors get
// a free consultation first. /for-shops stays the cold-call page. Facts come from Edwin's RANK interview
// (content engine/sites/ABRG/interview-2026-11-29.md) and prices only from lib/constants.ts.
const PLAN = PRICING_TIERS.find((t) => t.id === "missed_calls")!;

export const metadata: Metadata = {
  title: { absolute: "After-Hours Answering Service for Auto Repair Shops" },
  description: `An AI receptionist answers your shop's missed and after-hours calls on your current number and emails you who called. $${PLAN.monthly}/month, ${MISSED_CALLS.trialDays} days free.`,
  alternates: { canonical: "/after-hours-answering" },
};

const STEPS = [
  {
    title: "A customer calls your shop",
    body: "Your phones ring the way they do today: one person first, then the next, or everyone at once. If someone picks up, nothing changes.",
  },
  {
    title: "Nobody can get to it",
    body: "You're under a car, at the counter, or closed for the night. Instead of voicemail, the call forwards to your AI receptionist.",
  },
  {
    title: "The AI answers",
    body: "It picks up, asks what's going on, and takes their name, number and reason for calling. When it's set up for your shop, it can also note the vehicle.",
  },
  {
    title: "You get the details",
    body: "The message lands in your inbox, and the caller goes on your callback list. When you call back, you already know who it is and what they need.",
  },
];

const FITS = [
  "Returning customers calling about their car, an appointment or a pickup",
  "Calls that come in while everyone is busy with customers or cars",
  "Evenings and weekends, when the phone would just ring out",
  "Shops with no service advisor, where the owner or a tech answers the phone",
];

const NOT_YET = [
  "Diagnose a problem or quote a price over the phone. A new customer who needs a diagnosis is better off talking to you, so the AI takes the details for your callback.",
  "Read from your shop management system. That connection is in testing and comes with our Pipeline plan.",
  "Book after-hours drop-offs on its own. That's planned, not available today.",
  "Answer calls your team picks up. It only takes the ones nobody gets to.",
];

const FAQ = [
  {
    q: "Do I need a new phone number?",
    a: "No. You turn on call forwarding for unanswered calls with your phone carrier, so customers keep calling the number they already have. To stop it, you switch the forwarding back.",
  },
  {
    q: "How long does setup take?",
    a: "On your own, you tell the AI your hours and services in the dashboard, make a test call and turn on forwarding with a short code from your carrier; our forwarding page has the codes, including the one to turn it off. Book a free consultation and we do it with you in about 20 minutes.",
  },
  {
    q: "What does it cost?",
    a: `$${PLAN.monthly} a month with ${PLAN.includedMinutes} minutes of AI calls included, and the first ${MISSED_CALLS.trialDays} days are free. ${MISSED_CALLS.trialLine} No setup fee.`,
  },
  {
    q: "Is this the same as an automotive answering service?",
    a: "Yes, it does the same job: it answers your shop's calls and takes the message. The difference is that it's an AI that answers in your shop's name, and it only picks up the calls nobody at the shop gets to.",
  },
  {
    q: "Is an AI right for every call?",
    a: "No. It fits returning customers best. A new customer who needs a diagnosis usually wants a person, so the AI takes their details and you call them back with the shop's own knowledge.",
  },
  {
    q: "What happens if I cancel?",
    a: "The AI stops answering when the plan ends, and you switch your forwarding back. You keep your data; on request we export your call history.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "After-hours answering service for auto repair shops",
  serviceType: "AI phone answering service",
  url: `${SITE_URL}/after-hours-answering`,
  provider: { "@type": "ProfessionalService", name: "Aureon Bridge", url: SITE_URL },
  areaServed: { "@type": "Country", name: "United States" },
  offers: { "@type": "Offer", price: PLAN.monthly, priceCurrency: "USD", url: `${SITE_URL}/pricing` },
};

export default function AfterHoursAnsweringPage() {
  return (
    <>
      {[serviceSchema, faqSchema].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }}
        />
      ))}

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <SectionLabel light>Missed-Call Answering</SectionLabel>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
              After-hours answering service for auto repair shops.
            </h1>
            <p className="text-base sm:text-lg text-cream/80 leading-relaxed mb-8">
              When nobody at your shop can pick up, an AI receptionist answers on the
              number you already have. It finds out who&apos;s calling and why, then emails
              you the details so you can call back. ${PLAN.monthly} a month, free for the first {MISSED_CALLS.trialDays} days.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <CTAButton href={CTA.primary.href} variant="primary" className="text-base px-8 py-4">
                {CTA.primary.label}
              </CTAButton>
              <a
                href={CTA.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-cream/70 hover:text-cream transition-colors flex items-center gap-1.5"
              >
                {CTA.secondary.label} <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <DiagonalDivider from="#1A1A2E" to="#FAF7F0" />

      {/* ── Why it matters ───────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-2xl">
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-6">
              At a small shop, the people who could answer the phone are doing the work.
            </h2>
            <div className="space-y-4 text-grey text-base leading-relaxed">
              <p>
                Most independent shops run on the owner and one or two technicians. A
                service advisor comes later, once the shop can afford one. So the owner
                answers when they&apos;re free, and when they&apos;re not, the phone rings
                out. Plenty of technicians would rather not pick it up at all.
              </p>
              <p>
                Voicemail doesn&apos;t save the call. Listen to a shop&apos;s voicemails and
                you mostly hear people realise it&apos;s a machine and hang up. In our
                experience a small shop misses somewhere between 5 and 15 calls on a
                busy day, and about half of them are customers who already know you.
              </p>
              <p>
                After hours it&apos;s worse. Evenings and weekends are when people hear the
                noise or see the warning light, and they call whoever answers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <DiagonalDivider from="#FAF7F0" to="#ffffff" flip />

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <FadeUp>
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-12 max-w-2xl">
              What happens when a call isn&apos;t picked up.
            </h2>
          </FadeUp>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEPS.map((s, i) => (
              <FadeUp key={s.title} delay={i * 80}>
                <li className="border-l-4 border-gold bg-cream px-6 py-6 h-full list-none">
                  <p className="text-xs font-bold tracking-widest text-gold mb-2">STEP {i + 1}</p>
                  <h3 className="text-base font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-grey leading-relaxed">{s.body}</p>
                </li>
              </FadeUp>
            ))}
          </ol>
          <p className="mt-10 text-sm text-grey max-w-2xl">
            Setup takes about 20 minutes. Call forwarding is set with your phone carrier: a
            short code and the number to forward to.{" "}
            <Link href="/forwarding" className="text-gold font-semibold hover:text-goldlight">
              The codes are here
            </Link>
            , including how to switch it back. Prefer a hand? Book a consultation and we do it with you.
          </p>
        </div>
      </section>

      <DiagonalDivider from="#ffffff" to="#FAF7F0" />

      {/* ── Honest fit ───────────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <SectionLabel>Straight Answer</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-4 max-w-2xl">
            Where an AI receptionist fits, and where it doesn&apos;t yet.
          </h2>
          <p className="text-grey text-base leading-relaxed mb-10 max-w-2xl">
            Any phone setup is only as good as the shop&apos;s willingness to use it. Here&apos;s
            what to expect before you decide.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6">
              <p className="text-xs font-bold tracking-widest uppercase text-gold mb-4">Good fit</p>
              <ul className="space-y-3">
                {FITS.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-grey leading-relaxed">
                    <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6">
              <p className="text-xs font-bold tracking-widest uppercase text-grey mb-4">What it can&apos;t do yet</p>
              <ul className="space-y-3">
                {NOT_YET.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-grey leading-relaxed">
                    <XCircle size={16} className="flex-shrink-0 mt-0.5 text-grey/60" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm text-grey max-w-2xl">
            It&apos;s running live at a Maryland independent shop today. The biggest lesson
            there: the system works when the team uses the callback list, so we set it up
            with you and keep it simple.
          </p>
        </div>
      </section>

      <DiagonalDivider from="#FAF7F0" to="#ffffff" flip />

      {/* ── Price ────────────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-2xl">
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-6">
              {PLAN.name}: ${PLAN.monthly} a month.
            </h2>
            <ul className="space-y-3 mb-6">
              {PLAN.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-grey leading-relaxed">
                  <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-gold" />
                  {f}
                </li>
              ))}
              <li className="flex items-start gap-3 text-sm text-grey leading-relaxed">
                <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-gold" />
                {PLAN.includedMinutes} minutes of AI calls a month included
              </li>
            </ul>
            <p className="text-xs text-grey leading-relaxed mb-6">
              {MISSED_CALLS.trialLine} {PRICING_TERMS[0]}
            </p>
            <div className="mb-6">
              <CTAButton href={MISSED_CALLS.href} variant="primary">
                {MISSED_CALLS.cta} →
              </CTAButton>
            </div>
            <Link href="/pricing" className="text-sm font-semibold text-gold hover:text-goldlight">
              See all plans →
            </Link>
          </div>
        </div>
      </section>

      <DiagonalDivider from="#ffffff" to="#FAF7F0" />

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-10 max-w-xl">
            Questions shop owners ask.
          </h2>
          <div className="max-w-2xl">
            {FAQ.map((item) => (
              <details key={item.q} className="group border-b border-navy/10 py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                  <span className="text-sm font-semibold text-navy">{item.q}</span>
                  <span className="flex-shrink-0 w-5 h-5 border border-gold text-gold flex items-center justify-center text-xs font-bold group-open:rotate-45 transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="text-sm text-grey leading-relaxed mt-4 max-w-xl">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <DiagonalDivider from="#FAF7F0" to="#1A1A2E" flip />

      {/* ── Final CTA ────────────────────────────────────────────────────── */}
      <section className="bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 max-w-xl mx-auto">
            Find out how many calls your shop is missing.
          </h2>
          <p className="text-cream/70 text-base leading-relaxed mb-8 max-w-md mx-auto">
            Book a free 30-minute consultation. We&apos;ll look at how your shop handles calls
            today and tell you straight whether this would help.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <CTAButton href={CTA.primary.href} variant="primary" className="text-base px-8 py-4">
              {CTA.primary.label} <ArrowRight size={16} className="ml-1" />
            </CTAButton>
          </div>
          <p className="mt-6 text-xs text-cream/50">
            Or email{" "}
            <a href={`mailto:${CONTACT.email}`} className="underline hover:text-cream">
              {CONTACT.email}
            </a>{" "}
            or call {CONTACT.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
