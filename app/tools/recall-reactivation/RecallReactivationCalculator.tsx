"use client";

import { useState } from "react";
import type { FormEvent } from "react";

// DROP-IN CHECK: confirm these exports and the recallReactivation input/output shape in "@/lib/calculators".
import {
  DEFAULT_RETURN_SHARE_PCT,
  formatNumber,
  formatUSD,
  recallReactivation,
} from "@/lib/calculators";
// DROP-IN CHECK: confirm the default export and the calculator/teaser/summary props of "@/components/custom/CalculatorGate".
import CalculatorGate from "@/components/custom/CalculatorGate";
import FieldHint from "@/components/custom/FieldHint";
// DROP-IN CHECK: confirm Panel from "@/components/custom/surfaces" accepts children and className.
import { Panel } from "@/components/custom/surfaces";
import { BeamFrame, ParallaxImage } from "@/components/custom/PresenceFx";

type RecallResult = ReturnType<typeof recallReactivation>;

const inputClassName =
  "w-full rounded-none border border-foreground/20 bg-transparent px-3 py-2 text-foreground placeholder:text-foreground/40 focus:border-foreground/40 focus:outline-none";

function parseField(value: string): number {
  return value.trim() === "" ? NaN : Number(value);
}

export default function RecallReactivationCalculator() {
  const [activePatients, setActivePatients] = useState("");
  const [overduePct, setOverduePct] = useState("");
  const [recallVisitValue, setRecallVisitValue] = useState("");
  const [returnSharePct, setReturnSharePct] = useState(
    String(DEFAULT_RETURN_SHARE_PCT),
  );
  const [result, setResult] = useState<RecallResult | null>(null);

  const activePatientsNum = parseField(activePatients);
  const overduePctNum = parseField(overduePct);
  const recallVisitValueNum = parseField(recallVisitValue);
  const returnSharePctNum = parseField(returnSharePct);

  const isValid =
    Number.isFinite(activePatientsNum) &&
    activePatientsNum > 0 &&
    Number.isFinite(overduePctNum) &&
    overduePctNum >= 0 &&
    overduePctNum <= 100 &&
    Number.isFinite(recallVisitValueNum) &&
    recallVisitValueNum > 0 &&
    Number.isFinite(returnSharePctNum) &&
    returnSharePctNum >= 0 &&
    returnSharePctNum <= 100;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;
    setResult(
      recallReactivation({
        activePatients: activePatientsNum,
        overduePct: overduePctNum,
        recallVisitValue: recallVisitValueNum,
        returnSharePct: returnSharePctNum,
      }),
    );
  }

  return (
    <div>
      <div className="grid items-start gap-16 lg:grid-cols-2">
        <div className="space-y-4 text-foreground/80">
          <p>Your cheapest new appointment is a patient you already have.</p>
          <p>
            Every practice carries a file of people who were due back and never
            got booked. A hygiene patient six months past due. A therapy client
            whose care plan paused and never resumed.
          </p>
          <p>This calculator sizes that file in your numbers.</p>
          <p>
            Henry Schein One&rsquo;s 2026 Catalyst Index puts the average dental
            practice&rsquo;s patient retention at 70%. The top 10% hold 94%. The
            distance between those two numbers is a waiting list you already
            own.
          </p>
        </div>
      <BeamFrame>
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="recall-active-patients"
              className="mb-2 block min-h-[2lh] text-sm font-medium"
            >
              Patients or clients on your active file
              <FieldHint text="Hygiene patients. Therapy clients in ongoing care. Everyone you expect back." />
            </label>
            <input
              id="recall-active-patients"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={activePatients}
              onChange={(event) => {
                setActivePatients(event.target.value);
                setResult(null);
              }}
              className={inputClassName}
            />
          </div>

          <div>
            <label
              htmlFor="recall-overdue-pct"
              className="mb-2 block min-h-[2lh] text-sm font-medium"
            >
              Share who are overdue for their next visit (%)
              <FieldHint text="Due for a cleaning, a check-in, the next step of a plan — and not booked." />
            </label>
            <input
              id="recall-overdue-pct"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="any"
              value={overduePct}
              onChange={(event) => {
                setOverduePct(event.target.value);
                setResult(null);
              }}
              className={inputClassName}
            />
          </div>

          <div>
            <label
              htmlFor="recall-visit-value"
              className="mb-2 block min-h-[2lh] text-sm font-medium"
            >
              What that return visit is worth ($)
              <FieldHint text="One hygiene visit. One session. Use the number you would actually collect." />
            </label>
            <input
              id="recall-visit-value"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={recallVisitValue}
              onChange={(event) => {
                setRecallVisitValue(event.target.value);
                setResult(null);
              }}
              className={inputClassName}
            />
          </div>

          <div>
            <label
              htmlFor="recall-return-share-pct"
              className="mb-2 block min-h-[2lh] text-sm font-medium"
            >
              Of those you reach out to, how many would come back? (%)
              <FieldHint text="Our starting guess is filled in. Yours is better — you know your patients." />
            </label>
            <input
              id="recall-return-share-pct"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="any"
              value={returnSharePct}
              onChange={(event) => {
                setReturnSharePct(event.target.value);
                setResult(null);
              }}
              className={inputClassName}
            />
          </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="mt-6 rounded-none bg-foreground px-5 py-2.5 font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
          >
            See my score
          </button>
        </form>
      </BeamFrame>
      </div>

      {result && (
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          <ParallaxImage
            src="/images/tools-abstract-recall.jpg"
            alt="A stack of frosted glass file cards circled by a gold arrow"
            className="h-64 lg:h-auto"
          />
          <div className="space-y-6">
          <Panel>
            <h2 className="text-2xl font-semibold leading-snug">
              {formatNumber(result.overdueCount)} of your patients are due
              back and unbooked.
            </h2>
            <p className="mt-3 text-foreground/70">
              They already know your name. They already trust the chair.
              Nobody has asked them back.
            </p>
            <p className="mt-4 text-foreground/80">
              A realistic reach-out brings back about{" "}
              {formatNumber(result.recoverableVisits)} of them —{" "}
              {formatUSD(result.recoverableValue)} in visits already inside
              your own file.
            </p>
          </Panel>

          <CalculatorGate
            calculator="recall-reactivation"
            teaser="They are not all the same kind of overdue. Some drifted a month. Some drifted two years — and the ones who come back first are usually…"
            summary={`${formatNumber(result.overdueCount)} patients due back and unbooked; about ${formatNumber(result.recoverableVisits)} likely to return — ${formatUSD(result.recoverableValue)} in visits.`}
          />
          </div>
        </div>
      )}
    </div>
  );
}
