// lib/calculators.ts
//
// Pure calculation helpers for the Rashad Media calculators.
// No imports, no side effects — safe to use from client or server code.
//
// NOTE (internal only): the comments in this file explain the math so the
// owner can tune the assumptions. This math must never appear in site copy.

// ---------------------------------------------------------------------------
// ASSUMPTIONS — every tunable default lives here, in one place.
// Adjust these values and all calculators pick up the change.
// ---------------------------------------------------------------------------

/** Weeks in an average month: 52 weeks / 12 months. */
export const WEEKS_PER_MONTH = 52 / 12;

/**
 * ASSUMPTION (owner-tunable): share of missed callers who eventually
 * book anyway (they call back, book online, walk in, etc.).
 * Default: 25% — so 75% of missed callers are treated as lost.
 */
export const DEFAULT_REBOOK_SHARE_PCT = 25;

/** Default length of one appointment, in minutes. */
export const DEFAULT_APPOINTMENT_MINUTES = 60;

/**
 * ASSUMPTION (owner-tunable): share of overdue patients expected to
 * return if they are contacted with a recall / reactivation outreach.
 * Default: 30%.
 */
export const DEFAULT_RETURN_SHARE_PCT = 30;

// ---------------------------------------------------------------------------
// Internal clamping helpers
// ---------------------------------------------------------------------------

/** Clamp a value to be at least 0 (non-finite input becomes 0). */
function clampNonNegative(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, value);
}

/** Clamp a percentage to the 0–100 range. */
function clampPct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

// ---------------------------------------------------------------------------
// 1. Missed-call leak
// ---------------------------------------------------------------------------

export interface MissedCallLeakInput {
  callsPerWeek: number;
  missedCallsPerWeek: number;
  newAppointmentValue: number;
  rebookSharePct: number;
}

export interface MissedCallLeakResult {
  missedNewPatientsPerMonth: number;
  monthlyLeak: number;
  annualLeak: number;
}

export function missedCallLeak(
  input: MissedCallLeakInput,
): MissedCallLeakResult {
  const callsPerWeek = clampNonNegative(input.callsPerWeek);
  // Guard: missed calls can never exceed total calls — clamp missed to calls.
  const missedCallsPerWeek = Math.min(
    clampNonNegative(input.missedCallsPerWeek),
    callsPerWeek,
  );
  const newAppointmentValue = clampNonNegative(input.newAppointmentValue);
  // A share is a percentage, so it is also capped at 100 to avoid a
  // negative "lost" figure if a caller passes more than 100.
  const rebookSharePct = clampPct(input.rebookSharePct);

  // Lost callers per week: the missed callers who never book anyway.
  //   lost/week = missed/week × (1 − rebookSharePct / 100)
  const lostPerWeek = missedCallsPerWeek * (1 - rebookSharePct / 100);

  // Monthly figures scale the weekly loss by the average weeks per month.
  const missedNewPatientsPerMonth = Math.round(lostPerWeek * WEEKS_PER_MONTH);
  const monthlyLeak = Math.round(
    lostPerWeek * newAppointmentValue * WEEKS_PER_MONTH,
  );
  const annualLeak = monthlyLeak * 12;

  return { missedNewPatientsPerMonth, monthlyLeak, annualLeak };
}

// ---------------------------------------------------------------------------
// 2. No-show cost
// ---------------------------------------------------------------------------

export interface NoShowCostInput {
  appointmentsPerWeek: number;
  noShowRatePct: number;
  appointmentValue: number;
  appointmentMinutes: number;
}

export interface NoShowCostResult {
  emptyAppointmentsPerMonth: number;
  emptyHoursPerMonth: number;
  monthlyCost: number;
  annualCost: number;
}

export function noShowCost(input: NoShowCostInput): NoShowCostResult {
  const appointmentsPerWeek = clampNonNegative(input.appointmentsPerWeek);
  const noShowRatePct = clampPct(input.noShowRatePct);
  const appointmentValue = clampNonNegative(input.appointmentValue);
  const appointmentMinutes = clampNonNegative(input.appointmentMinutes);

  // Empty appointments per month (kept unrounded for the derived figures):
  //   empty/month = appointments/week × noShowRatePct / 100 × WEEKS_PER_MONTH
  const emptyPerMonthRaw =
    appointmentsPerWeek * (noShowRatePct / 100) * WEEKS_PER_MONTH;

  const emptyAppointmentsPerMonth = Math.round(emptyPerMonthRaw);
  // Empty hours use the unrounded monthly count so rounding does not
  // compound: hours = empty/month (raw) × appointmentMinutes / 60.
  const emptyHoursPerMonth =
    Math.round(emptyPerMonthRaw * (appointmentMinutes / 60) * 10) / 10;
  // Cost likewise uses the unrounded monthly count.
  const monthlyCost = Math.round(emptyPerMonthRaw * appointmentValue);
  const annualCost = monthlyCost * 12;

  return {
    emptyAppointmentsPerMonth,
    emptyHoursPerMonth,
    monthlyCost,
    annualCost,
  };
}

// ---------------------------------------------------------------------------
// 3. Recall / reactivation
// ---------------------------------------------------------------------------

export interface RecallReactivationInput {
  activePatients: number;
  overduePct: number;
  recallVisitValue: number;
  returnSharePct: number;
}

export interface RecallReactivationResult {
  overdueCount: number;
  recoverableVisits: number;
  recoverableValue: number;
}

export function recallReactivation(
  input: RecallReactivationInput,
): RecallReactivationResult {
  const activePatients = clampNonNegative(input.activePatients);
  const overduePct = clampPct(input.overduePct);
  const recallVisitValue = clampNonNegative(input.recallVisitValue);
  const returnSharePct = clampPct(input.returnSharePct);

  // Overdue patients (kept unrounded for the derived figures):
  //   overdue = activePatients × overduePct / 100
  const overdueRaw = activePatients * (overduePct / 100);
  const overdueCount = Math.round(overdueRaw);

  // Recoverable visits: the share of overdue patients expected to return
  // if contacted. Uses the unrounded overdue count.
  //   recoverable = overdue (raw) × returnSharePct / 100
  const recoverableRaw = overdueRaw * (returnSharePct / 100);
  const recoverableVisits = Math.round(recoverableRaw);

  // Recoverable value uses the unrounded recoverable-visit count.
  const recoverableValue = Math.round(recoverableRaw * recallVisitValue);

  return { overdueCount, recoverableVisits, recoverableValue };
}

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

/** Format a number as whole US dollars, e.g. "$4,320". */
export function formatUSD(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

/** Format a number with thousands separators, e.g. "4,320". */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(n);
}
