import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { FinalCta, LandingFooter, Pricing } from "../_landing/pricing/Pricing";
import styles from "../_landing/landing.module.css";

export const metadata: Metadata = {
  title: "ResponseHVAC Pricing: $99/Month",
  description: "One ResponseHVAC plan for HVAC contractors: $99/month after a five-day free trial. See what is included.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "ResponseHVAC Pricing: $99/Month", description: "One ResponseHVAC plan for HVAC contractors: $99/month after a five-day free trial.", url: "https://responsehvac.com/pricing", siteName: "ResponseHVAC", type: "website" },
};

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <SpotlightHeader quiet />
      <main>
        <Pricing howHref="/#how-it-works" level="h1" />
        <FinalCta
          compact
          title={
            <>
              Start next week
              <br />
              with the right homes.
            </>
          }
        />
      </main>
      <LandingFooter />
    </div>
  );
}
import type { Metadata } from "next";
