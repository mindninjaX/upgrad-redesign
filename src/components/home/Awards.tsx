import { Trophy, Award as AwardIcon, Star, Medal, type LucideIcon } from "lucide-react";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { cn } from "@/lib/utils";

type Award = {
  icon: LucideIcon;
  title: string;
  detail: string;
  value?: string;
  illustrative?: boolean;
};

// Only "Brandon Hall Awards" (46) survives as real text in the source; the on-page
// awards strip is image-only with no readable names, so the rest stay neutral and
// are marked illustrative.
const AWARDS: Award[] = [
  {
    icon: Trophy,
    value: "46",
    title: "Brandon Hall Awards",
    detail: "Won across learning and talent-development categories.",
  },
  {
    icon: AwardIcon,
    title: "Industry recognition",
    detail: "Honored across the EdTech and upskilling sector.",
    illustrative: true,
  },
  {
    icon: Star,
    title: "Learner-choice honors",
    detail: "Rated highly by our learner community.",
    illustrative: true,
  },
  {
    icon: Medal,
    title: "Innovation in online learning",
    detail: "Recognized for platform and pedagogy.",
    illustrative: true,
  },
];

export function Awards() {
  return (
    <Section tone="white">
      <SectionHeading
        eyebrow="Recognition"
        title={
          <>
            Awards &amp; <span className="accent">accomplishments.</span>
          </>
        }
        sub="Recognition for our work in learning outcomes and platform craft."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((a, i) => (
          <Reveal key={a.title} delay={i * 80}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex items-start justify-between gap-2">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <a.icon className="h-5 w-5" />
                </div>
                {a.illustrative && (
                  <span className="rounded-full bg-soft px-2.5 py-1 text-[0.7rem] font-bold text-muted">
                    Illustrative
                  </span>
                )}
              </div>
              {a.value && (
                <div className="mt-4 text-[2.2rem] font-extrabold leading-none tracking-tight text-ink">
                  {a.value}
                </div>
              )}
              <h3 className={cn("text-base font-bold leading-snug text-ink", a.value ? "mt-2" : "mt-4")}>
                {a.title}
              </h3>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{a.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
