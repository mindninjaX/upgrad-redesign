import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

type Grad = { name: string; role: string; thumb?: string };

// Real learner testimonials from the upGrad snapshot (verbatim name + role).
// Video thumbnails were absent from the source; cards use a branded gradient
// placeholder until real thumbnails are pinned (illustrative, flagged below).
const GRADS: Grad[] = [
  { name: "Srikant Sahoo", role: "Data Scientist @ Walmart" },
  { name: "Ankur Sharma", role: "Product Specialist @ QRyde" },
  { name: "Meenu Gupta", role: "AI Lead" },
  { name: "Voruganti Aravind", role: "VP, Blockchain" },
  { name: "Anish Sharma", role: "People Analytics Consultant" },
  { name: "Utkarsh Kumra", role: "MBA @ IU Germany" },
];

export function GradVideos() {
  return (
    <Section tone="white">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Learner stories"
          title={
            <>
              Careers that <span className="accent">actually changed.</span>
            </>
          }
          sub="More than a testimonial wall, hear it first-hand from our graduates."
        />
        <Link
          href="#stories"
          className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-brand"
        >
          See all stories
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {GRADS.map((g, i) => (
          <Reveal key={g.name} delay={(i % 6) * 60}>
            <Link
              href="#stories"
              aria-label={`Watch ${g.name}'s story`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-dark-2 to-dark shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              {g.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={g.thumb} alt={g.name} className="h-full w-full object-cover" />
              ) : null}
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-brand shadow-[var(--shadow-float)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5 pt-10">
                <div className="text-[0.82rem] font-bold leading-tight text-white">{g.name}</div>
                <div className="mt-0.5 text-[0.7rem] leading-snug text-white/70">{g.role}</div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">
        Learner names and roles are real; video thumbnails are illustrative, to be pinned to
        upGrad&apos;s own story videos.
      </p>
    </Section>
  );
}
