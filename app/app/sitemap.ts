import type { MetadataRoute } from "next";

const publicPages = [
  "/",
  "/pricing",
  "/how-we-know",
  "/territory",
  "/privacy",
  "/terms",
  "/resources",
  "/guides",
  "/compare",
  "/tools/hvac-lead-cost-calculator",
  "/guides/permit-data-for-hvac-sales",
  "/guides/find-hvac-replacement-opportunities",
  "/guides/generate-hvac-leads-without-buying-leads",
  "/guides/hvac-prospecting-software",
  "/compare/purchased-leads-vs-proactive-prospecting",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((path) => ({
    url: `https://responsehvac.com${path}`,
  }));
}
