"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ChevronDown } from "lucide-react";
import { LeadButton } from "./ui/LeadButton";
import { asset } from "@/lib/asset";

const SEARCH_PROMPTS = [
  "Search courses...",
  "Search certifications...",
  "Search institutes (IIT, IIM)...",
  "Search skills (AI, Data Science)...",
  'Try "IIM MBA" or "AI for PMs"',
];

const PROGRAM_DOMAINS = ["AI & Data Science", "Management / MBA", "Tech / Software", "Leadership", "Doctorate", "Marketing"];
const PROGRAM_SAMPLE = [
  { inst: "IIIT Bangalore", title: "Executive PG in AI & ML" },
  { inst: "IIT Kharagpur", title: "Exec PG · AI Product Mgmt" },
  { inst: "IIM Kozhikode", title: "Cert · AI for Business" },
];

function MegaWrap({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 py-1.5 text-[0.93rem] font-semibold text-ink-2 hover:text-ink">
        {label} <ChevronDown className="h-3.5 w-3.5 opacity-60" />
      </button>
      <div className="invisible absolute left-0 top-10 z-50 translate-y-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {children}
      </div>
    </div>
  );
}

export function Nav() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPromptIdx((i) => (i + 1) % SEARCH_PROMPTS.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-[66px] max-w-[1200px] items-center gap-5 px-6">
        <Link href="/" className="flex items-center">
          <Image src={asset("/brand/upgrad-logo-header.svg")} alt="upGrad" width={112} height={28} priority className="h-7 w-auto" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          <MegaWrap label="Programs">
            <div className="flex w-[560px] overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-float)]">
              <div className="w-56 border-r border-line bg-soft p-3">
                {PROGRAM_DOMAINS.map((d, i) => (
                  <div
                    key={d}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${i === 0 ? "bg-white font-bold text-brand shadow-sm" : "text-ink-2 hover:bg-white"}`}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex-1 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <b className="text-sm">AI &amp; Data Science</b>
                  <span className="text-xs font-bold text-brand">All programs →</span>
                </div>
                <div className="space-y-2">
                  {PROGRAM_SAMPLE.map((s) => (
                    <div key={s.title} className="rounded-lg border border-line p-2.5">
                      <div className="text-xs text-muted">{s.inst}</div>
                      <div className="text-sm font-semibold">{s.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MegaWrap>

          <MegaWrap label="Institutes">
            <div className="w-64 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-float)]">
              <div className="text-[0.72rem] font-bold uppercase tracking-wide text-muted">Top institutes</div>
              <ul className="mt-2 space-y-2 text-sm">
                <li>IIT Kharagpur</li>
                <li>IIM Kozhikode</li>
                <li>IIIT Bangalore</li>
                <li>Global universities</li>
              </ul>
            </div>
          </MegaWrap>

          <Link href="/programs" className="py-1.5 text-[0.93rem] font-semibold text-ink-2 hover:text-ink">
            For Business
          </Link>

          <MegaWrap label="Resources">
            <div className="flex w-[440px] gap-6 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-float)]">
              <div>
                <div className="text-[0.72rem] font-bold uppercase tracking-wide text-muted">Resources</div>
                <div className="mt-2 space-y-2.5">
                  {[
                    ["Blogs", "Insights on careers & skills"],
                    ["Webinars", "Live sessions with experts"],
                    ["Tutorials", "Learn skills, step by step"],
                    ["Learning Guides", "Roadmaps by domain"],
                  ].map(([t, d]) => (
                    <div key={t}>
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="text-xs text-muted">{d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[0.72rem] font-bold uppercase tracking-wide text-muted">Company</div>
                <div className="mt-2 space-y-2.5 text-sm font-semibold">
                  <div>About upGrad</div>
                  <div>Careers</div>
                  <div>Refer &amp; earn</div>
                </div>
              </div>
            </div>
          </MegaWrap>
        </nav>

        <div className="relative mx-2 hidden max-w-[380px] flex-1 md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            placeholder={SEARCH_PROMPTS[promptIdx]}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
          />
          {searchOpen && (
            <div className="absolute left-0 top-12 w-full rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-float)]">
              <div className="text-xs font-bold text-muted">Trending</div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {["MBA", "AI courses", "IIT programs", "Data Science", "Product Management"].map((c) => (
                  <span key={c} className="cursor-pointer rounded-full border border-line px-3 py-1 text-[0.8rem] hover:border-brand hover:text-brand">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-3 text-xs font-bold text-muted">Recent</div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {["IIM Kozhikode", "AI for Business"].map((c) => (
                  <span key={c} className="cursor-pointer rounded-full border border-line px-3 py-1 text-[0.8rem] hover:border-brand hover:text-brand">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="ml-auto flex items-center gap-4">
          <span className="hidden cursor-pointer text-[0.93rem] font-semibold text-ink-2 hover:text-ink sm:block">Login</span>
          <LeadButton
            size="sm"
            leadTitle="Talk to an advisor"
            leadSubtitle="A career expert will call you back about your goal."
          >
            Talk to an advisor
          </LeadButton>
        </div>
      </div>
    </header>
  );
}
