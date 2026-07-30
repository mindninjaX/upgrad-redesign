import { ClipboardList, BadgeCheck, CreditCard, Download, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LeadButton } from "@/components/ui/LeadButton";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type Step = { icon: LucideIcon; title: string; body: string };

// Copy sourced verbatim from the "How to apply" section in wireframes/course.html.
const STEPS: Step[] = [
  { icon: ClipboardList, title: "Complete application", body: "Share your background & goals." },
  { icon: BadgeCheck, title: "Offer letter + reserve seat", body: "Get your admission decision." },
  { icon: CreditCard, title: "Payment / financing", body: "EMI & financing options available." },
];

export function HowToApply() {
  return (
    <Section tone="white">
      <SectionHeading
        eyebrow="Getting in"
        title={
          <>
            How to <span className="accent">apply.</span>
          </>
        }
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 80}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-3xl font-extrabold text-line">{i + 1}</span>
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Fee row */}
      <Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-soft p-6 shadow-[var(--shadow-card)]">
          <div>
            <span className="font-bold text-ink">Program fee:</span>{" "}
            <span className="text-ink-2">₹X,XX,XXX*</span>{" "}
            <span className="text-sm text-muted">· EMI available (*illustrative)</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <LeadButton variant="outline" leadTitle="Download brochure" leadSubtitle="Get the full curriculum and fee details by email.">
              Download brochure <Download className="h-4 w-4" />
            </LeadButton>
            <LeadButton leadTitle="Apply now" leadSubtitle="Start your application. An expert will guide you through it.">
              Apply now <ArrowRight className="h-4 w-4" />
            </LeadButton>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
