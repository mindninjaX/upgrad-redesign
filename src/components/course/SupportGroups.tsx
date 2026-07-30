import { Briefcase, Check, LifeBuoy, MonitorPlay, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type SupportGroup = { icon: LucideIcon; title: string; items: string[] };

// Verified verbatim from the live IIT Kharagpur program page ("How will upGrad support you?").
const GROUPS: SupportGroup[] = [
  {
    icon: MonitorPlay,
    title: "Hands-on learning",
    items: [
      "100% live sessions by IIT Kharagpur faculty & industry experts",
      "Weekend live-class schedule",
      "Built-in practice & coding console",
      "Industry-oriented, real-world projects",
      "Doubt-resolution via discussion forum",
    ],
  },
  {
    icon: LifeBuoy,
    title: "Support services",
    items: [
      "Telegram channel for learner communication",
      "Query assistance whenever you're stuck",
      "Learning-experience & completion support",
      "Discussion forum to learn from peers",
    ],
  },
  {
    icon: Briefcase,
    title: "Career & placement support",
    items: [
      "1-1 career coaching",
      "Career-preparation modules",
      "AI-powered profile builder",
      "High-impact networking events",
      "Just-in-time mock interviews",
      "Post-program career support",
      "Meet & network at the IIT Kharagpur award ceremony",
    ],
  },
];

export function SupportGroups() {
  return (
    <Section tone="soft">
      <SectionHeading
        eyebrow="Verified from the live program page"
        title={
          <>
            How upGrad <span className="accent">supports you.</span>
          </>
        }
        sub="The learning, guidance, and career backing built into the program, end to end."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {GROUPS.map(({ icon: Icon, title, items }, i) => (
          <Reveal key={title} delay={i * 90}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-[1.05rem] font-bold text-ink">{title}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-ink-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
