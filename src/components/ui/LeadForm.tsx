"use client";

import { useState } from "react";
import { Checkbox, Field, Label } from "@headlessui/react";
import { Check, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

// upGrad's real "Or select your goal" chips, reused verbatim as goal options.
const GOALS = [
  "MBA Courses",
  "Data Science Courses",
  "AI Courses",
  "Agentic AI Courses",
  "Study Abroad",
  "MBA Abroad",
  "Masters Abroad",
  "Learn offline",
];

/**
 * The DPDP-compliant career-counselling lead form. Shared by the counselling
 * band and the lead modal so the capture experience is identical everywhere.
 */
export function LeadForm({
  defaultGoal = "",
  submitLabel = "Request my free call",
}: {
  defaultGoal?: string;
  submitLabel?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(defaultGoal);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = name.trim() !== "" && phone.trim() !== "" && goal !== "" && consent;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (canSubmit) setSubmitted(true);
  }

  const inputCls =
    "mt-1.5 w-full rounded-lg border border-line bg-soft px-3.5 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15";

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-lg font-extrabold text-ink">
          You&apos;re all set{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}.
        </h3>
        <p className="mt-1.5 max-w-xs text-sm text-muted">
          A career counsellor will call you within one working day about programs that match your
          goal.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="lead-name" className="text-sm font-bold text-ink">
          Name
        </label>
        <input
          id="lead-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className={inputCls}
        />
      </div>
      <div>
        <label htmlFor="lead-phone" className="text-sm font-bold text-ink">
          Phone
        </label>
        <input
          id="lead-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91"
          className={inputCls}
        />
      </div>
      <div>
        <label htmlFor="lead-goal" className="text-sm font-bold text-ink">
          Your goal
        </label>
        <select
          id="lead-goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className={cn(inputCls, goal === "" && "text-muted")}
        >
          <option value="" disabled>
            Select a goal
          </option>
          {GOALS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {/* DPDP Act 2023 + Rules 2025 consent — unticked by default, plain-language */}
      <Field className="flex items-start gap-3 rounded-lg bg-soft p-3">
        <Checkbox
          checked={consent}
          onChange={setConsent}
          className={cn(
            "mt-0.5 grid h-5 w-5 shrink-0 cursor-pointer place-items-center rounded-md border bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
            consent ? "border-brand bg-brand" : "border-line"
          )}
        >
          <Check
            className={cn(
              "h-3.5 w-3.5 text-white transition-opacity",
              consent ? "opacity-100" : "opacity-0"
            )}
          />
        </Checkbox>
        <Label className="cursor-pointer text-[0.8rem] leading-relaxed text-muted">
          I agree that upGrad may call or message me about programs that match my goal. No spam, and
          I can withdraw consent anytime. (DPDP Act, 2023)
        </Label>
      </Field>

      <Button
        type="submit"
        disabled={!canSubmit}
        className="w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitLabel} <PhoneCall className="h-4 w-4" />
      </Button>
      <p className="flex items-center justify-center gap-1.5 text-center text-[0.72rem] text-muted">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" /> Used only to contact you about matching
        programs.
      </p>
    </form>
  );
}
