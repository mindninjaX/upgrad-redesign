"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FilterOption = { label: string; count: number };
type FilterGroup = { heading: string; options: FilterOption[] };

// Real upGrad category filter options (mirrors wireframes/category.html).
const FILTER_GROUPS: FilterGroup[] = [
  {
    heading: "Duration",
    options: [
      { label: "Upto 12 months", count: 6 },
      { label: "12 to 18 months", count: 2 },
    ],
  },
  {
    heading: "Program type",
    options: [
      { label: "Executive PG Program", count: 1 },
      { label: "Certification", count: 4 },
      { label: "Master's Degree", count: 3 },
    ],
  },
  {
    heading: "Goals",
    options: [
      { label: "Get a promotion", count: 4 },
      { label: "Move to a new career path", count: 4 },
      { label: "Learn Data Science & AI", count: 6 },
      { label: "Earn a global degree", count: 2 },
    ],
  },
];

export function Filter() {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const selectedCount = checked.size;

  return (
    <aside className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] lg:sticky lg:top-[86px]">
      <div className="flex items-center justify-between">
        <h4 className="text-base font-bold text-ink">Filter</h4>
        {selectedCount > 0 && (
          <button
            onClick={() => setChecked(new Set())}
            className="text-[0.78rem] font-bold text-brand hover:text-brand-dark"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="mt-4 space-y-6">
        {FILTER_GROUPS.map((group) => (
          <div key={group.heading}>
            <div className="text-[0.72rem] font-bold uppercase tracking-wide text-muted">
              {group.heading}
            </div>
            <div className="mt-2.5 space-y-0.5">
              {group.options.map((opt) => {
                const key = `${group.heading}:${opt.label}`;
                const isOn = checked.has(key);
                return (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-ink-2 transition-colors hover:bg-soft"
                  >
                    <input
                      type="checkbox"
                      checked={isOn}
                      onChange={() => toggle(key)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] border transition-colors",
                        isOn ? "border-brand bg-brand text-white" : "border-line bg-white"
                      )}
                    >
                      {isOn && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    <span className="flex-1">{opt.label}</span>
                    <span className="text-[0.78rem] text-muted">{opt.count}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Button size="sm" className="mt-6 w-full">
        Apply filters{selectedCount > 0 ? ` (${selectedCount})` : ""}
      </Button>
    </aside>
  );
}
