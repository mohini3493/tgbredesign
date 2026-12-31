"use client";

import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { calculateMileage, sampleInputs, type MileageResult } from "../mileage";

const rupees = (n: number, digits = 0) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
const trim = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function Field({
  label,
  name,
  unit,
  prefix,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  unit: string;
  prefix?: string;
  defaultValue: number;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-ink block text-sm font-medium">
        {label}
      </label>
      <div className="focus-within:border-secondary mt-1 flex h-11 items-center gap-1 rounded-[6px] border-2 border-[#c9d0d8] bg-white px-4 transition-colors">
        {prefix && <span className="font-display text-ink text-2xl font-bold">{prefix}</span>}
        <input
          id={id}
          name={name}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          required={required}
          defaultValue={defaultValue}
          className="font-display text-ink w-full min-w-0 [appearance:textfield] bg-transparent text-2xl font-bold outline-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <span className="text-ink shrink-0 text-base font-semibold">{unit}</span>
      </div>
    </div>
  );
}

/** "Calculate your bike mileage" card: distance + fuel (+ optional price) → km/L and costs. */
export function MileageCalculator() {
  const [result, setResult] = useState<MileageResult | null>(() =>
    calculateMileage(sampleInputs.distanceKm, sampleInputs.fuelL, sampleInputs.pricePerL),
  );
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const num = (k: string) => Number.parseFloat(String(data.get(k) ?? ""));
    const price = num("price");
    const next = calculateMileage(
      num("distance"),
      num("fuel"),
      Number.isFinite(price) ? price : undefined,
    );
    setError(next ? null : "Enter a distance and fuel amount above zero.");
    setResult(next);
  };

  const results = [
    { label: "Mileage", value: result ? `${trim(result.kmpl)} km/L` : "–", accent: true },
    { label: "Total fuel cost", value: result?.totalCost != null ? rupees(result.totalCost) : "–" },
    { label: "Cost per km", value: result?.costPerKm != null ? rupees(result.costPerKm, 2) : "–" },
  ];

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="scroll-mt-24 rounded-[14px] bg-white px-6 pt-4 pb-5 shadow-[0_12px_40px_rgba(17,20,24,0.14)]"
    >
      <h2
        id="calculator-title"
        className="text-ink text-[28px] font-bold tracking-tight md:text-[32px]"
      >
        Calculate your bike mileage
      </h2>
      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-3 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto] lg:gap-7"
      >
        <Field
          label="Distance travelled"
          name="distance"
          unit="km"
          defaultValue={sampleInputs.distanceKm}
          required
        />
        <Field label="Fuel used" name="fuel" unit="L" defaultValue={sampleInputs.fuelL} required />
        <Field
          label="Fuel price (optional)"
          name="price"
          unit="/L"
          prefix="₹"
          defaultValue={sampleInputs.pricePerL}
        />
        <button
          type="submit"
          className="bg-primary hover:bg-primary-hover font-display h-11 rounded-[6px] px-7 text-xl font-bold text-white transition-colors"
        >
          Calculate
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-[#d6336c]">
          {error}
        </p>
      )}
      <dl
        aria-live="polite"
        className="mt-5 grid gap-4 rounded-[10px] bg-[#dbeafb] px-6 py-4 sm:grid-cols-3 sm:divide-x sm:divide-[#8aa0b8]"
      >
        {results.map((r) => (
          <div
            key={r.label}
            className={cn(
              "flex flex-col-reverse",
              r.accent ? "sm:pl-6" : "items-center text-center",
            )}
          >
            <dd
              className={cn(
                "font-display text-[44px] leading-none font-bold md:text-[52px]",
                r.accent ? "text-[#1d3fe0]" : "text-ink",
              )}
            >
              {r.value}
            </dd>
            <dt
              className={cn("mb-1 text-lg font-semibold", r.accent ? "text-[#1d3fe0]" : "text-ink")}
            >
              {r.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
