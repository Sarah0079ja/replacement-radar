import Link from "next/link";
import Image from "next/image";
import type { ResourceArticle } from "../content/resources";
import styles from "./resources.module.css";

export function ResourceCard({ resource, featured = false }: { resource: ResourceArticle; featured?: boolean }) {
  return (
    <article className={`${styles.card} ${featured ? styles.cardFeatured : ""}`}>
      {resource.featuredImage && <Image className={styles.cardImage} src={resource.featuredImage} alt={`${resource.title} featured illustration`} width={1200} height={630} />}
      <div className={styles.cardMeta}><span>{resource.kind === "compare" ? "Comparison" : "Guide"}</span><span>{resource.updatedAt}</span></div>
      <h3><Link href={`/${resource.kind === "compare" ? "compare" : "guides"}/${resource.slug}`}>{resource.title}</Link></h3>
      <p>{resource.description}</p>
      <Link className={styles.cardLink} href={`/${resource.kind === "compare" ? "compare" : "guides"}/${resource.slug}`}>Read {resource.kind === "compare" ? "comparison" : "guide"} <span aria-hidden="true">→</span></Link>
    </article>
  );
}
