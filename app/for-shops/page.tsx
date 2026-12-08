import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, PhoneMissed, Wrench, DollarSign } from "lucide-react";
import { DemoLineSection } from "@/components/features/DemoLine";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CalloutBlock } from "@/components/ui/CalloutBlock";
import { DiagonalDivider } from "@/components/ui/DiagonalDivider";
import { FadeUp } from "@/components/ui/FadeUp";
import { ParticleField } from "@/components/ui/ParticleField";
import { CONTACT, CTA, DEMO_PHONE, FOUNDING_OFFER, MISSED_CALLS, PHONE_APP } from "@/lib/constants";

// The page every outreach points to: cold calls, voicemails, texts and cold email (AGRW, 2026-12-01).
// Leads with Missed Calls, the easy first step (keep your number, 14 days free; AUDB 2026-12-08), and keeps the
// founding offer (Line + AI, card first) for shops that want the business line on their phone. On a phone, the
// problem, the offer and both buttons must show without scrolling.
// Search visitors land on /after-hours-answering instead, which leads with a free consultation.
export const metadata: Metadata = {
  title: "AI Receptionist for Auto Repair Shops",
  description:
    "An AI receptionist answers the calls your shop misses, on the number you already have. Try it free for 14 days, then $69/month. No phone app needed.",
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
      "You keep your number and forward the calls you can't get to",
      "The AI answers in your shop's name and takes name, number and what's wrong",
      "Emails you each message, in English or Spanish",
      "Keeps a callback list so nobody gets forgotten",
    ],
  },
  {
    icon: <DollarSign size={22} />,
    title: "What it costs",
    points: [
      `$${MISSED_CALLS.monthly} a month, free for your first ${MISSED_CALLS.trialDays} days (or ${MISSED_CALLS.trialMinutes} AI minutes)`,
      "Cancel before the trial ends and you pay nothing",
      "No setup fee, no phone app needed",
      `Want the business line on your phone too? Founding price $${FOUNDING_OFFER.monthly} a month for your first year (first ${FOUNDING_OFFER.places} shops)`,
    ],
  },
];

// What happens after you sign up for Missed Calls. Only what works today: no texting, no booking into shop software.
const STEPS = [
  {
    title: "Start your free trial",
    body: `Sign up with a card. Nothing is charged for ${MISSED_CALLS.trialDays} days, and we email you ${MISSED_CALLS.reminderDaysBefore} days before the trial ends.`,
  },
  {
    title: "Forward your calls",
    body: "You get an Aureon number. Turn on \"forward when busy or no answer\" on your shop line, pointed at it. Customers keep calling the number they know.",
  },
  {
    title: "The AI answers in your shop's name",
    body: "Tell it your hours and services in the dashboard and make a test call. When nobody picks up, it answers and takes the caller's name, number and what they need.",
  },
  {
    title: "You get the message",
    body: "Each message lands in your inbox and on the callback list in your dashboard, so nobody gets forgotten.",
  },
];

// Objections Edwin hears on calls (aureon growth/playbooks/call-sheet.html, page 2).
const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "We answer all our calls.",
    a: `Even at lunch, after close, on a Saturday, or when you're on another line? It only picks up the calls nobody gets to. Try it free for ${MISSED_CALLS.trialDays} days and see how many it catches. If it's none, cancel and you pay nothing.`,
  },
  {
    q: "Customers hate talking to robots.",
    a: (
      <>
        Most callers who get voicemail don&apos;t leave a message. They hang up and call the next
        shop. This only answers when nobody else can, and it gets their details so you can call
        back.
        {DEMO_PHONE && (
          <>
            {" "}Call{" "}
            <a href={DEMO_PHONE.href} className="text-gold font-semibold underline">
              {DEMO_PHONE.display}
            </a>{" "}
            and judge it yourself.
          </>
        )}
      </>
    ),
  },
  {
    q: "I already have voicemail-to-text.",
    a: "Voicemail only works when the caller leaves one, and many don't. The AI asks for their name, number and why they called, then emails you the message right away.",
  },
  {
    q: "Do I need an app?",
    a: "Not for Missed Calls. It works with the phones you already have, iPhone or Android or a desk phone. Messages come by email and wait on your callback list in the browser.",
  },
  {
    q: `What happens after ${MISSED_CALLS.trialDays} days?`,
    a: `${MISSED_CALLS.trialLine} If you use the ${MISSED_CALLS.trialMinutes} minutes sooner, the plan starts then, so the AI never stops answering.`,
  },
  {
    q: "I'm on iPhone.",
    a: "Missed Calls works with any phone. The Aureon Phone app, for the founding offer's business line, is Android only for now; on iPhone you get the messages by email and your callback list in the browser.",
  },
  {
    q: "Why does Google Play say the app is in testing?",
    a: (
      <>
        We&apos;re in early access while we finish Google&apos;s review. It&apos;s the same app, and
        you&apos;ll get updates automatically when it&apos;s public. Open{" "}
        <a href={PHONE_APP.url} className="text-gold font-semibold underline" rel="noopener">
          the early access link
        </a>{" "}
        on your Android phone, tap &ldquo;Become a tester&rdquo;, then download it.
      </>
    ),
  },
];

