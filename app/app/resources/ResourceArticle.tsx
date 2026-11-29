import Link from "next/link";
import Image from "next/image";
import type { ResourceArticle as Article } from "../content/resources";
import styles from "./resources.module.css";

export function ResourceArticle({ resource }: { resource: Article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.description,
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    author: { "@type": "Organization", name: resource.attribution },
    publisher: { "@type": "Organization", name: "Rynith, Inc.", url: "https://responsehvac.com" },
    mainEntityOfPage: `https://responsehvac.com/${resource.kind === "compare" ? "compare" : "guides"}/${resource.slug}`,
    ...(resource.featuredImage ? { image: `https://responsehvac.com${resource.featuredImage}` } : {}),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: resource.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ResponseHVAC", item: "https://responsehvac.com/" },
      { "@type": "ListItem", position: 2, name: "Resources", item: "https://responsehvac.com/resources" },
      { "@type": "ListItem", position: 3, name: resource.title, item: `https://responsehvac.com/${resource.kind === "compare" ? "compare" : "guides"}/${resource.slug}` },
    ],
  };

  return (
    <>
      <article className={styles.article}>
        <div className={styles.articleKicker}><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span>{resource.kind === "compare" ? "Comparison" : "Guide"}</span></div>
        <h1>{resource.title}</h1>
        <p className={styles.articleDescription}>{resource.description}</p>
        <div className={styles.articleMeta}>Published {resource.publishedAt} · Updated {resource.updatedAt} · {resource.attribution}</div>
        {resource.featuredImage && <Image className={styles.articleImage} src={resource.featuredImage} alt={`${resource.title} featured illustration`} width={1200} height={630} priority />}
        <div className={styles.articleGrid}>
          <aside className={styles.articleAside}>
            <p className={styles.asideLabel}>On this page</p>
            <nav aria-label="Article sections"><ul>{resource.sections.map((section) => <li key={section.heading}><a href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{section.heading}</a></li>)}</ul></nav>
          </aside>
          <div className={styles.articleBody}>
            {resource.sections.map((section) => {
              const id = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              return <section key={section.heading} id={id}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{section.table && <div className={styles.tableWrap}><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>;
            })}
            {resource.sources && <section className={styles.sources} aria-labelledby="sources-title"><h2 id="sources-title">Sources</h2><ul>{resource.sources.map((source) => <li key={source.href}><a href={source.href} rel="noreferrer">{source.label}</a></li>)}</ul></section>}
            <section className={styles.faqBlock} aria-labelledby="article-faq-title"><h2 id="article-faq-title">Frequently asked questions</h2>{resource.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
            <section className={styles.articleCta} aria-labelledby="article-cta-title"><h2 id="article-cta-title">{resource.cta}</h2><p>ResponseHVAC helps HVAC contractors identify and prioritize potential residential replacement opportunities using available property and HVAC-related evidence.</p><Link href={resource.ctaHref}>Explore ResponseHVAC <span aria-hidden="true">→</span></Link></section>
          </div>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
