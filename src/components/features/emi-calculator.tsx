"use client";

import { useMemo, useState } from "react";

import { Icon } from "@/components/primitives/icon";
import type { UiStrings } from "@/lib/schema";

type EmiCalculatorProps = {
  initialPrice: number;
  copy: UiStrings["emi"];
};

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function EmiCalculator({ initialPrice, copy }: EmiCalculatorProps) {
  const [price, setPrice] = useState(initialPrice);
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(8.6);
  const [years, setYears] = useState(20);

  const calc = useMemo(() => {
    const downPayment = Math.round((price * downPercent) / 100);
    const principal = Math.max(0, price - downPayment);
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;

    if (principal === 0 || months === 0) {
      return { emi: 0, principal: 0, totalInterest: 0, totalPayable: 0, downPayment };
    }
    if (monthlyRate === 0) {
      return {
        emi: principal / months,
        principal,
        totalInterest: 0,
        totalPayable: principal,
        downPayment,
      };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (principal * monthlyRate * factor) / (factor - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - principal;

    return { emi, principal, totalInterest, totalPayable, downPayment };
  }, [price, downPercent, rate, years]);

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Icon name="calculator" className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-heading text-lg font-bold text-foreground">{copy.title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{copy.subtitle}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="emi-price" className="font-medium text-foreground">
                {copy.propertyPriceLabel}
              </label>
              <span className="font-semibold text-primary">{formatInr(price)}</span>
            </div>
            <input
              id="emi-price"
              type="range"
              min={500000}
              max={Math.max(50000000, initialPrice * 1.5)}
              step={100000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="emi-down" className="font-medium text-foreground">
                {copy.downPaymentLabel} ({downPercent}%)
              </label>
              <span className="font-semibold text-foreground">{formatInr(calc.downPayment)}</span>
            </div>
            <input
              id="emi-down"
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPercent}
              onChange={(e) => setDownPercent(Number(e.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="emi-rate" className="font-medium text-foreground">
                {copy.interestRateLabel}
              </label>
              <span className="font-semibold text-foreground">{rate.toFixed(2)}%</span>
            </div>
            <input
              id="emi-rate"
              type="range"
              min={6.5}
              max={13}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="emi-years" className="font-medium text-foreground">
                {copy.tenureLabel}
              </label>
              <span className="font-semibold text-foreground">{years} yrs</span>
            </div>
            <input
              id="emi-years"
              type="range"
              min={3}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-surface p-4 sm:p-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {copy.monthlyEmiLabel}
            </p>
            <p className="mt-1 font-heading text-3xl font-bold text-primary">
              {formatInr(calc.emi)}
            </p>
          </div>

          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">{copy.loanAmountLabel}</dt>
              <dd className="font-semibold text-foreground">{formatInr(calc.principal)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">{copy.totalInterestLabel}</dt>
              <dd className="font-semibold text-foreground">{formatInr(calc.totalInterest)}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-border pt-2">
              <dt className="font-medium text-foreground">{copy.totalPayableLabel}</dt>
              <dd className="font-bold text-foreground">{formatInr(calc.totalPayable)}</dd>
            </div>
          </dl>

          <p className="mt-4 text-xs text-muted-foreground">{copy.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
