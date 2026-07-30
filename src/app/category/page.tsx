import { Nav } from "@/components/Nav";
import { CategoryHero } from "@/components/category/CategoryHero";
import { Filter } from "@/components/category/Filter";
import { LeadBand } from "@/components/home/LeadBand";
import { Footer } from "@/components/Footer";
import { Fab } from "@/components/Fab";
import { Reveal } from "@/components/ui/Reveal";
import { ProgramCard, type Program } from "@/components/ui/ProgramCard";

// Extracted upGrad category catalogue (Jul 2026 snapshot). Titles, institutes,
// durations and highlights are verbatim; outcome lines with no source highlight
// are neutral descriptors, not stats.
const PROGRAMS: Program[] = [
  {
    institute: "IIIT Bangalore",
    instituteShort: "IIIT-B",
    title: "Executive Diploma in Machine Learning and AI",
    type: "Executive Diploma",
    duration: "12 Months",
    outcome: "360° Career Support",
    badge: "Bestseller",
    badgeTone: "hot",
  },
  {
    institute: "IIIT Bangalore",
    instituteShort: "IIIT-B",
    title: "Executive Post Graduate Certificate in Data Science & AI",
    type: "Certification",
    duration: "6 Months",
    outcome: "Placement Assistance",
  },
  {
    institute: "IIT Kharagpur",
    instituteShort: "IIT-KGP",
    title: "Executive Post Graduate Certificate in Building AI Products, Systems & Services",
    type: "Executive Post Graduate Certificate",
    duration: "6 Months",
    outcome: "Build and ship production-grade AI products",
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
  },
  {
    institute: "O.P.Jindal Global University",
    instituteShort: "JGU",
    title: "MBA from O.P.Jindal Global University",
    type: "Master's Degree",
    duration: "12 Months",
    outcome: "Live Case Studies and Projects",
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
  },
];

export default function CategoryPage() {
  return (
    <>
      <Nav />
      <main>
        <CategoryHero />

        <section className="bg-soft">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 py-16 md:py-20 lg:grid-cols-[280px_1fr]">
            <Filter />
            <div>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
                <div>
                  <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold tracking-tight text-ink">
                    {PROGRAMS.length} programs for working professionals
                  </h2>
                  <p className="mt-1.5 text-muted">
                    Institute-led degrees and certifications, matched to your goal.
                  </p>
                </div>
                <span className="whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink-2">
                  Sorted by relevance
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {PROGRAMS.map((p, i) => (
                  <Reveal key={p.title} delay={(i % 2) * 80}>
                    <ProgramCard p={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <LeadBand />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
