"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "../../components/BrandLogo";
import styles from "./calculator.module.css";

type FieldKey = "leadCost" | "monthlyLeads" | "conversionRate" | "installationRevenue" | "grossMargin" | "additionalExpenses";
type Values = Record<FieldKey, string>;

const DEFAULTS: Values = {
  leadCost: "65",
  monthlyLeads: "50",
  conversionRate: "20",
  installationRevenue: "8000",
  grossMargin: "35",
  additionalExpenses: "0",
};

const FIELDS: Array<{ key: FieldKey; label: string; prefix?: string; suffix?: string; help: string; min: number; max?: number; step: string }> = [
  { key: "leadCost", label: "Average cost per lead", prefix: "$", help: "What you pay, on average, for one purchased lead.", min: 0, step: "1" },
  { key: "monthlyLeads", label: "Monthly leads purchased", help: "The number of purchased leads your team receives in a typical month.", min: 0, step: "1" },
  { key: "conversionRate", label: "Lead-to-customer conversion rate", suffix: "%", help: "The share of leads that become paying installation customers. This is an assumption you can replace with your own measured rate.", min: 0, max: 100, step: "0.1" },
  { key: "installationRevenue", label: "Average installation revenue", prefix: "$", help: "Average revenue from one installation, before gross margin and other expenses.", min: 0, step: "1" },
  { key: "grossMargin", label: "Gross profit margin per installation", suffix: "%", help: "The portion of installation revenue remaining after direct installation costs, before marketing and overhead.", min: 0, max: 100, step: "0.1" },
  { key: "additionalExpenses", label: "Additional monthly marketing expenses", prefix: "$", help: "Other recurring marketing costs you want to include in the model.", min: 0, step: "1" },
];

function numberValue(value: string, max?: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return max === undefined ? parsed : Math.min(parsed, max);
}

