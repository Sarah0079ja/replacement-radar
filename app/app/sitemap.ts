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
  "/guides/hvac-customer-acquisition-cost",
  "/guides/find-hvac-replacement-opportunities",
  "/compare/hvac-lead-generation-alternatives",
  "/compare/servicetitan-vs-housecall-pro-vs-jobber-for-small-hvac-shops",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((path) => ({
    url: `https://responsehvac.com${path}`,
  }));
}
