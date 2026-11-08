// PM Surya Ghar calculator inputs.
//
// Subsidy slabs (perKwUpTo2, perKwThirdKw, maxSubsidy) are confirmed at the
// special-category state rate for Uttarakhand. All other values remain
// indicative — verify before launch, then flip `confirmed`.
//
// Portal: https://pmsuryaghar.gov.in

export interface Assumption<T> {
  value: T;
  unit: string;
  source: string;
  confirmed: boolean;
}

/** Central subsidy slabs — Uttarakhand special-category state rate. */
export const subsidySlabs = {
  perKwUpTo2: {
    value: 33000,
    unit: "₹/kW",
    source: "PM Surya Ghar CFA — special-category state rate (Uttarakhand), confirmed by client",
    confirmed: true,
  },
  perKwThirdKw: {
    value: 19800,
    unit: "₹/kW",
    source: "PM Surya Ghar CFA — special-category state rate (Uttarakhand), confirmed by client",
    confirmed: true,
  },
  maxSubsidy: {
    value: 85800,
    unit: "₹",
    source: "PM Surya Ghar CFA — special-category state rate (Uttarakhand), confirmed by client",
    confirmed: true,
  },
  /** PM Surya Ghar applies to residential rooftops only, up to this capacity. */
  residentialOnlyUpToKw: {
    value: 10,
    unit: "kW",
    source: "Residential rooftop eligibility ceiling",
    confirmed: false,
  },
  /** Kept for internal reference — same value as residentialOnlyUpToKw. */
  eligibleUpToKw: {
    value: 10,
    unit: "kW",
    source: "Residential rooftop eligibility ceiling",
    confirmed: false,
  },
} as const;

export const generation: Record<string, Assumption<number>> = {
  dailyYieldPerKw: { value: 4.2, unit: "kWh/kW/day", source: "Uttarakhand irradiance range — district average not yet sourced", confirmed: false },
  performanceRatio: { value: 0.78, unit: "ratio", source: "Typical rooftop PR, not measured on Dev Bhoomi installs", confirmed: false },
};

export const financials: Record<string, Assumption<number>> = {
  installedCostPerKw: { value: 60000, unit: "₹/kW", source: "Indicative rooftop benchmark — NOT a Dev Bhoomi quote", confirmed: false },
  tariffPerUnit: { value: 6.5, unit: "₹/kWh", source: "UPCL domestic slab — needs current tariff order", confirmed: false },
  annualTariffEscalation: { value: 0.03, unit: "fraction/yr", source: "Assumed escalation, not from a tariff order", confirmed: false },
  annualDegradation: { value: 0.006, unit: "fraction/yr", source: "Typical module degradation, manufacturer-dependent", confirmed: false },
  horizonYears: { value: 25, unit: "years", source: "Standard module performance warranty horizon", confirmed: false },
};

/** Discrete kW stops for the slider — gives small home sizes their own room. */
export const kwStops = [3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500] as const;

export const inputRange = {
  minKw: 3,
  maxKw: 500,
  defaultKw: 3,
} as const;

/** True while any constant above is unverified — drives the on-page marker. */
export const calculatorNeedsConfirmation = true;

export interface CalculatorResult {
  kw: number;
  monthlyUnits: number;
  annualUnits: number;
  subsidy: number;
  grossCost: number;
  netCost: number;
  firstYearSaving: number;
  paybackYears: number;
  lifetimeSaving: number;
  /** "partial" = below max slab; "max" = slab maxed (3–10 kW); "notEligible" = above 10 kW. */
  subsidyStatus: "partial" | "max" | "notEligible";
}

/** Returns 0 for commercial/industrial (>10 kW); otherwise the slab amount capped at 3 kW equiv. */
export function computeSubsidy(kw: number): number {
  if (kw > subsidySlabs.residentialOnlyUpToKw.value) return 0;
  const capped = Math.min(kw, 3);
  const firstTwo = Math.min(capped, 2) * subsidySlabs.perKwUpTo2.value;
  const third = Math.max(0, capped - 2) * subsidySlabs.perKwThirdKw.value;
  return Math.min(firstTwo + third, subsidySlabs.maxSubsidy.value);
}

export function calculate(kw: number): CalculatorResult {
  const daily = kw * generation.dailyYieldPerKw.value * generation.performanceRatio.value;
  const annualUnits = daily * 365;
  const subsidy = computeSubsidy(kw);
  const grossCost = kw * financials.installedCostPerKw.value;
  const netCost = Math.max(0, grossCost - subsidy);
  const firstYearSaving = annualUnits * financials.tariffPerUnit.value;

  let cumulative = 0;
  let payback = 0;
  let lifetime = 0;
  for (let year = 0; year < financials.horizonYears.value; year++) {
    const units = annualUnits * Math.pow(1 - financials.annualDegradation.value, year);
    const tariff = financials.tariffPerUnit.value * Math.pow(1 + financials.annualTariffEscalation.value, year);
    const saving = units * tariff;
    lifetime += saving;
    if (payback === 0) {
      cumulative += saving;
      if (cumulative >= netCost) payback = year + 1 - (cumulative - netCost) / saving;
    }
  }

  const subsidyStatus: CalculatorResult["subsidyStatus"] =
    kw > subsidySlabs.residentialOnlyUpToKw.value
      ? "notEligible"
      : kw >= 3
        ? "max"
        : "partial";

  return {
    kw,
    monthlyUnits: annualUnits / 12,
    annualUnits,
    subsidy,
    grossCost,
    netCost,
    firstYearSaving,
    paybackYears: payback,
    lifetimeSaving: lifetime,
    subsidyStatus,
  };
}
