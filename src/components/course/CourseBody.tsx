"use client";

import type { ComponentType } from "react";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import {
  Landmark,
  Trophy,
  BadgeCheck,
  ChevronDown,
  User,
  Briefcase,
  Rocket,
  Compass,
  ScrollText,
  Award,
  Cpu,
  LineChart,
  ShieldCheck,
  Boxes,
  ArrowUpRight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { Reveal } from "@/components/ui/Reveal";
import { LeadButton } from "@/components/ui/LeadButton";
import { cn } from "@/lib/utils";

type IconType = ComponentType<{ className?: string }>;

const INSTITUTE: { icon: IconType; title: string; body: string }[] = [
  { icon: Landmark, title: "India's first IIT", body: "75 years of shaping India's engineering and technology leadership." },
  { icon: Trophy, title: "Top-ranked institute", body: "Among India's highest NIRF-ranked engineering institutes." },
  { icon: BadgeCheck, title: "A credential that carries weight", body: "An executive certificate recognised by industry." },
];

const PERSONAS: { icon: IconType; title: string; body: string }[] = [
  { icon: Briefcase, title: "Current product managers", body: "Add real AI fluency and lead AI-first product bets with confidence." },
  { icon: Compass, title: "Aspiring product managers", body: "Engineers, analysts and consultants moving into AI product roles." },
  { icon: Rocket, title: "Founders & builders", body: "Ship AI products and systems that hold up in the real world." },
];

const CREDENTIAL: { icon: IconType; title: string; body: string }[] = [
  { icon: Award, title: "Recognised academic credential", body: "An Executive Post Graduate Certificate from IIT Kharagpur." },
  { icon: ScrollText, title: "Certificate with distinction", body: "Top performers graduate with distinction." },
  { icon: BadgeCheck, title: "Academic credibility with relevance", body: "Rigour of an IIT, taught for how AI products are built today." },
];

const MODULES: { n: string; title: string; topics: string }[] = [
  { n: "01", title: "AI Product Opportunity Discovery", topics: "Problem framing · user needs · opportunity sizing for AI products." },
  { n: "02", title: "AI-Native Product Design", topics: "Designing products where the model is the core experience." },
  { n: "03", title: "Growth & Product Fluency", topics: "Metrics, funnels and growth loops for AI products." },
  { n: "04", title: "Prototyping & Rapid Validation", topics: "Build and test AI product prototypes fast with real users." },
  { n: "05", title: "AI Systems & Agentic Design", topics: "Agents, tool-use, retrieval and system design for reliability." },
  { n: "06", title: "Evaluation & Red Teaming", topics: "Evals, safety testing and adversarial red-teaming of models." },
  { n: "07", title: "Analytics & Experimentation", topics: "A/B testing, offline/online evals and decision-making with data." },
  { n: "08", title: "Product Economics & Go-to-Market", topics: "Pricing, unit economics and launching AI products." },
  { n: "09", title: "Operations, Safety & Compliance", topics: "Governance, safety and compliance for AI in production." },
  { n: "10", title: "Capstone — IIT Faculty Defence", topics: "Build, defend and launch one real AI product." },
];

// Faculty & mentors as listed on the live IIT Kharagpur program page.
const FACULTY: { name: string; role: string }[] = [
  { name: "Prof. Mrigank Sharad", role: "Faculty, IIT Kharagpur" },
  { name: "Prof. Ram Babu Roy", role: "Faculty, IIT Kharagpur" },
  { name: "Piyush Goenka", role: "Industry expert · AI Product" },
];

const PROJECTS: { icon: IconType; title: string; body: string }[] = [
  { icon: Compass, title: "AI opportunity teardown", body: "Diagnose a real market, size the opportunity and pick the wedge." },
  { icon: Cpu, title: "AI product & system spec", body: "Design the model behaviour, guardrails and system architecture." },
  { icon: Boxes, title: "Working AI product prototype", body: "Ship a functional prototype and validate it with real users." },
];

const METRICS: { n: string; l: string }[] = [
  { n: "85%", l: "career progression*" },
  { n: "₹XX LPA", l: "median outcome*" },
  { n: "500+", l: "alumni in AI roles*" },
  { n: "4.7/5", l: "learner rating*" },
];

const CAPSTONE_STEPS: { icon: IconType; title: string; body: string }[] = [
  { icon: Compass, title: "Discover & scope", body: "Pick a real AI product opportunity and frame the problem." },
  { icon: Cpu, title: "Build & evaluate", body: "Prototype the product, then red-team and evaluate it." },
  { icon: LineChart, title: "Defend & launch", body: "Defend your product to IIT faculty and launch it." },
];

const cardCls =
  "flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]";

export function CourseBody() {
  return (
    <>
      {/* WHY THE INSTITUTE */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Legacy that nurtures excellence"
          title={
            <>
              Why <span className="accent">IIT Kharagpur.</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {INSTITUTE.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className={cardCls}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* BUILT FOR */}
      <Section tone="soft">
        <SectionHeading
          eyebrow="Who it's for"
          title={
            <>
              Built for the next generation of <span className="accent">AI product leaders.</span>
            </>
          }
          sub="One sharp path, whether you already own a roadmap or you're breaking into product."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PERSONAS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className={cardCls}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CREDENTIAL */}
      <Section tone="white">
        <SectionHeading
          eyebrow="A credential that carries weight"
          title={
            <>
              A certificate that <span className="accent">opens doors.</span>
            </>
          }
        />
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="grid gap-5 sm:grid-cols-3">
            {CREDENTIAL.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className={cardCls}>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[0.98rem] font-bold leading-snug text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {/* Certificate visual */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-gradient-to-br from-soft to-white p-8 text-center shadow-[var(--shadow-card)]">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand text-white">
                <Award className="h-8 w-8" />
              </div>
              <div className="mt-5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                Executive Post Graduate Certificate
              </div>
              <div className="mt-2 text-lg font-extrabold text-ink">IIT Kharagpur</div>
              <div className="mt-1 text-sm text-muted">Building AI Products, Systems &amp; Services</div>
              <div className="mt-4 inline-flex items-center justify-center gap-1.5 self-center rounded-full bg-brand/10 px-3 py-1.5 text-[0.75rem] font-bold text-brand">
                <BadgeCheck className="h-4 w-4" /> + Alumni status
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* CURRICULUM — the journey */}
      <Section tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="The journey"
            title={
              <>
                Journey to becoming an <span className="accent">AI product leader.</span>
              </>
            }
            sub="9 modules and a capstone, from first principles to a launched product."
          />
          <LeadButton
            variant="outline"
            leadTitle="Download curriculum"
            leadSubtitle="Get the full module-by-module curriculum by email."
          >
            Download curriculum
          </LeadButton>
        </div>
        <div className="mx-auto mt-10 max-w-[860px] space-y-3">
          {MODULES.map((m, i) => (
            <Disclosure key={m.title} defaultOpen={i === 0}>
              {({ open }) => (
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
                  <DisclosureButton className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="flex items-baseline gap-4">
                      <span className="text-sm font-extrabold text-brand">{m.n}</span>
                      <span className="text-base font-bold text-ink">{m.title}</span>
                    </span>
                    <ChevronDown
                      className={cn("h-5 w-5 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")}
                    />
                  </DisclosureButton>
                  <DisclosurePanel className="px-5 pb-5 pl-16 text-sm leading-relaxed text-ink-2">
                    {m.topics}
                  </DisclosurePanel>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
      </Section>

      {/* FACULTY */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Experts shaping the academic direction"
          title={
            <>
              Learn from IIT faculty &amp; <span className="accent">industry experts.</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FACULTY.map((f, i) => (
            <Reveal key={f.name} delay={i * 80}>
              <div className={cardCls}>
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-ink">{f.name}</h3>
                    <p className="mt-0.5 text-sm text-muted">{f.role}</p>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
                  View profile <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">
          Faculty &amp; mentors as listed on the live program page; photos to be pinned before final.
        </p>
      </Section>

      {/* PORTFOLIO OF REAL PROJECTS */}
      <Section tone="soft">
        <SectionHeading
          eyebrow="A portfolio of real AI products"
          title={
            <>
              You&apos;ll graduate with <span className="accent">things you built.</span>
            </>
          }
          sub="Not slideware. Real products, specs and prototypes you can show a hiring manager."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROJECTS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className={cardCls}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CAPSTONE */}
      <Section tone="white">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-ink to-dark-2 p-8 text-white shadow-[var(--shadow-lg)] md:p-12">
            <div className="max-w-2xl">
              <div className="text-[0.8rem] font-bold uppercase tracking-[0.16em] text-brand-2">
                The capstone
              </div>
              <h2 className="mt-3 text-h2 text-white">Build, defend &amp; launch an AI product.</h2>
              <p className="mt-4 text-lead text-white/70">
                Your capstone is a real AI product you scope, build, evaluate and defend to IIT
                Kharagpur faculty, then launch.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {CAPSTONE_STEPS.map(({ icon: Icon, title, body }, i) => (
                <div key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-white/25">{i + 1}</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* OUTCOMES */}
      <Section tone="soft">
        <SectionHeading
          eyebrow="Proof it works"
          title={
            <>
              Outcomes &amp; <span className="accent">alumni.</span>
            </>
          }
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <Reveal key={m.l} delay={(i % 4) * 70}>
              <StatCard value={m.n} label={m.l} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <ShieldCheck className="h-4 w-4 shrink-0" /> *Illustrative, to pin to upGrad&apos;s
          published program outcomes.
        </p>
      </Section>
    </>
  );
}
