"use client";

import { TabGroup, TabList, Tab, TabPanels, TabPanel } from "@headlessui/react";
import { Building2, Layers, Target, Globe, GraduationCap, Plane, MapPin, BookOpen, ArrowUpRight } from "lucide-react";
import { ProgramCard, type Program } from "../ui/ProgramCard";
import { cn } from "@/lib/utils";

// Program catalogue tagged on three axes (institute / domain / goal) so the tabs
// below re-slice the same programs. Titles, institutes, durations and highlights
// are taken verbatim from the Jul 2026 upGrad snapshot; outcome lines that have no
// source highlight are neutral descriptors, not stats.
type ExploreProgram = Program & { domain: string; goal: string };

const PROGRAMS: ExploreProgram[] = [
  {
    institute: "IIIT Bangalore",
    instituteShort: "IIIT-B",
    title: "Executive Diploma in Machine Learning and AI",
    type: "Executive Diploma",
    duration: "12 Months",
    outcome: "360° Career Support",
    badge: "Bestseller",
    badgeTone: "hot",
    domain: "AI & Data Science",
    goal: "Switch careers",
  },
  {
    institute: "IIIT Bangalore",
    instituteShort: "IIIT-B",
    title: "Executive Post Graduate Certificate in Data Science & AI",
    type: "Certification",
    duration: "6 Months",
    outcome: "Placement Assistance",
    domain: "AI & Data Science",
    goal: "Switch careers",
  },
  {
    institute: "IIT Kharagpur",
    instituteShort: "IIT-KGP",
    title: "Executive Post Graduate Certificate in Building AI Products, Systems & Services",
    type: "Executive Post Graduate Certificate",
    duration: "6 Months",
    outcome: "Build and ship production-grade AI products",
    domain: "AI & Data Science",
    goal: "Get promoted / upskill",
  },
  {
    institute: "Microsoft",
    instituteShort: "MS",
    title: "Generative AI Foundations Certificate Program",
    type: "Certification",
    duration: "6 Hours",
    outcome: "Access to GPT 4.0 credits worth 499",
    badge: "Bestseller",
    badgeTone: "hot",
    domain: "AI & Data Science",
    goal: "Learn a specific skill",
  },
  {
    institute: "IIM Kozhikode",
    instituteShort: "IIM-K",
    title: "Professional Certificate Programme in AI for Business Professionals",
    type: "Certification",
    duration: "6 Months",
    outcome: "Apply AI across your business function",
    badge: "Popular",
    badgeTone: "hot",
    domain: "Management / MBA",
    goal: "Get promoted / upskill",
  },
  {
    institute: "IIM Bangalore",
    instituteShort: "IIM-B",
    title: "Certificate Programme in General Management for Young Leaders (YLP) from IIMB",
    type: "Certification",
    duration: "11 Months",
    outcome: "Build a strong management foundation",
    badge: "Popular",
    badgeTone: "hot",
    domain: "Management / MBA",
    goal: "Get promoted / upskill",
  },
  {
    institute: "O.P.Jindal Global University",
    instituteShort: "JGU",
    title: "MBA from O.P.Jindal Global University",
    type: "Master's Degree",
    duration: "12 Months",
    outcome: "Live Case Studies and Projects",
    domain: "Management / MBA",
    goal: "Earn a degree",
  },
  {
    institute: "Touro University",
    instituteShort: "TOURO",
    title: "Master of Business Administration | Touro University",
    type: "Master's Degree",
    duration: "18 Months",
    outcome: "IELTS and Visa Support",
    domain: "Management / MBA",
    goal: "Earn a degree",
  },
  {
    institute: "MICA",
    instituteShort: "MICA",
    title: "Advanced Certificate in AI-Powered Digital Marketing & Communication from MICA",
    type: "Certification",
    duration: "5 Specialisation",
    outcome: "MICA Executive Alumni Status",
    badge: "Bestseller",
    badgeTone: "hot",
    domain: "Marketing",
    goal: "Learn a specific skill",
  },
  {
    institute: "IIIT-B & IIM, Udaipur",
    instituteShort: "IIITB×U",
    title: "Chief Technology Officer & AI Leadership Programme",
    type: "Certification",
    duration: "6 months",
    outcome: "Step into senior technology leadership",
    badge: "Popular",
    badgeTone: "hot",
    domain: "Leadership",
    goal: "Get promoted / upskill",
  },
  {
    institute: "ESGCI, Paris",
    instituteShort: "ESGCI",
    title: "Doctorate of Business Administration (DBA)",
    type: "Doctorate",
    duration: "24 Months",
    outcome: "1:1 Thesis Supervision",
    domain: "Doctorate",
    goal: "Earn a degree",
  },
  {
    institute: "Golden Gate University",
    instituteShort: "GGU",
    title: "DBA in Emerging Technologies with a concentration in Generative and Agentic AI",
    type: "Doctorate",
    duration: "27 Months",
    outcome: "Specialisation in Generative and Agentic AI",
    domain: "Doctorate",
    goal: "Earn a degree",
  },
];

