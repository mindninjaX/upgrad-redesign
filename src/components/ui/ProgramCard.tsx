import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "./Button";
import { instituteLogo } from "@/lib/institutes";
import { cn } from "@/lib/utils";

export type Program = {
  institute: string;
  instituteShort: string;
  title: string;
  type: string;
  duration: string;
  outcome: string;
  nudge?: string;
  badge?: string;
  badgeTone?: "hot" | "new";
  href?: string;
};

export function ProgramCard({ p }: { p: Program }) {
  const href = p.href ?? "/course";
  const logo = instituteLogo(p.institute);

  return (
    <div className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-line/60 hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex items-start justify-between gap-3">
        {logo ? (
          <span className="flex h-10 items-center">
            <Image
              src={logo}
              alt={p.institute}
              width={132}
              height={40}
              className="h-9 w-auto max-w-[140px] object-contain object-left"
            />
          </span>
        ) : (
          <span className="grid h-10 min-w-10 place-items-center rounded-xl bg-soft px-2 text-[0.62rem] font-extrabold tracking-tight text-ink-2">
            {p.instituteShort}
          </span>
        )}
        {p.badge && (
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-bold",
              p.badgeTone === "new" ? "bg-blue/10 text-blue" : "bg-brand/10 text-brand"
            )}
          >
            {p.badge}
          </span>
        )}
      </div>

      <div className="mt-4 text-[0.72rem] font-bold uppercase tracking-wide text-muted">{p.institute}</div>
      <h3 className="mt-1 text-[1.05rem] font-bold leading-snug tracking-tight text-ink">{p.title}</h3>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] text-muted">
        <span>{p.type}</span>
        <span aria-hidden>·</span>
        <span>{p.duration}</span>
      </div>

      <div className="mt-3 rounded-xl bg-soft px-3.5 py-2.5 text-[0.83rem] font-medium text-ink-2">
        {p.outcome}
      </div>
      {p.nudge && <div className="mt-2.5 text-[0.78rem] font-bold text-brand">{p.nudge}</div>}

      <div className="mt-auto flex gap-2 pt-5">
        <Button href={href} size="sm" className="flex-1">
          View program <ArrowRight className="h-4 w-4" />
        </Button>
        <Button href={href} size="sm" variant="outline" aria-label="Download syllabus">
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
