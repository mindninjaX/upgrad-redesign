import { cn } from "@/lib/utils";

/**
 * Standard section header: red eyebrow, big editorial H2, muted lead.
 * `title` accepts a node so callers can wrap a keyword in <span className="accent">.
 * On dark sections pass `onDark` to flip the sub-copy color.
 */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  onDark = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className={cn("text-h2 text-balance", onDark ? "text-white" : "text-ink", eyebrow && "mt-3")}>
        {title}
      </h2>
      {sub && (
        <p className={cn("mt-4 text-lead text-pretty", onDark ? "text-white/70" : "text-muted")}>{sub}</p>
      )}
    </div>
  );
}
