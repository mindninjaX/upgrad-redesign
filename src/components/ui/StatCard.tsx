import { cn } from "@/lib/utils";

/**
 * Real-outcome stat card (the Scaler move, in upGrad light): oversized confident
 * number over a quiet label, with a thin brand rule that draws in on hover.
 */
export function StatCard({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
    >
      <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
      <div className="text-[clamp(2rem,3.4vw,2.9rem)] font-extrabold leading-none tracking-tight text-ink">
        {value}
      </div>
      <div className="mt-2.5 text-sm leading-snug text-muted">{label}</div>
    </div>
  );
}
