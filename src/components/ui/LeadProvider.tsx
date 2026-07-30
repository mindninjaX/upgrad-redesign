"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { LeadModal } from "./LeadModal";

type OpenArgs = { goal?: string; title?: string; subtitle?: string };
type LeadCtx = { open: (args?: OpenArgs) => void };

const LeadContext = createContext<LeadCtx | null>(null);

export function useLead(): LeadCtx {
  const ctx = useContext(LeadContext);
  if (!ctx) throw new Error("useLead must be used within <LeadProvider>");
  return ctx;
}

/** App-wide lead-capture modal. Any CTA can call useLead().open() to launch it. */
export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ open: boolean } & OpenArgs>({ open: false });

  const open = useCallback((args?: OpenArgs) => setState({ open: true, ...args }), []);
  const onClose = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <LeadContext.Provider value={{ open }}>
      {children}
      <LeadModal
        open={state.open}
        onClose={onClose}
        goal={state.goal}
        title={state.title}
        subtitle={state.subtitle}
      />
    </LeadContext.Provider>
  );
}