// Demoted "other offerings" — kept present but visually secondary to the core catalogue.
const OTHER_OFFERINGS: { label: string; sub: string; icon: typeof Globe }[] = [
  { label: "Study Abroad", sub: "Degrees in the US, UK, Germany & more", icon: Globe },
  { label: "MBA Abroad", sub: "Global MBAs with IELTS & visa support", icon: GraduationCap },
  { label: "Masters Abroad", sub: "Masters degrees across 10 countries", icon: Plane },
  { label: "Learn offline", sub: "Classroom programs at offline centres", icon: MapPin },
  { label: "Free Courses", sub: "Get started with a free course", icon: BookOpen },
];

const TABS: { key: string; label: string; icon: typeof Building2; group: (p: ExploreProgram) => string }[] = [
  { key: "institute", label: "By institute", icon: Building2, group: (p) => p.institute },
  { key: "domain", label: "By domain", icon: Layers, group: (p) => p.domain },
  { key: "goal", label: "By goal", icon: Target, group: (p) => p.goal },
];

function groupBy(items: ExploreProgram[], key: (p: ExploreProgram) => string): [string, ExploreProgram[]][] {
  const map = new Map<string, ExploreProgram[]>();
  for (const item of items) {
    const k = key(item);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(item);
  }
  return [...map.entries()];
}

function GroupedGrid({ groups }: { groups: [string, ExploreProgram[]][] }) {
  return (
    <div className="space-y-8">
      {groups.map(([label, items]) => (
        <div key={label}>
          <div className="mb-3 flex items-center gap-3">
            <h3 className="text-sm font-bold uppercase tracking-[1px] text-ink-2">{label}</h3>
            <span className="text-xs text-muted">
              {items.length} {items.length === 1 ? "program" : "programs"}
            </span>
            <div className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <ProgramCard key={p.title} p={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExploreTabs() {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <div className="eyebrow">Browse everything</div>
          <h2 className="mt-3 text-h2 text-ink">
            Explore <span className="accent">all programs.</span>
          </h2>
          <p className="mt-4 text-lead text-muted">
            Slice the full catalogue your way, by institute, by domain, or by the goal you&apos;re chasing.
          </p>
        </div>

        <TabGroup>
          <TabList className="mt-6 inline-flex flex-wrap gap-1.5 rounded-full border border-line bg-white p-1.5 shadow-[var(--shadow-card)]">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <Tab
                  key={t.key}
                  className={({ selected }) =>
                    cn(
                      "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/30",
                      selected ? "bg-brand text-white" : "text-ink-2 hover:text-brand"
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </Tab>
              );
            })}
          </TabList>

          <TabPanels className="mt-8">
            {TABS.map((t) => (
              <TabPanel key={t.key} className="outline-none">
                <GroupedGrid groups={groupBy(PROGRAMS, t.group)} />
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>

        {/* Demoted "other offerings" — present, but quieter than the core catalogue. */}
        <div className="mt-12">
          <div className="mb-3 text-[0.78rem] font-bold uppercase tracking-[1px] text-muted">
            Other ways to learn with upGrad
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_OFFERINGS.map(({ label, sub, icon: Icon }) => (
              <a
                key={label}
                href="/course"
                className="group flex items-center gap-3 rounded-xl border border-line bg-white/60 px-4 py-3.5 transition-colors hover:border-brand hover:bg-white"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-soft text-muted transition-colors group-hover:text-brand">
                  <Icon className="h-[1.05rem] w-[1.05rem]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-ink-2">{label}</span>
                  <span className="block truncate text-xs text-muted">{sub}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-brand" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
