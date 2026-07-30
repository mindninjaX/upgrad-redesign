"use client";

import { Phone, Clock } from "lucide-react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Contact = {
  tab: string;
  label: string;
  phone: string;
  tel: string;
};

const CONTACTS: Contact[] = [
  { tab: "Indian Nationals", label: "For Indian nationals", phone: "1800 210 2020", tel: "18002102020" },
  { tab: "Foreign Nationals", label: "For foreign nationals", phone: "+91 8068792934", tel: "+918068792934" },
];

export function Support() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="eyebrow">upGrad learner support</div>
          <h2 className="mt-3 text-h2 text-ink">
            Talk to our <span className="accent">experts.</span>
          </h2>
          <p className="mt-3 flex items-center gap-2 text-muted">
            <Clock className="h-4 w-4 shrink-0 text-brand" />
            We are available 7 days a week, 10 AM to 7 PM
          </p>
        </div>

        <TabGroup>
          <TabList className="inline-flex gap-1 rounded-full border border-line bg-white p-1 shadow-[var(--shadow-card)]">
            {CONTACTS.map((c) => (
              <Tab
                key={c.tab}
                className={({ selected }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm font-semibold outline-none transition-colors",
                    selected ? "bg-brand text-white" : "text-ink-2 hover:text-brand"
                  )
                }
              >
                {c.tab}
              </Tab>
            ))}
          </TabList>

          <TabPanels className="mt-4">
            {CONTACTS.map((c) => (
              <TabPanel key={c.tab} className="outline-none">
                <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-muted">{c.label}</div>
                      <a
                        href={`tel:${c.tel}`}
                        className="text-xl font-extrabold tracking-tight text-ink transition-colors hover:text-brand"
                      >
                        {c.phone}
                      </a>
                    </div>
                  </div>
                  <Button href={`tel:${c.tel}`} size="sm">
                    <Phone className="h-4 w-4" /> Call now
                  </Button>
                </div>
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
      </div>
    </section>
  );
}
