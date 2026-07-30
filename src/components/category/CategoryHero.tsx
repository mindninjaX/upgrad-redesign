import Link from "next/link";
import { Video, Briefcase, LifeBuoy, ChevronRight } from "lucide-react";
import { LeadButton } from "@/components/ui/LeadButton";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const VALUE_BULLETS = [
  { icon: Video, label: "Live faculty sessions" },
  { icon: Briefcase, label: "Real-world projects" },
  { icon: LifeBuoy, label: "360° career support" },
];

export function CategoryHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-brand-glow opacity-70 blur-3xl"
      />
      <Container className="relative py-14 md:py-20">
        <Reveal>
          <nav className="flex items-center gap-1.5 text-[0.82rem] text-muted">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ink-2">IIT &amp; IIM Online Programs</span>
          </nav>
        </Reveal>

        <div className="mt-6 max-w-[760px]">
          <Reveal delay={60}>
            <div className="eyebrow">Learn from India&apos;s top institutes</div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-3 text-h1 text-balance text-ink">
              IIT &amp; IIM <span className="accent">online programs.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-4 max-w-2xl text-lead text-muted">
              Degrees and certifications delivered by IIT, IIM and IIIT, built for working
              professionals. Live faculty, real projects, and career support.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
              {VALUE_BULLETS.map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-2 text-sm font-semibold text-ink-2">
                  <Icon className="h-4 w-4 text-brand" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LeadButton size="lg" leadTitle="Get free career counselling" className="cue-ring">
                Get free career counselling
              </LeadButton>
              <LeadButton variant="outline" size="lg" leadTitle="Talk to a career expert">
                Talk to a career expert
              </LeadButton>
              <span className="text-sm text-muted">
                or call{" "}
                <a href="tel:18002102020" className="font-semibold text-ink-2 hover:text-brand">
                  1800 210 2020
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
