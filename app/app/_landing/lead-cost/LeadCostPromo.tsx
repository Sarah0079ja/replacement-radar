import Link from "next/link";
import styles from "./leadCostPromo.module.css";

export function LeadCostPromo() {
  return (
    <section className={styles.section} aria-labelledby="lead-cost-promo-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>FREE HVAC LEAD COST CALCULATOR</p>
          <h2 id="lead-cost-promo-title">How much are you really spending on HVAC leads?</h2>
          <p>Stop letting per-lead fees dictate your marketing budget. Compare your current lead expenditure with ResponseHVAC&apos;s flat $99 monthly subscription.</p>
          <Link href="/tools/hvac-lead-cost-calculator" className={styles.cta}>Calculate your lead costs <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.comparison} aria-label="Example monthly lead expenditure comparison">
          <article className={styles.item}><span>Traditional purchased leads</span><strong>$3,250<small>/month</small></strong><p>Example: 50 leads × $65</p><em>Illustrative example, not an industry average.</em></article>
          <div className={styles.divider} aria-hidden="true" />
          <article className={`${styles.item} ${styles.itemFeatured}`}><span>ResponseHVAC</span><strong>$99<small>/month</small></strong><p>Flat monthly subscription</p><em>Five-day free trial.</em></article>
        </div>
      </div>
    </section>
  );
}
