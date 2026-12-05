import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { SiteFooter } from "../_landing/footer/SiteFooter";
import { comparisons, guides } from "../content/resources";
import { ResourceCard } from "./ResourceCard";
import styles from "./resources.module.css";

export const metadata: Metadata = {
  title: "HVAC Resources, Guides and Tools | ResponseHVAC",
  description: "Practical HVAC prospecting guides, comparisons and free tools for contractors deciding which homes to work first.",
  alternates: { canonical: "/resources" },
  openGraph: { title: "HVAC Resources, Guides and Tools | ResponseHVAC", description: "Practical HVAC prospecting guides, comparisons and free tools for contractors.", url: "https://responsehvac.com/resources", siteName: "ResponseHVAC", type: "website", images: [{ url: "https://responsehvac.com/resources/og-responsehvac-reach-customers-v1.png", width: 1200, height: 630, alt: "ResponseHVAC resources" }] },
  twitter: { card: "summary_large_image", images: ["https://responsehvac.com/resources/og-responsehvac-reach-customers-v1.png"] },
};

export default function ResourcesPage() {
  return <div className={styles.page}><SpotlightHeader quiet /><main>
    <section className={styles.hero} aria-labelledby="resources-title"><div className={styles.heroInner}><p className={styles.eyebrow}>RESPONSEHVAC RESOURCES</p><h1 id="resources-title">Useful ways to find the homes worth working first.</h1><p>Practical guides, honest comparisons and free tools for HVAC contractors building a more focused prospecting process.</p></div></section>
    <div className={styles.resourceMain}>
      <section aria-labelledby="featured-title"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>START HERE</p><h2 id="featured-title">Featured resources</h2></div><p>Learn how property signals, permit history and customer acquisition economics fit into an HVAC sales process.</p></div><div className={styles.featuredGrid}><ResourceCard resource={guides[0]} featured /><ResourceCard resource={guides[2]} /></div></section>
      <section className={styles.resourceSection} aria-labelledby="guides-title"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>EDUCATIONAL GUIDES</p><h2 id="guides-title">Build the context behind the list.</h2></div><Link className={styles.cardLink} href="/guides">View all guides <span aria-hidden="true">→</span></Link></div><div className={styles.cardGrid}>{guides.map((guide) => <ResourceCard key={guide.slug} resource={guide} />)}</div></section>
      <section className={styles.resourceSection} aria-labelledby="comparisons-title"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>COMPARISONS</p><h2 id="comparisons-title">Choose the right tool for the job.</h2></div><Link className={styles.cardLink} href="/compare">View comparisons <span aria-hidden="true">→</span></Link></div><div className={styles.cardGrid}>{comparisons.map((comparison) => <ResourceCard key={comparison.slug} resource={comparison} />)}</div></section>
      <section className={styles.resourceSection} aria-labelledby="tools-title"><div className={styles.sectionHeader}><div><p className={styles.eyebrow}>FREE TOOLS</p><h2 id="tools-title">Put your own numbers to work.</h2></div></div><div className={styles.toolGrid}><article className={styles.toolCard}><Image className={styles.toolImage} src="/resources/featured-tool-lead-cost-roi-calculator.png" alt="ResponseHVAC HVAC Lead Cost and ROI Calculator" width={1200} height={630} /><div><h3>Free HVAC Lead Cost &amp; ROI Calculator</h3><p>Model lead spend, customer acquisition cost, gross profit, contribution after marketing and break-even assumptions without registration.</p></div><Link href="/tools/hvac-lead-cost-calculator">Use the free calculator <span aria-hidden="true">→</span></Link></article></div></section>
    </div>
  </main><SiteFooter /></div>;
}
