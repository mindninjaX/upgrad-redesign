import { cn } from "@/lib/utils";

/** Page width + horizontal gutter. Single source for the content column. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6", className)}>{children}</div>;
}
