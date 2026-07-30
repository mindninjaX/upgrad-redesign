"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, Sparkles, Star, MousePointerClick } from "lucide-react";
import { Button } from "../ui/Button";
import { LeadButton } from "../ui/LeadButton";
import { Reveal } from "../ui/Reveal";
import { instituteLogo } from "@/lib/institutes";
import { cn } from "@/lib/utils";

const GOALS = ["Switch careers", "Get promoted", "Earn a degree", "Learn a skill"];

const NUDGES: Record<string, string> = {
  "Switch careers": "2,000+ professionals switched careers with upGrad",
  "Get promoted": "Learners report a meaningful salary jump after upskilling",
  "Earn a degree": "Online degrees from IIT, IIM and global universities",
  "Learn a skill": "Focused certifications you can finish in weeks",
};

const AREAS = ["AI & Data Science", "Management / MBA", "Leadership", "Doctorate"];

type Match = {
  institute: string;
  title: string;
  type: string;
  duration: string;
  outcome: string;
  badge: string;
};

// Real upGrad programs (Jul 2026 snapshot), used as the matched result per area.
const MATCHES: Record<string, Match> = {
  "AI & Data Science": {
    institute: "IIIT Bangalore",
    title: "Executive Diploma in Machine Learning and AI",
    type: "Executive Diploma",
    duration: "12 months",
    outcome: "360° career support into AI / ML roles",
    badge: "Bestseller",
  },
  "Management / MBA": {
    institute: "IIM Bangalore",
    title: "General Management for Young Leaders (YLP)",
    type: "Certificate Programme",
    duration: "11 months",
    outcome: "Build a strong management foundation",
    badge: "Popular",
  },
  Leadership: {
    institute: "IIIT-B & IIM, Udaipur",
    title: "Chief Technology Officer & AI Leadership Programme",
    type: "Certification",
    duration: "6 months",
    outcome: "Step into senior technology leadership",
    badge: "Popular",
  },
  Doctorate: {
    institute: "Golden Gate University",
    title: "DBA in Emerging Technologies (Generative & Agentic AI)",
    type: "Doctorate",
    duration: "27 months",
    outcome: "Research specialisation in Generative & Agentic AI",
    badge: "New",
  },
};

const DEFAULT_MATCH: Match = MATCHES["AI & Data Science"];

const PARTNERS = ["IIT Bombay", "IIM Kozhikode", "IIIT Bangalore", "Microsoft", "Duke"];

function Pill({
  active,
  cue,
  onClick,
  children,
}: {
  active: boolean;
  cue?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200",
        active
          ? "border-brand bg-brand text-white shadow-[var(--shadow-brand)]"
          : "border-line bg-white text-ink-2 hover:-translate-y-0.5 hover:border-brand hover:text-brand",
        cue && !active && "cue-ring border-brand/40"
      )}
    >
      {children}
    </button>
  );
}

