import dynamic from "next/dynamic";
import { SpotlightHeader } from "./_landing/header/SpotlightHeader";
import { HeroFilm } from "./_landing/hero/HeroFilm";
import { LeadCostPromo } from "./_landing/lead-cost/LeadCostPromo";
import { VslSection } from "./_landing/vsl/VslSection";
import styles from "./_landing/landing.module.css";

const HowItWorks = dynamic(() => import("./_landing/how/HowItWorks").then((module) => module.HowItWorks));
const Pricing = dynamic(() => import("./_landing/pricing/Pricing").then((module) => module.Pricing));
const ProductProof = dynamic(() => import("./_landing/proof/ProductProof").then((module) => module.ProductProof));
const WorkTheList = dynamic(() => import("./_landing/work/WorkTheList").then((module) => module.WorkTheList));
const LandingFooter = dynamic(() => import("./_landing/pricing/Pricing").then((module) => module.LandingFooter));
const FinalCta = dynamic(() => import("./_landing/pricing/Pricing").then((module) => module.FinalCta));

export const metadata: Metadata = {
  title: "HVAC Prospecting Software | ResponseHVAC",
  description: "ResponseHVAC helps HVAC contractors prioritize residential properties worth contacting using available property and HVAC-related evidence.",
  alternates: { canonical: "/" },
  openGraph: { title: "HVAC Prospecting Software | ResponseHVAC", description: "Prioritize residential HVAC prospecting opportunities with available property and HVAC-related evidence.", url: "https://responsehvac.com", siteName: "ResponseHVAC", type: "website", images: [{ url: "https://responsehvac.com/resources/og-default-responsehvac.png?v=2", width: 1200, height: 630, alt: "ResponseHVAC — Reach customers first. Close more deals." }] },
  twitter: { card: "summary_large_image", images: ["https://responsehvac.com/resources/og-default-responsehvac.png?v=2"] },
};

export default function LandingPage() {
  const organizationSchema = { "@context": "https://schema.org", "@type": "Organization", name: "ResponseHVAC", legalName: "Rynith, Inc.", url: "https://responsehvac.com", logo: "https://responsehvac.com/resources/og-default-responsehvac.png", contactPoint: { "@type": "ContactPoint", email: "support@responsehvac.com", contactType: "customer support" } };
  const softwareSchema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "ResponseHVAC", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: "https://responsehvac.com", description: "Property-based HVAC prospecting software that helps contractors prioritize residential opportunities using available property and HVAC-related evidence.", offers: { "@type": "Offer", price: "99", priceCurrency: "USD", description: "Five-day free trial, then $99/month." } };
  return (
    <div className={styles.page}>
      <SpotlightHeader />
      <main>
        <HeroFilm />
        <HowItWorks />
        <LeadCostPromo />
        <VslSection />
        <Pricing />
        <ProductProof />
        <WorkTheList />
        <FinalCta />
      </main>
      <LandingFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
    </div>
  );
}
import type { Metadata } from "next";
