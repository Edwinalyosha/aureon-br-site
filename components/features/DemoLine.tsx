import { Phone } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LeadForm } from "@/components/features/LeadForm";
import { DEMO_PHONE } from "@/lib/constants";

// "Hear it yourself": the public demo line, on / and /for-shops (hive/handoffs/2026-12-01-ABRG-demo-and-founding-page.md
// Part A + 2026-12-02-ABRG-demo-number-go.md). Leads from the form are counted as campaign "demo-section".
// Spanish allowed since AUDB's digest 2026-12-03 ("demo line Spanish works").
// Slot for a demo-call video/audio clip: add it next to the copy once AGRW sends the file. No empty placeholder.
export function DemoLineSection({ background = "white" }: { background?: "white" | "cream" }) {
  if (!DEMO_PHONE) return null;
  return (
    <section id="hear-it" className={background === "cream" ? "bg-cream" : "bg-white"}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <FadeUp>
          <div className="bg-navy text-white px-6 sm:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-xl">
                <SectionLabel light>Hear It Yourself</SectionLabel>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-3">
                  Call our AI receptionist:{" "}
                  <span className="whitespace-nowrap">{DEMO_PHONE.display}</span>
                </h2>
                <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
                  It&apos;s set up as a demo repair shop, {DEMO_PHONE.shopName}. Ask about
                  their hours or brakes, or leave a message like a customer would. Yours
                  would answer in your shop&apos;s name, with your hours and services. It
                  answers in English and Spanish.
                </p>
                <p className="text-xs text-cream/50 mt-3">
                  Calls last up to {DEMO_PHONE.maxMinutes} minutes. At the end it tells you it
                  was a demo of Aureon Bridge.
                </p>
              </div>
              <a
                href={DEMO_PHONE.href}
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-goldlight text-white text-lg font-semibold px-8 py-4 transition-colors self-start md:self-auto whitespace-nowrap"
              >
                <Phone size={18} /> Call {DEMO_PHONE.display}
              </a>
            </div>

            <details className="mt-8 border-t border-white/10 pt-6 group">
              <summary className="cursor-pointer text-sm font-semibold text-goldlight hover:text-gold list-none">
                Want one answering for your shop? Leave your details →
              </summary>
              <div className="mt-6 bg-white p-5 sm:p-6">
                <LeadForm campaign="demo-section" />
              </div>
            </details>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
