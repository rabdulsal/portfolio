"use client";

import { useState } from "react";
import type { FormEvent } from "react";

// DROP-IN CHECK: confirm `noShowCost`, `DEFAULT_APPOINTMENT_MINUTES`, `formatUSD`, and `formatNumber` are named exports of "@/lib/calculators" with these exact signatures in the Mac repo.
import {
  DEFAULT_APPOINTMENT_MINUTES,
  formatNumber,
  formatUSD,
  noShowCost,
} from "@/lib/calculators";
// DROP-IN CHECK: confirm `CalculatorGate` is the default export of "@/components/custom/CalculatorGate" and accepts `calculator`, `teaser`, and `summary` props in the Mac repo.
import CalculatorGate from "@/components/custom/CalculatorGate";
import FieldHint from "@/components/custom/FieldHint";
// DROP-IN CHECK: confirm `Card` is a named export of "@/components/custom/surfaces" and that it accepts `children` and `className` in the Mac repo.
import { Card } from "@/components/custom/surfaces";
import { BeamFrame, ParallaxImage } from "@/components/custom/PresenceFx";

type NoShowCostResult = ReturnType<typeof noShowCost>;

const inputClassName =
  "w-full rounded-none border border-foreground/20 bg-transparent px-3 py-2";
const labelClassName = "mb-2 block min-h-[2lh] text-sm font-medium";

export default function NoShowCostCalculator() {
  const [appointmentsPerWeek, setAppointmentsPerWeek] = useState("");
  const [noShowRatePct, setNoShowRatePct] = useState("");
  const [appointmentValue, setAppointmentValue] = useState("");
  const [appointmentMinutes, setAppointmentMinutes] = useState(
    String(DEFAULT_APPOINTMENT_MINUTES),
  );
  const [result, setResult] = useState<NoShowCostResult | null>(null);

  const parsedAppointmentsPerWeek = Number(appointmentsPerWeek);
  const parsedNoShowRatePct = Number(noShowRatePct);
  const parsedAppointmentValue = Number(appointmentValue);
  const parsedAppointmentMinutes = Number(appointmentMinutes);

  const isValid =
    appointmentsPerWeek.trim() !== "" &&
    Number.isFinite(parsedAppointmentsPerWeek) &&
    parsedAppointmentsPerWeek > 0 &&
    noShowRatePct.trim() !== "" &&
    Number.isFinite(parsedNoShowRatePct) &&
    parsedNoShowRatePct >= 0 &&
    parsedNoShowRatePct <= 100 &&
    appointmentValue.trim() !== "" &&
    Number.isFinite(parsedAppointmentValue) &&
    parsedAppointmentValue > 0 &&
    appointmentMinutes.trim() !== "" &&
    Number.isFinite(parsedAppointmentMinutes) &&
    parsedAppointmentMinutes > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;
    setResult(
      noShowCost({
        appointmentsPerWeek: parsedAppointmentsPerWeek,
        noShowRatePct: parsedNoShowRatePct,
        appointmentValue: parsedAppointmentValue,
        appointmentMinutes: parsedAppointmentMinutes,
      }),
    );
  }

  return (
    <div>
      <div className="grid items-start gap-16 lg:grid-cols-2">
        <div className="space-y-4 text-foreground/80">
          <p>
            Every practice has a number for the appointments that never happen.
          </p>
          <p>Almost nobody has added it up.</p>
          <p>
            This calculator adds it up with your schedule and your rate.
          </p>
          <p>
            Planet DDS put the average practice&rsquo;s no-show rate at 7.4% in
            2025, across 3,400 practices — before late cancellations. Henry
            Schein One&rsquo;s benchmark has top practices under 1%.
          </p>
          <p>Your rate is the one that costs you money. Put it in.</p>
        </div>
        <BeamFrame>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="appointments-per-week" className={labelClassName}>
            Appointments on your schedule in a week
          </label>
          <input
            id="appointments-per-week"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={appointmentsPerWeek}
            onChange={(event) => setAppointmentsPerWeek(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="no-show-rate" className={labelClassName}>
            Share that no-show or cancel too late to refill
            <FieldHint text="Your honest number, not the one you tell yourself." />
          </label>
          <input
            id="no-show-rate"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="any"
            value={noShowRatePct}
            onChange={(event) => setNoShowRatePct(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="appointment-value" className={labelClassName}>
            Average value of one appointment
          </label>
          <input
            id="appointment-value"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={appointmentValue}
            onChange={(event) => setAppointmentValue(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="appointment-minutes" className={labelClassName}>
            Length of a typical appointment
          </label>
          <input
            id="appointment-minutes"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={appointmentMinutes}
            onChange={(event) => setAppointmentMinutes(event.target.value)}
            className={inputClassName}
          />
        </div>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="mt-6 rounded-none border border-foreground/20 bg-foreground/5 px-4 py-2 font-medium hover:bg-foreground/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          See my score
        </button>
      </form>
        </BeamFrame>
      </div>

      {result ? (
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          <ParallaxImage
            src="/images/tools-abstract-no-show.jpg"
            alt="A glass calendar grid lit in gold with one empty square in the middle"
            className="h-64 lg:h-auto"
          />
          <div className="space-y-8">
          <Card>
            <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {formatUSD(result.monthlyCost)} a month sits in empty chairs.
            </p>
            <p className="mt-4 text-foreground/80">
              That is time your team held, your room sat ready, and no patient
              ever arrived for.
            </p>
            <p className="mt-4 text-foreground/80">
              {formatNumber(result.emptyAppointmentsPerMonth)} empty
              appointments a month — about {result.emptyHoursPerMonth} hours
              of held time.
            </p>
            <p className="mt-4 text-foreground/70">
              {formatUSD(result.annualCost)} a year.
            </p>
          </Card>

          <CalculatorGate
            calculator="no-show-cost"
            teaser="Empty chairs are rarely random. They cluster — on certain days, at certain hours, with certain kinds of appointments, and the pattern usually starts…"
            summary={`${formatUSD(result.monthlyCost)} a month in empty chairs — ${formatNumber(result.emptyAppointmentsPerMonth)} empty appointments a month, ${formatUSD(result.annualCost)} a year.`}
          />
          </div>
        </div>
      ) : null}
    </div>
  );
}
