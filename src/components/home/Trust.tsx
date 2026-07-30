import Image from "next/image";
import { asset } from "@/lib/asset";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { StatCard } from "../ui/StatCard";
import { Reveal } from "../ui/Reveal";

// Real upGrad metrics, verbatim from the "What gives us an edge?" section.
const STATS: { value: string; label: string }[] = [
  { value: "93.5%", label: "Positive career impact" },
  { value: "10M+", label: "Learners upskilled" },
  { value: "4.8/5", label: "Career support rating" },
  { value: "250+", label: "Industry experts" },
  { value: "650+", label: "Real-world case studies" },
  { value: "76%", label: "Learner satisfaction rate" },
  { value: "90+", label: "Career specialisations" },
  { value: "150K+", label: "Global learners" },
];

// Company logos downloaded to /public/brand/partners (firms, not universities).
const EMPLOYERS: { src: string; alt: string }[] = [
  { src: "/brand/partners/microsoft.svg", alt: "Microsoft" },
  { src: "/brand/partners/flipkart.svg", alt: "Flipkart" },
  { src: "/brand/partners/myntra.svg", alt: "Myntra" },
  { src: "/brand/partners/ola.svg", alt: "Ola" },
  { src: "/brand/partners/jio.svg", alt: "Jio" },
  { src: "/brand/partners/visa.svg", alt: "Visa" },
  { src: "/brand/partners/espn.svg", alt: "ESPN" },
];

export function Trust() {
  return (
    <Section tone="white">
      <SectionHeading
        eyebrow="What gives us an edge?"
        title={
          <>
            Outcomes, <span className="accent">not just courses.</span>
          </>
        }
        sub="A decade of building careers, measured in the numbers that matter."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={(i % 4) * 70}>
            <StatCard value={s.value} label={s.label} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-14 rounded-3xl border border-line bg-soft px-6 py-8">
          <div className="text-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-muted">
            Our learners work at
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {EMPLOYERS.map((e) => (
              <Image
                key={e.alt}
                src={asset(e.src)}
                alt={e.alt}
                width={112}
                height={30}
                className="h-7 w-auto object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            Company logos are illustrative of where upGrad learners work, to be pinned to
            upGrad&apos;s own published list.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
