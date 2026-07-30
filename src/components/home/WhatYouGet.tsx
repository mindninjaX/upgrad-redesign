import { GraduationCap, CalendarClock, FolderKanban, Briefcase } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

type Value = { icon: LucideIcon; title: string; body: string };

// Copy verbatim from the "What you actually get" wireframe. Faculty phrasing
// held to "IIT, IIM & industry" (content-truth rule).
const VALUES: Value[] = [
  {
    icon: GraduationCap,
    title: "Faculty from IIT, IIM & industry",
    body: "Learn from top institute faculty and working practitioners.",
  },
  {
    icon: CalendarClock,
    title: "Live & flexible",
    body: "Weekend live classes that fit around a full-time job.",
  },
  {
    icon: FolderKanban,
    title: "Real projects",
    body: "Hands-on projects and a capstone for your portfolio.",
  },
  {
    icon: Briefcase,
    title: "Career & placement support*",
    body: "1-1 coaching, mock interviews, an AI profile builder, and post-program support.",
  },
];

export function WhatYouGet() {
  return (
    <Section tone="soft">
      <SectionHeading
        eyebrow="Why upGrad"
        title={
          <>
            What you <span className="accent">actually get</span>
          </>
        }
        sub="Built to turn learning into a real career move, not just another certificate."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={i * 80}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-[1.02rem] font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">*Career &amp; placement support on eligible programs.</p>
    </Section>
  );
}
