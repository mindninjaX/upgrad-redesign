"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useLead } from "./ui/LeadProvider";

/** Floating chat + phone buttons, fixed lower-right, always in view (desktop). */
export function Fab() {
  const { open } = useLead();
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      <a
        href="tel:18002102020"
        title="Call an advisor"
        className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-brand shadow-[var(--shadow-float)] transition-transform hover:-translate-y-0.5"
      >
        <Phone className="h-5 w-5" />
      </a>
      <button
        type="button"
        title="Chat with us"
        onClick={() => open({ title: "Chat with an advisor", subtitle: "Leave your details and we'll reach out right away." })}
        className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-[var(--shadow-float)] transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