function money(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "Not available";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function number(value: number | null, digits = 1) {
  if (value === null || !Number.isFinite(value)) return "Not available";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
}

function percentage(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "Not available";
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value)}%`;
}

export function Calculator() {
  const [values, setValues] = useState<Values>(DEFAULTS);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => {
    const leadCost = numberValue(values.leadCost);
    const monthlyLeads = numberValue(values.monthlyLeads);
    const conversionRate = numberValue(values.conversionRate, 100) / 100;
    const installationRevenue = numberValue(values.installationRevenue);
    const grossMargin = numberValue(values.grossMargin, 100) / 100;
    const additionalExpenses = numberValue(values.additionalExpenses);
    const monthlyLeadSpend = monthlyLeads * leadCost;
    const totalMarketing = monthlyLeadSpend + additionalExpenses;
    const customers = monthlyLeads * conversionRate;
    const cac = customers > 0 ? totalMarketing / customers : null;
    const revenue = customers * installationRevenue;
    const grossProfit = revenue * grossMargin;
    const contribution = grossProfit - totalMarketing;
    const roi = totalMarketing > 0 ? (contribution / totalMarketing) * 100 : null;
    const roas = monthlyLeadSpend > 0 ? revenue / monthlyLeadSpend : null;
    const breakEvenConversion = monthlyLeads * installationRevenue * grossMargin > 0 ? (totalMarketing / (monthlyLeads * installationRevenue * grossMargin)) * 100 : null;
    const breakEvenLeadCost = monthlyLeads > 0 ? installationRevenue * grossMargin * conversionRate - additionalExpenses / monthlyLeads : null;
    const subscriptionCost = 99;
    const monthlyDifference = monthlyLeadSpend - subscriptionCost;
    const annualDifference = monthlyDifference * 12;
    const percentageDifference = monthlyLeadSpend > 0 ? (monthlyDifference / monthlyLeadSpend) * 100 : null;
    return { monthlyLeadSpend, totalMarketing, customers, cac, revenue, grossProfit, contribution, roi, roas, breakEvenConversion, breakEvenLeadCost, subscriptionCost, monthlyDifference, annualDifference, percentageDifference };
  }, [values]);

  function update(key: FieldKey, next: string) {
    setValues((current) => ({ ...current, [key]: next.replace(/[^0-9.]/g, "") }));
    setCopied(false);
  }

  function reset() {
    setValues(DEFAULTS);
    setCopied(false);
  }

  async function copyResults() {
    const text = [
      "ResponseHVAC HVAC Lead Cost & ROI Calculator",
      `Monthly lead expenditure: ${money(result.monthlyLeadSpend)}`,
      `Total monthly marketing expenditure: ${money(result.totalMarketing)}`,
      `Expected customers acquired: ${number(result.customers)}`,
      `Customer acquisition cost: ${money(result.cac)}`,
      `Expected monthly revenue: ${money(result.revenue)}`,
      `Estimated gross profit: ${money(result.grossProfit)}`,
      `Estimated contribution after marketing: ${money(result.contribution)}`,
      `Marketing ROI: ${percentage(result.roi)}`,
      `ROAS: ${result.roas === null ? "Not available" : `${number(result.roas, 2)}x`}`,
      `Break-even conversion rate: ${percentage(result.breakEvenConversion)}`,
      `Break-even cost per lead: ${money(result.breakEvenLeadCost)}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const chartMax = Math.max(result.totalMarketing, result.revenue, result.grossProfit, Math.max(result.contribution, 0), 1);
  const bars = [
    ["Marketing spend", result.totalMarketing, "teal"],
    ["Expected revenue", result.revenue, "green"],
    ["Estimated gross profit", result.grossProfit, "orange"],
    ["Contribution after marketing", result.contribution, result.contribution >= 0 ? "ink" : "negative"],
  ] as const;

  return (
    <div className={styles.calculatorStack}>
      <div className={styles.workspace}>
        <form className={styles.inputPanel} aria-label="HVAC lead cost calculator inputs">
        <div className={styles.panelHeader}><div><p className={styles.panelKicker}>INPUTS</p><h3>Your acquisition assumptions</h3></div><button type="button" className={styles.resetButton} onClick={reset}>Reset</button></div>
        <p className={styles.panelNote}>Use your actual channel and installation numbers when you have them. Empty or invalid values are treated as zero.</p>
        <div className={styles.fields}>
          {FIELDS.map((field) => (
            <label className={styles.field} key={field.key} htmlFor={`calculator-${field.key}`}>
              <span className={styles.fieldLabel}>{field.label}</span>
              <span className={styles.inputWrap}>{field.prefix && <span aria-hidden="true">{field.prefix}</span>}<input id={`calculator-${field.key}`} type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={values[field.key]} onChange={(event) => update(field.key, event.target.value)} aria-describedby={`calculator-${field.key}-help`} />{field.suffix && <span aria-hidden="true">{field.suffix}</span>}</span>
              <span className={styles.help} id={`calculator-${field.key}-help`}>{field.help}</span>
            </label>
          ))}
        </div>
        </form>

        <section className={styles.resultsPanel} aria-labelledby="calculator-results-title" aria-live="polite">
        <div className={styles.panelHeader}><div><p className={styles.panelKicker}>LIVE ESTIMATE</p><h3 id="calculator-results-title">Your marketing picture</h3></div><button type="button" className={styles.copyButton} onClick={copyResults}>{copied ? "Copied" : "Copy results"}</button></div>
        <div className={styles.metricGrid}>
          <div className={styles.metric}><span>Monthly marketing expenditure</span><strong>{money(result.totalMarketing)}</strong><small>Purchased leads plus additional expenses</small></div>
          <div className={styles.metric}><span>Customer acquisition cost</span><strong>{money(result.cac)}</strong><small>Total marketing spend per expected customer</small></div>
          <div className={styles.metric}><span>Expected customers acquired</span><strong>{number(result.customers)}</strong><small>Expected, not guaranteed</small></div>
          <div className={`${styles.metric} ${result.contribution < 0 ? styles.metricNegative : styles.metricPositive}`}><span>Contribution after marketing</span><strong>{money(result.contribution)}</strong><small>Estimated gross profit minus marketing spend</small></div>
          <div className={styles.metric}><span>Marketing ROI</span><strong>{percentage(result.roi)}</strong><small>Gross-profit return on marketing spend</small></div>
          <div className={styles.metric}><span>Break-even conversion rate</span><strong>{percentage(result.breakEvenConversion)}</strong><small>Rate where gross profit covers marketing spend</small></div>
        </div>
        <div className={styles.chart} aria-label="Comparison of marketing expenditure, expected revenue, gross profit and contribution after marketing">
          <div className={styles.chartHeader}><h4>Revenue and profit comparison</h4><span>Estimates from your inputs</span></div>
          {bars.map(([label, value, tone]) => <div className={styles.barRow} key={label}><span>{label}</span><div className={styles.barTrack}><div className={`${styles.bar} ${styles[`bar${tone[0].toUpperCase()}${tone.slice(1)}`]}`} style={{ width: `${Math.min(Math.abs(value) / chartMax * 100, 100)}%` }} /></div><strong>{money(value)}</strong></div>)}
        </div>
        <div className={styles.secondaryResults}>
          <div><span>Expected monthly revenue</span><strong>{money(result.revenue)}</strong></div>
          <div><span>Estimated gross profit</span><strong>{money(result.grossProfit)}</strong></div>
          <div><span>ROAS</span><strong>{result.roas === null ? "Not available" : `${number(result.roas, 2)}x`}</strong><small>Revenue ÷ purchased-lead spend</small></div>
          <div><span>Break-even cost per lead</span><strong>{money(result.breakEvenLeadCost)}</strong><small>{result.breakEvenLeadCost !== null && result.breakEvenLeadCost < 0 ? "Additional expenses exceed expected gross profit." : "Maximum modeled lead cost at this conversion rate."}</small></div>
        </div>
        <p className={styles.disclaimer}>These are directional estimates based on the assumptions entered. Contribution after marketing is not net profit because it excludes overhead, labor, financing, taxes, and other operating expenses.</p>
        </section>
      </div>

      <section className={styles.comparison} aria-labelledby="comparison-title">
        <div className={styles.comparisonHeader}>
          <div>
            <p className={styles.panelKicker}>A DIFFERENT ACQUISITION MODEL</p>
            <h3 id="comparison-title">Stop paying for every lead.</h3>
          </div>
          <p>Compare your current purchased-lead expenditure with ResponseHVAC&apos;s flat $99 monthly subscription.</p>
        </div>
        <div className={styles.comparisonCards}>
          <article className={styles.comparisonCard}>
            <div className={styles.comparisonCardTop}><span>Traditional purchased leads</span><span className={styles.comparisonTag}>Your inputs</span></div>
            <strong className={styles.comparisonSpend}>{money(result.monthlyLeadSpend)}<small>/month</small></strong>
            <p className={styles.comparisonAnnual}>{money(result.monthlyLeadSpend * 12)} annual expenditure</p>
            <ul><li>Pay for individual leads.</li><li>Variable monthly expenditure.</li><li>Costs increase with purchased-lead volume.</li></ul>
          </article>
          <article className={`${styles.comparisonCard} ${styles.comparisonCardFeatured}`}>
            <div className={styles.comparisonCardTop}><span><BrandLogo className={styles.comparisonLogo} alt="ResponseHVAC" />ResponseHVAC</span><span className={styles.comparisonTag}>Flat subscription</span></div>
            <strong className={styles.comparisonSpend}>$99<small>/month</small></strong>
            <p className={styles.comparisonAnnual}>$1,188 annualized subscription cost</p>
            <ul><li>Flat monthly subscription.</li><li>Property-based prospecting.</li><li>No per-lead purchase fees.</li><li>Five-day free trial.</li></ul>
          </article>
        </div>
        <div className={styles.comparisonStats}>
          <div><span>Monthly expenditure difference</span><strong>{money(result.monthlyDifference)}</strong><small>{result.monthlyDifference >= 0 ? "Purchased leads above subscription" : "Purchased leads below subscription"}</small></div>
          <div><span>Annual expenditure difference</span><strong>{money(result.annualDifference)}</strong><small>{result.annualDifference >= 0 ? "At the entered monthly volume" : "At the entered monthly volume"}</small></div>
          <div><span>Percentage expenditure difference</span><strong>{percentage(result.percentageDifference)}</strong><small>{result.monthlyLeadSpend > 0 ? "Compared with purchased-lead spend" : "Enter purchased-lead spend to compare"}</small></div>
        </div>
        <div className={styles.comparisonBars} aria-label="Monthly expenditure comparison">
          <div className={styles.comparisonBarRow}><span>Purchased leads</span><div className={styles.comparisonBarTrack}><div className={`${styles.comparisonBar} ${styles.comparisonBarTraditional}`} style={{ width: `${Math.min((result.monthlyLeadSpend / Math.max(result.monthlyLeadSpend, result.subscriptionCost, 1)) * 100, 100)}%` }} /></div><strong>{money(result.monthlyLeadSpend)}</strong></div>
          <div className={styles.comparisonBarRow}><span>ResponseHVAC</span><div className={styles.comparisonBarTrack}><div className={`${styles.comparisonBar} ${styles.comparisonBarResponse}`} style={{ width: `${Math.min((result.subscriptionCost / Math.max(result.monthlyLeadSpend, result.subscriptionCost, 1)) * 100, 100)}%` }} /></div><strong>$99</strong></div>
        </div>
        <div className={styles.comparisonFooter}><p>Compares purchased-lead expenditure with subscription fees. Prospecting costs and customer acquisition outcomes may differ.</p><Link href="/territory" className={styles.comparisonCta}>Start your 5-day free trial <span aria-hidden="true">→</span></Link></div>
      </section>
    </div>
  );
}