export default function ForShopsPage() {
  return (
    <>
      {/* ── Section 1: Hero: problem, offer, both buttons above the fold on a phone ── */}
      <section className="relative bg-navy text-white overflow-hidden">
        <ParticleField />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-24">
          <div className="max-w-2xl">
            <p
              className="hero-anim text-xs sm:text-sm text-goldlight mb-3"
              style={{ animationDelay: "0ms" }}
            >
              Got my call, voicemail or email? Here&apos;s what I meant.
            </p>
            <h1
              className="hero-anim text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ animationDelay: "80ms" }}
            >
              Calls you miss while everyone&apos;s in the bays go to the next shop.
            </h1>
            <p
              className="hero-anim text-base sm:text-lg text-cream/80 leading-relaxed mb-6"
              style={{ animationDelay: "150ms" }}
            >
              When nobody can get to the phone, or after you close, an AI receptionist
              answers in your shop&apos;s name and emails you who called and what they
              need. Keep your number. Try it free for two weeks on the calls you&apos;re
              already missing, then ${MISSED_CALLS.monthly} a month. Cancel before then and
              you pay nothing.
            </p>
            <div
              className="hero-anim flex flex-col sm:flex-row gap-3 mb-6"
              style={{ animationDelay: "220ms" }}
            >
              <a
                href={MISSED_CALLS.href}
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-goldlight text-white text-sm font-semibold px-8 py-4 transition-colors"
              >
                {MISSED_CALLS.cta} →
              </a>
              <Link
                href={CTA.primary.href}
                className="inline-flex items-center justify-center gap-2 border border-gold text-goldlight hover:bg-gold hover:text-white text-sm font-semibold px-8 py-4 transition-colors"
              >
                {CTA.primary.label} →
              </Link>
            </div>
            <a
              href={DEMO_PHONE ? "#hear-it" : "#the-short-version"}
              className="hero-anim inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-cream transition-colors"
              style={{ animationDelay: "280ms" }}
            >
              {DEMO_PHONE ? "Hear it answer a call first" : "See the 60-second version"} <ArrowDown size={15} />
            </a>
            <p
              className="hero-anim mt-3 text-xs text-cream/60"
              style={{ animationDelay: "320ms" }}
            >
              Want your business line on your phone too?{" "}
              <a href="#founding" className="text-goldlight underline hover:text-cream">
                Founding offer: ${FOUNDING_OFFER.monthly} a month for the first {FOUNDING_OFFER.places} shops
              </a>
            </p>
          </div>
        </div>
      </section>

      <DiagonalDivider from="#1A1A2E" to="#ffffff" />

      {/* ── Section 2: Hear it yourself (demo line) ──────────────────────── */}
      <DemoLineSection />

      {/* ── Section 3: The 60-second version ─────────────────────────────── */}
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
              Missed Calls works on the phones you already have. Want a business line that
              rings on your phone instead? With the founding offer, your business number and
              the Aureon Phone app work right away, and the AI receptionist answers within one
              business day. The app for Android is in early access on Google Play:{" "}
              <a href={PHONE_APP.url} className="text-gold font-semibold underline" rel="noopener">
                get it here
              </a>{" "}
              (tap &ldquo;Become a tester&rdquo;, then download it). On iPhone, you get the
              summaries by email and the callback list in your browser.
            </p>
          </FadeUp>
        </div>
      </section>

      <DiagonalDivider from="#ffffff" to="#FAF7F0" flip />

      {/* ── Section 4: What happens after you sign up + one proof point ──── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel>Your Free Trial</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-8 max-w-xl">
              What happens when you try it.
            </h2>
          </FadeUp>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-w-4xl">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4 bg-white px-5 py-5">
                <span className="flex-shrink-0 w-8 h-8 bg-gold text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-navy mb-1">{step.title}</h3>
                  <p className="text-sm text-grey leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mb-20 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={MISSED_CALLS.href}
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-goldlight text-white text-sm font-semibold px-8 py-4 transition-colors"
            >
              {MISSED_CALLS.cta} →
            </a>
            <p className="text-xs text-grey max-w-sm">
              Forwarding codes for your carrier:{" "}
              <Link href="/forwarding" className="text-gold font-semibold underline">
                forwarding setup
              </Link>
              . 200 AI minutes a month, 1 user.
            </p>
          </div>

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

      <DiagonalDivider from="#FAF7F0" to="#ffffff" />

      {/* ── Section 5: What owners ask ───────────────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel>Fair Questions</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight mb-8 max-w-xl">
              What owners ask me on the phone.
            </h2>
          </FadeUp>
          <div className="max-w-2xl divide-y divide-gray-200 border-y border-gray-200">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-base font-bold text-navy">
                  &ldquo;{item.q}&rdquo;
                  <span className="text-gold transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-sm text-grey leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <DiagonalDivider from="#ffffff" to="#1A1A2E" flip />

      {/* ── Section 6: Founding offer ────────────────────────────────────── */}
      <section id="founding" className="bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <FadeUp>
            <SectionLabel light>Founding Offer</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4 max-w-xl">
              Your business line on your phone: ${FOUNDING_OFFER.monthly} a month, for the first {FOUNDING_OFFER.places} shops.
            </h2>
            <p className="text-cream/70 text-base leading-relaxed mb-10 max-w-xl">
              {FOUNDING_OFFER.plan} for ${FOUNDING_OFFER.monthly} a month for your first{" "}
              {FOUNDING_OFFER.lockMonths} months, then ${FOUNDING_OFFER.regularMonthly}. Includes 1
              user; each extra person is ${FOUNDING_OFFER.extraUserMonthly} a month. Sign up with a
              card: your line works right away and your AI answers within one business day.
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
