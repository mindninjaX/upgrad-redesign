"use client";

import { Button } from "./Button";
import { useLead } from "./LeadProvider";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

/**
 * A CTA that opens the lead-capture modal. Client island, so it can be dropped
 * into server components (category hero, apply steps, etc.).
 */
export function LeadButton({
  leadGoal,
  leadTitle,
  leadSubtitle,
  variant,
  size,
  className,
  children,
}: {
  leadGoal?: string;
  leadTitle?: string;
  leadSubtitle?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useLead();
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => open({ goal: leadGoal, title: leadTitle, subtitle: leadSubtitle })}
    >
      {children}
    </Button>
  );
}
