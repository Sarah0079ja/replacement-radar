import type { Metadata } from "next";
import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { SiteFooter } from "../_landing/footer/SiteFooter";
import { guides } from "../content/resources";
import { ResourceCard } from "../resources/ResourceCard";
import styles from "../resources/resources.module.css";

export const metadata: Metadata = { title: "HVAC Guides for Contractors | ResponseHVAC", description: "Educational HVAC prospecting guides covering permit data, replacement opportunities and customer acquisition cost.", alternates: { canonical: "/guides" } };

export default function GuidesPage() { return <div className={styles.page}><SpotlightHeader quiet /><main><section className={styles.hero}><div className={styles.heroInner}><p className={styles.eyebrow}>EDUCATIONAL GUIDES</p><h1>Practical HVAC prospecting knowledge.</h1><p>Plain-language guides for contractors deciding how to find, qualify and prioritize potential replacement opportunities.</p></div></section><div className={styles.resourceMain}><div className={styles.cardGrid}>{guides.map((guide) => <ResourceCard key={guide.slug} resource={guide} />)}</div></div></main><SiteFooter /></div>; }
