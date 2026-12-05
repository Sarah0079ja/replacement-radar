import type { Metadata } from "next";
import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { SiteFooter } from "../_landing/footer/SiteFooter";
import { guides } from "../content/resources";
import { ResourceCard } from "../resources/ResourceCard";
import styles from "../resources/resources.module.css";

export const metadata: Metadata = { title: "HVAC Guides for Contractors | ResponseHVAC", description: "Educational HVAC prospecting guides covering permit data, replacement opportunities and HVAC prospecting software.", alternates: { canonical: "/guides" }, openGraph: { title: "HVAC Guides for Contractors | ResponseHVAC", description: "Educational HVAC prospecting guides for contractors.", url: "https://responsehvac.com/guides", siteName: "ResponseHVAC", type: "website", images: [{ url: "https://responsehvac.com/resources/og-responsehvac-reach-customers-v1.png", width: 1200, height: 630, alt: "ResponseHVAC HVAC guides" }] }, twitter: { card: "summary_large_image", images: ["https://responsehvac.com/resources/og-responsehvac-reach-customers-v1.png"] } };

export default function GuidesPage() { return <div className={styles.page}><SpotlightHeader quiet /><main><section className={styles.hero}><div className={styles.heroInner}><p className={styles.eyebrow}>EDUCATIONAL GUIDES</p><h1>Practical HVAC prospecting knowledge.</h1><p>Plain-language guides for contractors deciding how to find, qualify and prioritize potential replacement opportunities.</p></div></section><div className={styles.resourceMain}><div className={styles.cardGrid}>{guides.map((guide) => <ResourceCard key={guide.slug} resource={guide} />)}</div></div></main><SiteFooter /></div>; }
