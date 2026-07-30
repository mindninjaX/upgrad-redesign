import {
  MonitorPlay,
  Users,
  Boxes,
  Layers,
  Award,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const HIGHLIGHTS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: MonitorPlay, title: "100% live online", body: "Weekend classes that fit a full-time job." },
  { icon: Users, title: "Faculty & AI-expert led", body: "IIT Kharagpur faculty and industry practitioners." },
  { icon: Boxes, title: "End-to-end AI curriculum", body: "From discovery to launch of real AI products." },
  { icon: Layers, title: "9 modules · 1 capstone", body: "Build and defend one real AI product." },
  { icon: Award, title: "IIT Kharagpur alumni status", body: "Join the institute's alumni network." },
  { icon: GraduationCap, title: "On-campus graduation", body: "Graduate and network at the IIT Kharagpur campus." },
];

export function ProgramHighlights() {
  return (
    <Section tone="soft">
      <SectionHeading
        eyebrow="The product role has changed forever"
        title={
          <>
            A programme to prepare the next generation of{" "}
            <span className="accent">AI product leaders.</span>
          </>
        }
        sub="Everything is built around one outcome: shipping AI products that work in the real world."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={(i % 3) * 80}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[0.98rem] font-bold leading-snug text-ink">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