export function Hero() {
  const [goal, setGoal] = useState<string | null>(null);
  const [area, setArea] = useState<string | null>(null);

  const match = (area && MATCHES[area]) || DEFAULT_MATCH;
  const logo = instituteLogo(match.institute);
  const resolved = Boolean(goal && area);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Ambient brand glow, top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-glow opacity-70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1.04fr_0.96fr]">
        {/* LEFT — pitch + goal selector */}
        <div className="min-w-0">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-brand shadow-[var(--shadow-card)]">
              <Sparkles className="h-3.5 w-3.5" /> India&apos;s top upskilling platform
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-display text-balance text-ink">
              Learn the skills that move your <span className="accent">career forward.</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-lead text-muted">
              Degrees, certifications and courses from IIT, IIM, IIIT and top global universities,
              built for working professionals.
            </p>
          </Reveal>

          {/* Goal selector */}
          <Reveal delay={200}>
            <div className="mt-8 rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold text-ink">
                  <span className="text-brand">1.</span> What do you want to do?
                </div>
                {!goal && (
                  <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wide text-brand">
                    <MousePointerClick className="h-3.5 w-3.5 cue-nudge" /> Start here
                  </span>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {GOALS.map((g, i) => (
                  <Pill key={g} active={goal === g} cue={!goal && i === 0} onClick={() => setGoal(g)}>
                    {g}
                  </Pill>
                ))}
              </div>

              {goal && (
                <>
                  <div className="mt-4 text-sm font-bold text-ink">
                    <span className="text-brand">2.</span> In which area?
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {AREAS.map((a, i) => (
                      <Pill key={a} active={area === a} cue={!area && i === 0} onClick={() => setArea(a)}>
                        {a}
                      </Pill>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button href="#discovery" size="lg" className={cn(resolved && "cue-ring")}>
                  Show my matches <ArrowRight className={cn("h-4 w-4", resolved && "cue-nudge")} />
                </Button>
                <LeadButton variant="ghost" leadTitle="Talk to an advisor" leadGoal={area ?? undefined}>
                  or talk to an advisor
                </LeadButton>
              </div>
              {goal && <p className="mt-3 text-sm font-semibold text-brand">{NUDGES[goal]}</p>}
            </div>
          </Reveal>

          {/* Partner trust strip */}
          <Reveal delay={280}>
            <div className="mt-8">
              <div className="flex items-center gap-2 text-[0.78rem] uppercase tracking-wide text-muted">
                In partnership with
                <span className="flex items-center gap-1 font-bold text-ink-2">
                  <Star className="h-3.5 w-3.5 fill-brand text-brand" /> 4.6/5
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-4">
                {PARTNERS.map((p) => {
                  const src = instituteLogo(p);
                  return src ? (
                    <Image
                      key={p}
                      src={src}
                      alt={p}
                      width={104}
                      height={28}
                      className="h-7 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                    />
                  ) : (
                    <span key={p} className="text-sm font-bold text-ink-2">
                      {p}
                    </span>
                  );
                })}
                <span className="text-sm font-bold text-ink-2">10M+ learners</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — the matched-path payoff */}
        <Reveal delay={180} className="relative mx-auto w-full min-w-0 max-w-[430px]">
          <div className="relative rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-lg)]">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow">{resolved ? "Your matched path" : "Most popular right now"}</span>
              <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[0.7rem] font-bold text-brand">
                {match.badge}
              </span>
            </div>

            <div className="mt-5 flex h-10 items-center">
              {logo ? (
                <Image
                  src={logo}
                  alt={match.institute}
                  width={150}
                  height={40}
                  className="h-9 w-auto object-contain object-left"
                />
              ) : (
                <span className="text-sm font-bold text-ink-2">{match.institute}</span>
              )}
            </div>
            <div className="mt-3 text-[0.72rem] font-bold uppercase tracking-wide text-muted">
              {match.institute}
            </div>
            <h3 className="mt-1 text-xl font-extrabold leading-tight tracking-tight text-ink">
              {match.title}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
              <span>{match.type}</span>
              <span aria-hidden>·</span>
              <span>{match.duration}</span>
            </div>
            <div className="mt-4 rounded-xl bg-brand-tint px-4 py-3 text-sm font-semibold text-ink-2">
              {match.outcome}
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <LeadButton
                className="w-full"
                leadGoal={area ?? undefined}
                leadTitle="Book a free call about this path"
                leadSubtitle={`An expert will call you about the ${match.institute} program.`}
              >
                Book a free call about this path <PhoneCall className="h-4 w-4" />
              </LeadButton>
              <Link
                href="/course"
                className="text-center text-sm font-bold text-ink-2 transition-colors hover:text-brand"
              >
                View program details →
              </Link>
            </div>
          </div>

          {/* Single floating proof chip, kept well clear of the card content */}
          <div className="absolute -bottom-6 -left-7 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-[var(--shadow-float)] lg:block">
            <div className="text-xl font-extrabold leading-none text-ink">93.5%</div>
            <div className="mt-1 text-[0.72rem] text-muted">positive career impact</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
