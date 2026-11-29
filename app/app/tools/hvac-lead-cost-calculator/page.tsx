import type { Metadata } from "next";
import Link from "next/link";
import { SpotlightHeader } from "../../_landing/header/SpotlightHeader";
import { SiteFooter } from "../../_landing/footer/SiteFooter";
import { Calculator } from "./Calculator";
import styles from "./calculator.module.css";

export const metadata: Metadata = {
  title: "Free HVAC Lead Cost & ROI Calculator | ResponseHVAC",
  description:
    "Calculate HVAC lead costs, customer acquisition costs, marketing ROI and break-even conversion rates with our free HVAC lead generation calculator.",
  alternates: { canonical: "/tools/hvac-lead-cost-calculator" },
  openGraph: {
    title: "Free HVAC Lead Cost & ROI Calculator | ResponseHVAC",
    description:
      "Calculate HVAC lead costs, customer acquisition costs, marketing ROI and break-even conversion rates.",
    url: "https://responsehvac.com/tools/hvac-lead-cost-calculator",
    siteName: "ResponseHVAC",
    type: "website",
    images: [{ url: "https://responsehvac.com/resources/featured-tool-lead-cost-roi-calculator.png", width: 1200, height: 630, alt: "ResponseHVAC tool: HVAC Lead Cost and ROI Calculator" }],
  },
  twitter: { card: "summary_large_image", images: ["https://responsehvac.com/resources/featured-tool-lead-cost-roi-calculator.png"] },
};

const faqs = [
  ["How much does it cost to acquire an HVAC customer?", "It depends on your lead cost, monthly marketing expenses, and conversion rate. Enter those assumptions above to estimate your customer acquisition cost. The result is an estimate, not an industry benchmark."],
  ["How do you calculate HVAC lead generation ROI?", "Subtract total marketing expenditure from estimated gross profit, then divide by total marketing expenditure and multiply by 100. This calculator uses gross profit rather than revenue so the result reflects installation margin."],
  ["What is the difference between cost per lead and customer acquisition cost?", "Cost per lead is what you pay for an individual lead. Customer acquisition cost includes your total marketing expenditure divided by the customers those efforts are expected to produce."],
  ["What is a profitable HVAC lead cost?", "There is no universal profitable lead cost. It depends on installation revenue, gross margin, conversion rate, and other marketing expenses. A lead is economically workable when its expected gross profit contribution exceeds the cost to acquire it."],
  ["How many HVAC leads do I need to generate a sale?", "The answer depends on your conversion rate. For example, a 20% conversion assumption means five leads per expected customer. Actual results vary by market, offer, qualification, and sales process."],
  ["How can HVAC contractors reduce customer acquisition costs?", "Improve qualification, measure each channel separately, follow up consistently, and compare purchased leads with proactive prospecting. Better prioritization can also help teams spend time where the available evidence is strongest."],
  ["Are purchased leads the only way to find HVAC customers?", "No. Contractors can also identify potential replacement opportunities from property-related information, public records, permits, service-area research, referrals, repeat customers, and other lawful sources."],
  ["Is this HVAC calculator free?", "Yes. The calculator is free to use and does not require registration or an email address. Its outputs are estimates based on the assumptions you enter."],
] as const;

export default function HvacLeadCostCalculatorPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ResponseHVAC", item: "https://responsehvac.com/" },
      { "@type": "ListItem", position: 2, name: "Free HVAC Lead Cost & ROI Calculator", item: "https://responsehvac.com/tools/hvac-lead-cost-calculator" },
    ],
  };

  return (
    <div className={styles.page}>
      <SpotlightHeader quiet />
      <main>
        <section className={styles.hero} aria-labelledby="calculator-title">
          <div className={styles.heroInner}>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <Link href="/">ResponseHVAC</Link><span aria-hidden="true">/</span><span>Free tools</span>
            </nav>
            <p className={styles.eyebrow}>FREE HVAC MARKETING TOOL</p>
            <h1 id="calculator-title">Free HVAC Lead Cost &amp; ROI Calculator</h1>
            <p className={styles.heroCopy}>Calculate what you are spending to acquire HVAC customers, understand your marketing profitability, and see whether your lead generation strategy is producing a positive return.</p>
          </div>
        </section>

        <section className={styles.calculatorSection} aria-labelledby="calculator-workspace-title">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>YOUR NUMBERS</p>
            <h2 id="calculator-workspace-title">Model your current lead strategy.</h2>
            <p>Change any input to see the estimate update instantly. Use whole dollars or decimals where they better reflect your actual numbers.</p>
          </div>
          <Calculator />
        </section>

        <section className={styles.education} aria-labelledby="how-to-title">
          <div className={styles.educationIntro}>
            <p className={styles.eyebrow}>THE FORMULAS</p>
            <h2 id="how-to-title">How to measure HVAC marketing profitability.</h2>
            <p>These calculations help you compare acquisition costs with the gross profit your installations may produce. They do not replace your books, channel reporting, or judgment about a specific opportunity.</p>
          </div>
          <div className={styles.articleGrid}>
            <article><h3>Customer acquisition cost</h3><p>Customer acquisition cost is total monthly marketing expenditure divided by expected customers acquired. It is broader than cost per lead because it includes additional marketing expenses and the conversion rate that turns leads into customers.</p></article>
            <article><h3>Marketing ROI and ROAS</h3><p>ROI compares estimated gross profit with total marketing expenditure. ROAS compares expected revenue with purchased-lead expenditure. ROAS can look strong while profit remains lower once installation costs and other marketing expenses are considered.</p></article>
            <article><h3>Conversion rate changes everything</h3><p>At the same lead price, a higher conversion rate spreads acquisition cost across more customers. A lower conversion rate does the opposite. Track the rate you actually observe and update the model as your sales process changes.</p></article>
            <article><h3>Break-even conversion rate</h3><p>The break-even conversion rate is the rate at which estimated gross profit equals total marketing expenditure. It is a useful threshold, not a promise that a campaign will reach it.</p></article>
          </div>
        </section>

        <section className={styles.productSection} aria-labelledby="alternative-title">
          <div>
            <p className={styles.eyebrow}>ANOTHER WAY TO BUILD A PIPELINE</p>
            <h2 id="alternative-title">What if buying leads wasn&apos;t your only option?</h2>
            <p>Purchased inbound leads are one way to find work. ResponseHVAC helps HVAC contractors proactively identify residential properties that may be worth contacting for replacement opportunities, using available property and HVAC-related evidence to help decide what to work first.</p>
            <p>Build your own pipeline with property-based prospecting. Identify potential HVAC replacement opportunities, prioritize your outreach and take control of your customer acquisition strategy.</p>
          </div>
          <div className={styles.productActions}>
            <Link href="/" className={styles.primaryCta}>Explore ResponseHVAC <span aria-hidden="true">→</span></Link>
            <Link href="/how-we-know" className={styles.secondaryCta}>See how it works</Link>
            <Link href="/territory" className={styles.secondaryCta}>Start your five-day free trial</Link>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.sectionIntro}><p className={styles.eyebrow}>FAQ</p><h2 id="faq-title">HVAC lead cost questions.</h2></div>
          <div className={styles.faqList}>
            {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
