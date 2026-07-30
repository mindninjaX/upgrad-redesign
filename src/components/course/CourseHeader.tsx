"use client";

import { useEffect, useState } from "react";
import {
  Award,
  CalendarDays,
  Clock,
  Download,
  GraduationCap,
  MonitorPlay,
  Star,
  Wallet,
} from "lucide-react";
import { LeadButton } from "@/components/ui/LeadButton";
import { cn } from "@/lib/utils";

const PROGRAM = {
  breadcrumbs: ["Home", "IIT & IIM Online Programs", "Building AI Products, Systems & Services"],
  institute: "IIT Kharagpur",
  title: "Executive Post Graduate Certificate in Building AI Products, Systems & Services",
  lead: "A live, hands-on program that turns product professionals into AI product leaders, taught by IIT Kharagpur faculty and industry experts.",
  duration: "6 months",
  format: "Online + live weekend",
  start: "Starts Mar 2026",
  fee: "₹X,XX,XXX*",
  rating: "4.7",
};

export function CourseHeader() {
  // Condense the sticky bar (program title in place of facts) once the hero
  // scrolls out of view — keeps the CTAs and context in reach on long pages.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const facts = [
    { icon: Clock, label: PROGRAM.duration },
    { icon: MonitorPlay, label: PROGRAM.format },
    { icon: CalendarDays, label: PROGRAM.start },
    { icon: Wallet, label: `Fee ${PROGRAM.fee}` },
    { icon: Star, label: PROGRAM.rating, accent: true },
  ];

  return (
    <>
      {/* Program hero */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand-glow opacity-70 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 pt-10 pb-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: title + pitch */}
          <div className="min-w-0">
            <nav className="flex flex-wrap items-center gap-1.5 text-[0.82rem] text-muted">
              {PROGRAM.breadcrumbs.map((crumb, i) => (
                <span key={crumb} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-line">/</span>}
                  <span className={cn(i === PROGRAM.breadcrumbs.length - 1 && "text-ink-2")}>{crumb}</span>
                </span>
              ))}
            </nav>

            <div className="mt-5 eyebrow">{PROGRAM.institute}</div>
            <h1 className="mt-3 text-h1 text-balance text-ink">{PROGRAM.title}</h1>
            <p className="mt-4 max-w-xl text-lead text-muted">{PROGRAM.lead}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LeadButton size="lg" leadTitle="Apply now" leadSubtitle="Start your application for the IIT Kharagpur program." className="cue-ring">
                Apply now
              </LeadButton>
              <LeadButton
                size="lg"
                variant="outline"
                leadTitle="Download brochure"
                leadSubtitle="Get the full curriculum and fee details by email."
              >
                Download brochure <Download className="h-4 w-4" />
              </LeadButton>
            </div>
          </div>

          {/* Right: credential snapshot */}
          <div className="min-w-0">
            <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-lg)]">
              <div className="flex items-center justify-between">
                <span className="eyebrow">The credential</span>
                <span className="flex items-center gap-1 text-sm font-bold text-ink-2">
                  <Star className="h-4 w-4 fill-brand text-brand" /> {PROGRAM.rating}
                </span>
              </div>
              <div className="mt-5 grid h-16 w-16 place-items-center rounded-2xl bg-brand-tint text-brand">
                <GraduationCap className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold leading-snug text-ink">
                Executive PG Certificate from IIT Kharagpur
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-2">
                {[
                  { icon: Award, t: "IIT Kharagpur Alumni Status" },
                  { icon: MonitorPlay, t: "100% live, weekend online classes" },
                  { icon: GraduationCap, t: "On-campus graduation ceremony" },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-brand" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-sm">
                <span className="font-bold text-ink">{PROGRAM.duration}</span>
                <span className="text-line">·</span>
                <span className="text-muted">{PROGRAM.start}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky CTA bar */}
      <div className="sticky top-[66px] z-30 border-b border-line bg-white/90 py-3 backdrop-blur-md backdrop-saturate-150">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-3 px-6">
          {scrolled ? (
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-ink">{PROGRAM.title}</div>
              <div className="truncate text-xs text-muted">{PROGRAM.institute}</div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.85rem] text-muted">
              {facts.map(({ icon: Icon, label, accent }) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <Icon className={cn("h-3.5 w-3.5", accent ? "fill-brand text-brand" : "text-muted")} aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          )}

          <div className="ml-auto flex items-center gap-2.5">
            <LeadButton
              size="sm"
              variant="outline"
              leadTitle="Download brochure"
              leadSubtitle="Get the full curriculum and fee details by email."
            >
              Download Brochure <Download className="h-4 w-4" />
            </LeadButton>
            <LeadButton size="sm" leadTitle="Apply now">
              Apply Now
            </LeadButton>
          </div>
        </div>
      </div>
    </>
  );
}
