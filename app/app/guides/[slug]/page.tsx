import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpotlightHeader } from "../../_landing/header/SpotlightHeader";
import { SiteFooter } from "../../_landing/footer/SiteFooter";
import { guides, getResource } from "../../content/resources";
import { ResourceArticle } from "../../resources/ResourceArticle";
import styles from "../../resources/resources.module.css";

export function generateStaticParams() { return guides.map((guide) => ({ slug: guide.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const resource = getResource((await params).slug); return resource ? { title: resource.seoTitle, description: resource.metaDescription, alternates: { canonical: `/guides/${resource.slug}` }, openGraph: { title: resource.seoTitle, description: resource.metaDescription, url: `https://responsehvac.com/guides/${resource.slug}`, siteName: "ResponseHVAC", type: "article", images: resource.featuredImage ? [{ url: `https://responsehvac.com${resource.featuredImage}`, width: 1200, height: 630, alt: `${resource.title} featured illustration` }] : undefined }, twitter: { card: "summary_large_image", images: resource.featuredImage ? [`https://responsehvac.com${resource.featuredImage}`] : undefined } } : {}; }
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) { const resource = getResource((await params).slug); if (!resource || resource.kind !== "guide") notFound(); return <div className={styles.articlePage}><SpotlightHeader quiet /><main><ResourceArticle resource={resource} /></main><SiteFooter /></div>; }
