import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { HowWeKnow } from "../_landing/evidence/HowWeKnow";
import { LandingFooter } from "../_landing/pricing/Pricing";
import styles from "../_landing/landing.module.css";

export const metadata: Metadata = {
  title: "How ResponseHVAC Identifies HVAC Opportunities",
  description:
    "See how ResponseHVAC finds homes worth working, backed by recorded property and HVAC history.",
  alternates: { canonical: "/how-we-know" },
  openGraph: { title: "How ResponseHVAC Identifies HVAC Opportunities", description: "See how ResponseHVAC finds homes worth working, backed by recorded property and HVAC history.", url: "https://responsehvac.com/how-we-know", siteName: "ResponseHVAC", type: "website" },
};

export default function HowWeKnowPage() {
  return (
    <div className={styles.page}>
      <SpotlightHeader quiet />
      <main>
        <HowWeKnow />
      </main>
      <LandingFooter />
    </div>
  );
}
import type { Metadata } from "next";
