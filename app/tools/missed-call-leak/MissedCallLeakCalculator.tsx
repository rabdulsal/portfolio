"use client";

import { useState } from "react";
import type { FormEvent } from "react";

// DROP-IN CHECK: confirm "@/lib/calculators" exports missedCallLeak, DEFAULT_REBOOK_SHARE_PCT, formatUSD, and formatNumber with these signatures in the Mac repo.
import {
  DEFAULT_REBOOK_SHARE_PCT,
  formatNumber,
  formatUSD,
  missedCallLeak,
} from "@/lib/calculators";
// DROP-IN CHECK: confirm "@/components/custom/CalculatorGate" default-exports a component accepting { calculator, teaser, summary } in the Mac repo.
import CalculatorGate from "@/components/custom/CalculatorGate";
import FieldHint from "@/components/custom/FieldHint";
// DROP-IN CHECK: confirm "@/components/custom/surfaces" exports Panel and Card with these names in the Mac repo.
import { Card } from "@/components/custom/surfaces";
import { BeamFrame, ParallaxImage } from "@/components/custom/PresenceFx";

type Result = ReturnType<typeof missedCallLeak>;

function parseField(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

const inputClassName =
  "w-full rounded-none border border-foreground/20 bg-transparent px-3 py-2";

const labelClassName = "mb-1 block min-h-[2lh] text-sm font-medium";

export default function MissedCallLeakCalculator() {
  const [callsPerWeek, setCallsPerWeek] = useState("");
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState("");
  const [newAppointmentValue, setNewAppointmentValue] = useState("");
  const [rebookSharePct, setRebookSharePct] = useState(
    String(DEFAULT_REBOOK_SHARE_PCT),
  );
  const [result, setResult] = useState<Result | null>(null);

  const calls = parseField(callsPerWeek);
  const missed = parseField(missedCallsPerWeek);
  const value = parseField(newAppointmentValue);
  const rebook = parseField(rebookSharePct);

  const missedExceedsCalls =
    !Number.isNaN(calls) && !Number.isNaN(missed) && missed > calls;

  const isValid =
    [calls, missed, value, rebook].every(
      (field) => !Number.isNaN(field) && field >= 0,
    ) && !missedExceedsCalls;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) {
      return;
    }
    setResult(
      missedCallLeak({
        callsPerWeek: calls,
        missedCallsPerWeek: missed,
        newAppointmentValue: value,
        rebookSharePct: rebook,
      }),
    );
  }

  return (
    <div>
      <div className="grid items-start gap-16 lg:grid-cols-2">
        <div className="space-y-3 text-base leading-relaxed text-foreground/80">
          <p>
            Most practices cannot say how many calls went unanswered last week.
          </p>
          <p>Fewer can say what those calls were worth.</p>
          <p>
            This calculator puts your number on it. Your call volume. Your
            appointment value.
          </p>
          <p>
            Run it free. The full breakdown, with the pattern behind the number,
            comes from me by email.
          </p>
          <p className="text-sm text-foreground/70">
            In a CallRail survey of 1,000 US consumers, 82% said they would call
            a competitor if a business did not answer. Only 42% said they would
            leave a voicemail.
          </p>
        </div>
        <BeamFrame>
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="calls-per-week" className={labelClassName}>
                  Calls your practice gets in a week
                </label>
                <input
                  id="calls-per-week"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={callsPerWeek}
                  onChange={(event) => setCallsPerWeek(event.target.value)}
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="missed-calls-per-week"
                  className={labelClassName}
                >
                  Calls that go unanswered in a week
                  <FieldHint text="Voicemail counts. So does a ring that gives up." />
                </label>
                <input
                  id="missed-calls-per-week"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={missedCallsPerWeek}
                  onChange={(event) =>
                    setMissedCallsPerWeek(event.target.value)
                  }
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="new-appointment-value"
                  className={labelClassName}
                >
                  What a new patient is worth at the first visit
                </label>
                <input
                  id="new-appointment-value"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={newAppointmentValue}
                  onChange={(event) =>
                    setNewAppointmentValue(event.target.value)
                  }
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="rebook-share-pct" className={labelClassName}>
                  Of missed callers, how many eventually book anyway?
                  <FieldHint text="Our starting guess is filled in. Change it to yours — you know your front desk." />
                </label>
                <input
                  id="rebook-share-pct"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={rebookSharePct}
                  onChange={(event) => setRebookSharePct(event.target.value)}
                  className={inputClassName}
                />
              </div>
            </div>

            {missedExceedsCalls ? (
              <p className="mt-4 text-sm text-foreground/70">
                Missed calls can&apos;t be more than all calls.
              </p>
            ) : null}

            <button
              type="submit"
              disabled={!isValid}
              className="mt-6 w-full rounded-none border border-foreground/20 px-4 py-2 font-medium hover:bg-foreground/5 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              See my score
            </button>
          </form>
        </BeamFrame>
      </div>

      {result ? (
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          <ParallaxImage
            src="/images/tools-abstract-missed-call.jpg"
            alt="A frosted glass telephone handset over broken rings of teal, gold, and orange glass"
            className="h-64 lg:h-auto"
          />
          <Card>
            <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {formatUSD(result.monthlyLeak)} a month walks out through your
              phone.
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground/80">
              That is new-patient value that rang, got no answer, and never made
              it onto your schedule.
            </p>
            <p className="mt-3 text-base leading-relaxed">
              {formatNumber(result.missedNewPatientsPerMonth)} new patients a
              month never get booked.
            </p>
            <p className="mt-1 text-sm text-foreground/70">
              {formatUSD(result.annualLeak)} a year.
            </p>

            <div className="mt-6 border-t border-foreground/15 pt-6">
              <CalculatorGate
                calculator="missed-call-leak"
                teaser="Most of those calls do not spread evenly across the week. They cluster at two hours of the day, when your front desk is…"
                summary={`Missed-call leak: ${formatUSD(result.monthlyLeak)}/month, ${formatNumber(result.missedNewPatientsPerMonth)} new patients/month`}
              />
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
