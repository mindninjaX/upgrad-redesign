"use client";

import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from "@headlessui/react";
import { X, PhoneCall } from "lucide-react";
import { LeadForm } from "./LeadForm";

export function LeadModal({
  open,
  onClose,
  goal,
  title,
  subtitle,
}: {
  open: boolean;
  onClose: () => void;
  goal?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-[70]">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-ink/50 backdrop-blur-sm transition duration-200 data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
        <DialogPanel
          transition
          className="w-full max-w-md rounded-3xl bg-white p-6 shadow-[var(--shadow-lg)] transition duration-200 data-[closed]:scale-95 data-[closed]:opacity-0 sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-[0.72rem] font-bold uppercase tracking-wide text-brand">
                <PhoneCall className="h-3.5 w-3.5" /> Free · no obligation
              </div>
              <DialogTitle className="mt-3 text-xl font-extrabold text-ink">
                {title ?? "Get free career counselling"}
              </DialogTitle>
              <p className="mt-1 text-sm text-muted">
                {subtitle ?? "Tell us your goal and a career expert will call you back."}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-5">
            <LeadForm key={goal ?? "default"} defaultGoal={goal ?? ""} />
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
