import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "white" | "soft" | "tint" | "dark";

const toneCls: Record<Tone, string> = {
  white: "bg-white",
  soft: "bg-soft",
  tint: "bg-brand-tint",
  dark: "bg-dark text-white",
};

/**
 * Full-bleed section band with the editorial vertical rhythm and a centered
 * content column. `bare` drops the inner Container when a section needs its own
 * grid width. Change the rhythm here and every section follows.
 */
export function Section({
  tone = "white",
  id,
  className,
  containerClassName,
  bare = false,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  bare?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(toneCls[tone], "py-16 md:py-24", className)}>
      {bare ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
