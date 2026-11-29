import type { Metadata } from "next";
import { SpotlightHeader } from "../_landing/header/SpotlightHeader";
import { SiteFooter } from "../_landing/footer/SiteFooter";
import { comparisons } from "../content/resources";
import { ResourceCard } from "../resources/ResourceCard";
import styles from "../resources/resources.module.css";

export const metadata: Metadata = { title: "HVAC Software Comparisons | ResponseHVAC", description: "Honest comparisons for HVAC contractors evaluating lead generation, field-service and prospecting tools.", alternates: { canonical: "/compare" } };

export default function ComparePage() { return <div className={styles.page}><SpotlightHeader quiet /><main><section className={styles.hero}><div className={styles.heroInner}><p className={styles.eyebrow}>COMPARISONS</p><h1>Choose software with the whole workflow in view.</h1><p>Independent, practical comparisons for HVAC contractors evaluating where tools fit in the sales and service process.</p></div></section><div className={styles.resourceMain}><div className={styles.cardGrid}>{comparisons.map((comparison) => <ResourceCard key={comparison.slug} resource={comparison} />)}</div></div></main><SiteFooter /></div>; }
