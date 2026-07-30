import { Check, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/ui/LeadForm";

const PROMISES = [
  "A real advisor calls you back, not a bot",
  "A program shortlist matched to your goal",
  "Fees, scholarships and EMI options explained",
];

export function LeadBand() {
  return (
    <section id="lead" className="relative overflow-hidden bg-brand">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand via-brand to-brand-dark" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
      />
      <Container className="relative py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          {/* Left: the pitch */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-white ring-1 ring-white/20">
              <PhoneCall className="h-3.5 w-3.5" /> Free · no obligation
            </div>
            <h2 className="mt-5 text-h2 text-balance text-white">Get free career counselling.</h2>
            <p className="mt-4 max-w-md text-lead text-white/85">
              Talk to our experts, 7 days a week, 10 AM to 7 PM. Tell us your goal and we&apos;ll map
              the right program for you.
            </p>
            <ul className="mt-7 space-y-3 text-white/90">
              {PROMISES.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                    <Check className="h-3 w-3 text-white" />
                  </span>
                  <span className="text-sm">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the form card */}
          <div className="min-w-0 rounded-3xl bg-white p-6 shadow-[var(--shadow-lg)] sm:p-7">
            <LeadForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
