import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDING_OFFER, MISSED_CALLS, OVERAGE_PER_MINUTE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Aureon Bridge terms of service: monthly billing, the Missed Calls free trial, the founding offer, cancelling, your data and how disputes are handled.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-[70dvh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <h1 className="text-3xl font-bold text-navy mb-2">Terms of Service</h1>
        <p className="text-xs text-grey mb-10">Last updated: December 8, 2026</p>


        <div className="space-y-8 text-grey">
          <Section title="1. The Service">
            Aureon Bridge LLC (&quot;Aureon Bridge,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) provides custom
            AI automation services under a simple month-to-month service agreement.
            Services begin upon execution of a signed proposal.
          </Section>

          <Section title="2. Payment Terms">
            There is no setup fee. Plans are billed monthly in advance, on the same
            calendar date each month. Each plan includes a monthly allowance of call
            minutes (Missed Calls and Line + AI 200, Pipeline 600, Momentum 1,000); minutes beyond the
            allowance are billed at ${OVERAGE_PER_MINUTE.toFixed(2)} per minute in the
            following invoice. Invoices unpaid after 14 days are subject to service
            suspension. All prices are in USD. Rates for existing clients rise at
            most once a year, by no more than 5%, with 30 days&apos; notice.
          </Section>

          <Section title="3. Service Agreement and Exit Terms">
            Service is month-to-month with no long-term contract. Plans bought on our
            sign-up page (Missed Calls, Line, Line + AI) can be cancelled at any time from the
            Billing page in your dashboard. Pipeline clients may cancel with 30 days&apos;
            written notice; Momentum clients with 60 days&apos; written notice. No early-termination
            penalties apply. Final month prorated if applicable.
          </Section>


          <Section title="4. Founding Offer">
            The founding offer is open to the first {FOUNDING_OFFER.places} businesses that sign
            up through it. It gives you {FOUNDING_OFFER.plan} for ${FOUNDING_OFFER.monthly} a month
            for your first {FOUNDING_OFFER.lockMonths} monthly payments. After that, the regular{" "}
            {FOUNDING_OFFER.plan} price applies (today ${FOUNDING_OFFER.regularMonthly} a month). The
            plan includes 1 user; each additional user is ${FOUNDING_OFFER.extraUserMonthly} a month,
            prorated, from the day their invitation is accepted. It is paid by card when you sign up and
            renews automatically each month until you cancel. You can cancel at any time from the
            Billing page in your dashboard. If you ask within {FOUNDING_OFFER.refundDays} days of
            your first payment, we refund that payment in full. If the subscription ends, the
            founding price ends with it.
          </Section>

          <Section title="4A. Missed Calls Free Trial">
            Missed Calls includes a free trial of {MISSED_CALLS.trialDays} days or your first{" "}
            {MISSED_CALLS.trialMinutes} AI minutes, whichever comes first. You give a card when you sign
            up; nothing is charged during the trial. We email you {MISSED_CALLS.reminderDaysBefore} days
            before the trial ends. Unless you cancel from the Billing page in your dashboard before it
            ends, the plan renews automatically at ${MISSED_CALLS.monthly} a month, charged to that
            card, and each month after that until you cancel. If you use the{" "}
            {MISSED_CALLS.trialMinutes} trial minutes before the {MISSED_CALLS.trialDays} days are up,
            the paid plan starts then, so calls keep being answered.
            If you ask within {MISSED_CALLS.refundDays} days of your first payment, we refund that
            payment in full.
          </Section>

          <Section title="5. What You Own">
            All data you provide — customer records, booking history, campaign results
            — is yours. On request, we deliver a full data export within 5 business
            days. We do not retain your data after 90 days of service termination.
          </Section>

          <Section title="6. Limitation of Liability">
            To the extent the law allows, our total liability for any claim relating to the
            services is limited to the fees you paid us in the 3 months before the claim. We
            are not liable for indirect or consequential losses, such as lost profits or lost
            bookings, including when a call goes unanswered or a message isn&apos;t delivered.
          </Section>

          <Section title="7. AI Tools Disclosure">
            Some services use AI-assisted processing. We disclose the use of AI tools
            where required by applicable law. AI-generated outputs are reviewed before
            deployment in any customer-facing context unless you have explicitly opted
            into automatic publishing.
          </Section>

          <Section title="8. Dispute Resolution">
            If you have a concern, contact us first at{" "}
            <a href="mailto:info@aureonnbridge.com" className="text-gold hover:text-goldlight">
              info@aureonnbridge.com
            </a>
            . We&apos;ll try to resolve it informally within 30 days. If we can&apos;t, the
            dispute will be resolved in the state or federal courts located in Wyoming.
          </Section>

          <Section title="9. Governing Law">
            These Terms are governed by the laws of the State of Wyoming, without
            regard to conflict of law principles.
          </Section>

          <Section title="10. Text Messaging Program">
            Aureon Bridge texts people who ask to hear from us: replies to your messages,
            consultation scheduling and reminders, and occasional information about our
            services. Message frequency varies, up to 4 messages a month. Message and data
            rates may apply. Reply <strong className="text-navy">STOP</strong> at any time to
            cancel; you&apos;ll get one message confirming you&apos;ve opted out. Reply{" "}
            <strong className="text-navy">HELP</strong> for help, or contact{" "}
            <a href="mailto:info@aureonnbridge.com" className="text-gold hover:text-goldlight">
              info@aureonnbridge.com
            </a>{" "}
            or (240) 660-4547. Carriers are not liable for delayed or undelivered messages.
            Agreeing to texts is not a condition of any purchase. See our{" "}
            <Link href="/privacy" className="text-gold hover:text-goldlight">
              Privacy Policy
            </Link>
            .
          </Section>

          <Section title="11. Contact">
            Questions about these Terms:{" "}
            <a href="mailto:info@aureonnbridge.com" className="text-gold hover:text-goldlight">
              info@aureonnbridge.com
            </a>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-navy mb-2">{title}</h2>
      <p className="text-sm leading-relaxed">{children}</p>
    </div>
  );
}
