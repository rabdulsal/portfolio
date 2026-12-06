"use client";

import { useState } from "react";
import type { FormEvent } from "react";
// DROP-IN CHECK: confirm the Panel/Card export names and prop API against
// the real "@/components/custom/surfaces" (surfaces.tsx) on drop-in — this
// component assumes Panel accepts `className` and `children`.
import { Panel } from "@/components/custom/surfaces";

export interface CalculatorGateProps {
  calculator: string;
  teaser: string;
  summary: string;
}

export default function CalculatorGate({
  calculator,
  teaser,
  summary,
}: CalculatorGateProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [practiceName, setPracticeName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          practiceName,
          calculator,
          summary,
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
    } catch {
      setError("Something went wrong sending that. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClassName =
    "w-full rounded-none border border-foreground/15 bg-foreground/5 px-3 py-2 text-foreground placeholder:text-foreground/40 focus:border-foreground/40 focus:outline-none";
  const labelClassName = "mb-1 block min-h-[2lh] text-sm font-medium text-foreground";

  if (submitted) {
    return (
      <Panel className="bg-foreground/5">
        <p className="text-foreground">
          Your numbers are in. I go through them myself and reply with the full breakdown.
        </p>
        <p className="mt-3 text-foreground/70">
          Rather talk it through?{" "}
          <a href="/book" className="font-medium text-foreground underline">
            Book a free 30-minute discovery call.
          </a>
        </p>
      </Panel>
    );
  }

  return (
    <Panel className="bg-foreground/5">
      <p className="italic text-foreground/70">{teaser}</p>

      <p className="mt-4 font-medium text-foreground">
        Want to make sense of this number? Get the full breakdown.
      </p>

      <form onSubmit={handleSubmit} className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="calculator-gate-name" className={labelClassName}>
            Name
          </label>
          <input
            id="calculator-gate-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="calculator-gate-email" className={labelClassName}>
            Business email
          </label>
          <input
            id="calculator-gate-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="calculator-gate-phone" className={labelClassName}>
            Phone <span className="text-foreground/50">(optional)</span>
          </label>
          <input
            id="calculator-gate-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="calculator-gate-practice-name"
            className={labelClassName}
          >
            Practice name <span className="text-foreground/50">(optional)</span>
          </label>
          <input
            id="calculator-gate-practice-name"
            name="practiceName"
            type="text"
            value={practiceName}
            onChange={(event) => setPracticeName(event.target.value)}
            className={inputClassName}
          />
        </div>
        </div>

        {error ? (
          <p role="alert" className="text-sm text-foreground/70">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-none border border-foreground/15 bg-foreground px-4 py-2 font-medium text-background disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Sending…" : "Get the full breakdown"}
        </button>
      </form>
    </Panel>
  );
}
