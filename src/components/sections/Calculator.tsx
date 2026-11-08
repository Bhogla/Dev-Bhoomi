import { useMemo, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import {
  calculate,
  inputRange,
  kwStops,
  subsidySlabs,
  generation,
  financials,
  calculatorNeedsConfirmation,
} from "../../data/calculator";
import { rupees, rupeesCompact, units, years } from "../../lib/format";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { ConfirmNotice } from "../ui/ConfirmBadge";
import { type as t, button } from "../../lib/design";
import { cn } from "../../lib/utils";

export type CalculatorVariant = "full" | "compact";

/**
 * Section 5. Result shown immediately from the slider — no details required.
 * Every constant lives in data/calculator.ts; nothing is hard-coded here.
 *
 * Two variants, one component:
 *  - "full"    (/install) slider + headline + four-stat grid, CTA to contact.
 *  - "compact" (home)     slider + headline + one supporting line, CTA into
 *                         the install branch. No stat grid.
 *
 * Slider moves over kwStops indexes so small home sizes get room on the track.
 * A numeric input alongside the kW readout lets people type an exact size;
 * the slider then snaps to the nearest stop, but the typed value is calculated.
 */
export function Calculator({ variant = "full" }: { variant?: CalculatorVariant }) {
  const [kw, setKw] = useState<number>(inputRange.defaultKw);
  // Local draft for the number <input> — updated on blur/enter
  const [inputDraft, setInputDraft] = useState<string>(String(inputRange.defaultKw));
  const numberInputRef = useRef<HTMLInputElement>(null);

  const r = useMemo(() => calculate(kw), [kw]);
  const compact = variant === "compact";

  // Slider index = nearest stop to current kw
  const sliderIndex = useMemo(() => {
    let nearest = 0;
    let minDist = Infinity;
    kwStops.forEach((stop, i) => {
      const d = Math.abs(stop - kw);
      if (d < minDist) { minDist = d; nearest = i; }
    });
    return nearest;
  }, [kw]);

  function handleSlider(e: React.ChangeEvent<HTMLInputElement>) {
    const idx = Number(e.target.value);
    const val = kwStops[idx];
    setKw(val);
    setInputDraft(String(val));
  }

  function commitDraft() {
    const parsed = Number(inputDraft);
    if (!Number.isFinite(parsed)) { setInputDraft(String(kw)); return; }
    const clamped = Math.max(inputRange.minKw, Math.min(inputRange.maxKw, Math.round(parsed)));
    setKw(clamped);
    setInputDraft(String(clamped));
  }

  function handleDraftKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") { commitDraft(); numberInputRef.current?.blur(); }
  }

  const secondaryStats = [
    { label: "Monthly generation", value: `${units(r.monthlyUnits)} kWh` },
    {
      label: "Central subsidy",
      value: r.subsidyStatus === "notEligible" ? "Not eligible" : rupees(r.subsidy),
    },
    {
      label: r.subsidyStatus === "notEligible" ? "Estimated system cost" : "Net cost after subsidy",
      value: r.netCost >= 100000 ? rupeesCompact(r.netCost) : rupees(r.netCost),
    },
    { label: "Payback period", value: years(r.paybackYears) },
  ];

  const cta = compact
    ? { label: "See the full breakdown", to: "/install", variant: button.secondary }
    : { label: "Book a site survey", to: "/contact", variant: button.primary };

  const maxSubsidy = subsidySlabs.maxSubsidy.value;
  const residentialCeiling = subsidySlabs.residentialOnlyUpToKw.value;

  return (
    <Section
      id="calculator"
      eyebrow="PM Surya Ghar"
      title={compact ? "What would solar save you?" : "What would it save you?"}
      lede={
        compact
          ? "Move the slider to your system size. The estimate appears straight away — no details needed."
          : "Move the slider to your system size. The estimate appears straight away — you do not have to give us anything to see it."
      }
      tone="raised"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <Reveal>
          <div className="rounded-[32px] border border-slate-200/60 bg-surface p-7 shadow-[0_24px_60px_-24px_rgba(10,27,51,0.06)] md:p-8">
            <label htmlFor="kw" className="font-sans text-[13px] font-semibold text-ink">
              System size
            </label>

            {/* kW readout + inline numeric input */}
            <div className="mt-3 flex items-baseline gap-3">
              <p className="tnum font-display text-[44px] font-medium leading-none tracking-tight text-ink">
                {kw}
              </p>
              <span className="font-display text-[20px] text-ink-muted">kW</span>
              {/* Exact-size number input */}
              <div className="ml-auto flex items-baseline gap-1">
                <input
                  ref={numberInputRef}
                  type="number"
                  min={inputRange.minKw}
                  max={inputRange.maxKw}
                  step={1}
                  value={inputDraft}
                  onChange={(e) => setInputDraft(e.target.value)}
                  onBlur={commitDraft}
                  onKeyDown={handleDraftKeyDown}
                  aria-label="Exact system size in kW"
                  className="tnum w-[4.5rem] rounded-xl border border-[var(--hairline)] bg-surface px-2 py-1 text-center font-sans text-[13px] text-ink focus:border-panel-blue focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span className="font-sans text-[11px] text-ink-muted">kW</span>
              </div>
            </div>

            <input
              id="kw"
              type="range"
              min={0}
              max={kwStops.length - 1}
              step={1}
              value={sliderIndex}
              onChange={handleSlider}
              aria-describedby="kw-help"
              aria-valuemin={inputRange.minKw}
              aria-valuemax={inputRange.maxKw}
              aria-valuenow={kw}
              aria-valuetext={`${kw} kW`}
              className="mt-6 w-full accent-[var(--color-solar-amber)]"
            />

            <div className="tnum mt-2 flex justify-between font-sans text-[11px] text-ink-muted">
              <span>{inputRange.minKw} kW</span>
              <span>{inputRange.maxKw} kW</span>
            </div>

            <p id="kw-help" className="mt-5 font-sans text-[12px] leading-relaxed text-ink-muted">
              Homes usually need 3–10 kW. Businesses, factories and farms go up to 500 kW.
              The central subsidy applies to homes only and is capped at {rupees(maxSubsidy)}.
            </p>

            {/* Status note — replaces the old "above 3 kW" note */}
            {r.subsidyStatus === "max" && (
              <p className="mt-4 rounded-xl border border-panel-blue/30 bg-panel-blue/10 px-4 py-3 font-sans text-[12px] leading-relaxed text-panel-blue-deep">
                You qualify for the maximum central subsidy of {rupees(maxSubsidy)} under PM Surya Ghar.
              </p>
            )}
            {r.subsidyStatus === "notEligible" && (
              <p className="mt-4 rounded-xl border border-panel-blue/30 bg-panel-blue/10 px-4 py-3 font-sans text-[12px] leading-relaxed text-panel-blue-deep">
                Commercial and industrial systems don't qualify for PM Surya Ghar subsidy — this estimate doesn't include any subsidy.
              </p>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className={t.figureLabel}>
              Estimated savings over {financials.horizonYears.value} years
            </p>
            {/* The one amber moment in this section: the headline result. */}
            <p className="tnum mt-3 min-w-0 break-all font-display text-[52px] font-medium leading-none tracking-tight text-solar-amber-deep md:text-[68px]">
              {rupeesCompact(r.lifetimeSaving)}
            </p>
            <p className="tnum mt-3 font-sans text-[13px] text-ink-muted">
              First-year saving about {rupees(r.firstYearSaving)} · {units(r.annualUnits)} kWh a year
            </p>

            {/* Compact variant: subsidy status line */}
            {compact && r.subsidyStatus === "max" && (
              <p className="tnum mt-1 font-sans text-[12px] text-ink-muted">
                Includes {rupees(r.subsidy)} central subsidy under PM Surya Ghar
              </p>
            )}
            {compact && r.subsidyStatus === "notEligible" && (
              <p className="tnum mt-1 font-sans text-[12px] text-ink-muted">
                No central subsidy above {residentialCeiling} kW
              </p>
            )}

            {!compact && (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--hairline)] pt-8">
                {secondaryStats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-sans text-[12px] text-ink-muted">{s.label}</dt>
                    <dd className="tnum mt-1 font-display text-[22px] md:text-[26px] font-medium leading-[1.25] tracking-tight text-ink">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <Link to={cta.to} className={cn(button.base, button.md, cta.variant, "mt-8")}>
              {cta.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {calculatorNeedsConfirmation && (
              <ConfirmNotice className="mt-8">
                Estimate only, not a quotation. Subsidy is the PM Surya Ghar central rate for Uttarakhand.
                Generation ({generation.dailyYieldPerKw.value} kWh/kW/day), tariff (₹{financials.tariffPerUnit.value}/kWh)
                and installed cost ({rupees(financials.installedCostPerKw.value)}/kW) are indicative
                residential figures pending verification — larger commercial systems typically cost less per kW
                and pay a higher tariff, so treat estimates above 10 kW as a rough guide.
              </ConfirmNotice>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
