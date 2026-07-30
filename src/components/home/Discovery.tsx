import { ArrowRight } from "lucide-react";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ProgramCard, type Program } from "../ui/ProgramCard";

// Real upGrad programs (Jul 2026 snapshot). Titles / institutes / durations are
// verbatim; outcome lines are neutral descriptors, not stats.
const POPULAR: Program[] = [
  {
    institute: "IIIT Bangalore",
    instituteShort: "IIIT-B",
    title: "Executive Diploma in Machine Learning and AI",
    type: "Executive Diploma",
    duration: "12 months",
    outcome: "360° career support into AI / ML roles",
    badge: "Bestseller",
    badgeTone: "hot",
  },
  {
    institute: "IIT Kharagpur",
    instituteShort: "IIT-KGP",
    title: "Executive PG Certificate in Building AI Products, Systems & Services",
    type: "Executive PG Certificate",
    duration: "6 months",
    outcome: "Build and ship production-grade AI products",
    badge: "New",
    badgeTone: "new",
  },
  {
    institute: "IIM Kozhikode",
    instituteShort: "IIM-K",
    title: "Professional Certificate in AI for Business Professionals",
    type: "Certification",
    duration: "6 months",
    outcome: "Apply AI across your business function",
    badge: "Popular",
    badgeTone: "hot",
  },
];

export function Discovery() {
  return (
    <Section id="discovery" tone="white">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Start here"
          title={
            <>
              Most popular <span className="accent">institute programs</span>
            </>
          }
          sub="Pick a goal above and these personalize to your path."
        />
        <a
          href="/category"
          className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-brand"
        >
          View all programs
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {POPULAR.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <ProgramCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
