export type ResourceKind = "guide" | "compare";

export type ResourceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type ResourceArticle = {
  slug: string;
  kind: ResourceKind;
  title: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  attribution: string;
  featuredImage?: string;
  sections: ResourceSection[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
  cta: string;
  ctaHref: string;
  sources?: { label: string; href: string }[];
};

export const resources: ResourceArticle[] = [
  {
    slug: "find-hvac-replacement-opportunities",
    kind: "guide",
    title: "How to Find HVAC Replacement Opportunities Before Your Competitors",
    description: "Three real ways HVAC contractors identify replacement-ready homes — canvassing, referral mining, and property/permit evidence — with the actual effort each one requires.",
    seoTitle: "How to Find HVAC Replacement Opportunities Before Competitors Do",
    metaDescription: "Three real ways HVAC contractors identify replacement-ready homes: canvassing, referral mining, and property/permit evidence — with the actual effort each requires.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC team",
    featuredImage: "/resources/featured-guide-find-replacement-opportunities.png",
    sections: [
      { heading: "Three approaches contractors actually use today", paragraphs: ["There is no single source of HVAC replacement work. The useful question is where your team can focus its limited outreach time and what evidence it can verify before contacting a property."] },
      { heading: "1. Blind canvassing / door-knocking", paragraphs: ["Walk a neighborhood, knock on doors, ask if anyone needs HVAC service. Works, but effort is spread evenly across every home regardless of whether that home's system is old or new — most doors knocked won't be a fit."] },
      { heading: "2. Mining your own service history", paragraphs: ["Many contractors already have install dates for their own past customers and can proactively reach out as systems age. This is free and uses data you already have — but it only covers homes you've already serviced, not the broader market."] },
      { heading: "3. Property / permit-evidence targeting", paragraphs: ["Use public permit records and available property data to flag homes where the system is old enough to be a reasonable replacement candidate, before canvassing or calling. This narrows where you spend outbound effort — it doesn't replace the outbound step itself (you still call, mail, or knock)."] },
      { heading: "The real difference between these approaches isn't effort vs. no effort", paragraphs: ["Canvassing and permit-evidence targeting both require a human to make contact; the difference is whether that contact is random or informed by a signal."] },
      { heading: "A fair caveat on evidence-based targeting", paragraphs: ["Evidence can be incomplete or outdated, and having a documented permit history doesn't mean a homeowner is ready to buy right now. Treat it as a prioritization layer on top of a sales process, not a replacement for one."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC surfaces a weekly ranked list of specific homes in a contractor's configured service area, with the property/HVAC-related evidence behind each one shown directly (not just a name and address), so a contractor can decide how to prioritize their own outreach. $99/month, 5-day free trial, Dallas launch market (not a permanent geographic limit)."] },
    ],
    faqs: [
      { question: "Do I still have to call or visit the home myself?", answer: "Yes — ResponseHVAC surfaces the list and evidence; contacting the homeowner (call, mail, door-knock) is the contractor's own process, same as with any other lead source." },
      { question: "Is this only for residential HVAC?", answer: "Yes, the current product is scoped to residential HVAC replacement opportunities." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "Generate HVAC leads without buying them", href: "/guides/generate-hvac-leads-without-buying-leads" }, { label: "Purchased leads vs. proactive prospecting", href: "/compare/purchased-leads-vs-proactive-prospecting" }, { label: "How ResponseHVAC knows", href: "/how-we-know" }, { label: "Pricing", href: "/pricing" }],
    cta: "See this week's list for your area",
    ctaHref: "/territory",
  },
  {
    slug: "generate-hvac-leads-without-buying-leads",
    kind: "guide",
    title: "How to Generate HVAC Leads Without Buying Them",
    description: "Five free or low-cost ways HVAC contractors generate their own leads — Google Business Profile, referrals, reactivating past customers, fast response, and property-level targeting — with the real effort and limits of each.",
    seoTitle: "How to Generate HVAC Leads Without Buying Them",
    metaDescription: "Five ways HVAC contractors get leads without paying a marketplace per lead: Google Business Profile, referrals, past-customer reactivation, and more.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC team",
    featuredImage: "/resources/featured-guide-generate-leads-without-buying.png",
    sections: [
      { heading: "Why 'not buying leads' doesn't mean 'no leads'", paragraphs: ["Buying leads from a marketplace (Angi, HomeAdvisor) is one channel, not the only one. The channels below are the ones most consistently recommended across contractor-marketing resources, each with a real tradeoff — none of them is free in time, even where they're free in dollars."] },
      { heading: "1. Optimize your Google Business Profile", paragraphs: ["An accurate, actively-managed Google Business Profile (correct service area, hours, photos, and a steady flow of responded-to reviews) is the most consistently cited free channel for local HVAC search visibility. The tradeoff: it compounds slowly — a new or neglected profile won't suddenly outrank established competitors, and reviews take real completed jobs and real ask-for-a-review follow-through to accumulate."] },
      { heading: "2. Build a referral habit, not just a referral program", paragraphs: ["Referrals are frequently cited as the cheapest channel per acquired customer — one widely-circulated vendor estimate (Tofu) puts referral cost at roughly $25 versus about $51 for Google Local Services Ads, with an existing-customer list even lower at around $8 (these are that vendor's own estimates, not independently audited — treat as directional, not a benchmark to plan a budget against). The tradeoff: referral volume is capped by your current job volume and how consistently you actually ask."] },
      { heading: "3. Reactivate your own past-customer list", paragraphs: ["Contractors who already have service/install records on past customers can proactively reach out as those systems age, without any new acquisition spend. The tradeoff: this only covers homes you've already serviced — it doesn't grow your addressable market."] },
      { heading: "4. Respond to inbound faster than your competitors do", paragraphs: ["Speed-to-first-contact is repeatedly cited (across DEV Community's analysis and others) as a lever that changes booking rate on leads you already have, independent of where those leads came from. The tradeoff: this requires a process change (someone answering or calling back within minutes), not a one-time setup."] },
      { heading: "5. Target your outbound effort with available property evidence", paragraphs: ["Rather than canvassing or mailing an entire area blind, some contractors use public permit records and available property data to prioritize which homes are more likely to be near a replacement decision — see our companion guide, Permit Data for HVAC Sales, for how this works. The tradeoff: it's still outbound effort (you still call, mail, or knock) — it changes where the effort goes, not whether effort is required at all."] },
      { heading: "The honest summary", paragraphs: ["None of these five replace having an actual sales process. They're free or low-cost in dollars, but each costs real time, consistency, or existing customer volume — the 'free lunch' framing some marketing content uses for these channels oversells how passive they are."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["Channel #5 above is what ResponseHVAC's $99/month product supports directly — a weekly list of homes in a contractor's service area showing replacement-timing evidence, to make outbound effort (channels the contractor still runs themselves) better targeted. 5-day free trial, Dallas launch market."] },
    ],
    faqs: [
      { question: "Is Google Business Profile really free?", answer: "Yes, the listing itself is free — the cost is the ongoing time to keep it accurate and to request and respond to reviews." },
      { question: "Which of these five works fastest?", answer: "None of them are fast; referrals and reactivation are typically quicker to see results from than SEO or Google Business Profile compounding, since they draw on relationships and records you already have." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "Find HVAC replacement opportunities", href: "/guides/find-hvac-replacement-opportunities" }, { label: "Purchased leads vs. proactive prospecting", href: "/compare/purchased-leads-vs-proactive-prospecting" }, { label: "HVAC prospecting software", href: "/guides/hvac-prospecting-software" }, { label: "Pricing", href: "/pricing" }],
    cta: "Try the property-evidence channel for 5 days, free",
    ctaHref: "/territory",
    sources: [{ label: "Tofu: How to Get HVAC Leads", href: "https://tofu.com/blog/how-to-get-hvac-leads" }],
  },
  {
    slug: "purchased-leads-vs-proactive-prospecting",
    kind: "compare",
    title: "Purchased HVAC Leads vs. Proactive Prospecting: Which Is Right for Your Shop?",
    description: "A comparison of shared-lead marketplaces, exclusive-lead services, in-house marketing, and property/permit-based prospecting — with the real tradeoff of each, not a one-size-fits-all answer.",
    seoTitle: "Purchased HVAC Leads vs. Proactive Prospecting: A Real Comparison",
    metaDescription: "Buying HVAC leads isn't the only option. A comparison of lead-marketplace, outbound-targeting, and in-house approaches — with the real tradeoffs of each.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC team",
    featuredImage: "/resources/featured-compare-purchased-vs-proactive.png",
    sections: [
      { heading: "The core complaint about bought leads", paragraphs: ["The most consistently cited frustration in HVAC-contractor-facing research is that marketplace leads get resold to multiple contractors at once, so you're often racing two to four competitors to be first to call the same homeowner. Fixr markets itself specifically on selling exclusive (non-shared) leads as a response to this complaint."] },
      { heading: "Four approaches compared", table: { headers: ["Approach", "How it works", "Real tradeoff"], rows: [["Shared-lead marketplaces (Angi, HomeAdvisor)", "Pay per lead; the same homeowner inquiry is sold to multiple contractors", "Lowest upfront cost per lead, but speed-to-call becomes the deciding factor, and cost-per-booked-job rises as competition for the same lead increases"], ["Exclusive-lead services (e.g., Fixr)", "Pay more per lead for a single-contractor match", "Removes the race-to-call problem, but typically costs more per lead and you still have no visibility into why that homeowner is a good fit until they've already inquired"], ["In-house marketing (Google/Local Services Ads, referrals, Google Business Profile)", "Pay for ads or invest time in reviews/referrals", "Full control and no per-lead resale, but requires ongoing budget or time, and conversion still depends on reaching the right homes"], ["Property/permit-based prospecting (Convex, ResponseHVAC)", "Identify homes showing replacement-timing evidence, before any homeowner has inquired", "You're reaching out first instead of reacting to an inquiry — but it's outbound effort on your part (calls, mailers, door-knocking), not an inbound lead handed to you"]] } },
      { heading: "The honest tradeoff with proactive prospecting", paragraphs: ["It doesn't eliminate outbound work — a contractor still has to call, mail, or knock on the door. What it changes is which homes you spend that effort on. It's a targeting-quality improvement, not a replacement for having a sales process."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC is a $99/month tool in the proactive-prospecting category — it doesn't sell inbound leads, and the opportunities it surfaces are shared across contractors in the same service area (not exclusive), same as the underlying public property evidence would be available to any contractor looking at the same records. 5-day free trial, Dallas launch market."] },
    ],
    faqs: [
      { question: "Are property-data tools the same as buying leads?", answer: "No — there's no homeowner inquiry involved. The business decides who to contact based on property-level evidence, not an inbound request." },
      { question: "Is this guaranteed to be cheaper than buying leads?", answer: "Not stated or claimed — cost-effectiveness depends on a contractor's own close rate and outreach execution, which ResponseHVAC doesn't control or measure for the contractor." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "Generate HVAC leads without buying them", href: "/guides/generate-hvac-leads-without-buying-leads" }, { label: "HVAC prospecting software", href: "/guides/hvac-prospecting-software" }, { label: "Pricing", href: "/pricing" }, { label: "Start a trial", href: "/territory" }],
    cta: "Try a different kind of targeting for 5 days, free",
    ctaHref: "/territory",
    sources: [{ label: "ServiceTitan: HomeAdvisor vs Angi", href: "https://www.servicetitan.com/blog/homeadvisor-vs-angi" }, { label: "Housecall Pro: HomeAdvisor vs Angi", href: "https://www.housecallpro.com/resources/marketing/software-advice/homeadvisor-vs-angi-full-comparison-which-is-the-better-lead-generation-service" }],
  },
  {
    slug: "hvac-prospecting-software",
    kind: "guide",
    title: "What Is HVAC Prospecting Software? A Buyer's Guide",
    description: "What HVAC prospecting software actually is, how it differs from a CRM or field-service platform, what it can and can't promise, and what to check before choosing one.",
    seoTitle: "What Is HVAC Prospecting Software? A Buyer's Guide",
    metaDescription: "HVAC prospecting software explained: what it does, how it differs from a CRM or lead marketplace, and what questions to ask before you buy one.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC team",
    featuredImage: "/resources/featured-guide-hvac-prospecting-software.png",
    sections: [
      { heading: "What 'HVAC prospecting software' actually means", paragraphs: ["It's a category of tool that helps a contractor decide who to contact, before any sales process begins — distinct from a CRM or field-service platform (which manages jobs once you have a customer) and from a lead marketplace (which sells you an inbound inquiry). Most tools in this category work by combining some mix of public property/permit records, equipment-age signals, and service-area filtering, to rank or flag homes worth a contractor's outbound effort."] },
      { heading: "How it differs from the tools you already use", table: { headers: ["Tool type", "What it manages", "Example"], rows: [["Field-service / CRM", "Scheduling, dispatch, invoicing, customer history once you have a job", "ServiceTitan, Housecall Pro, Jobber"], ["Lead marketplace", "Selling you an inbound homeowner inquiry", "Angi, HomeAdvisor, Fixr"], ["Prospecting / sales-intelligence software", "Which homes to target before any inquiry exists", "Convex, ResponseHVAC"]] } },
      { heading: "What to actually check before choosing one", bullets: ["What's the underlying data, specifically? Public permit records, licensed property datasets, and self-reported equipment age are not the same thing — ask which one(s) a vendor uses and how current the data is.", "Does it show its evidence, or just a name and score? A ranked list with no visible reasoning is harder to trust or explain to a sales team than one that shows why a home was flagged.", "Is the opportunity exclusive or shared? Some prospecting tools position themselves as giving every contractor in an area the same evidence (since it's drawn from public records) — this is different from a marketplace's exclusivity claim.", "What does it cost, and does the price scale with company size or stay flat? Flat, predictable pricing (vs. per-lead or usage-based) changes how it fits a small shop's budget.", "Can you export the list, or are you locked into their own workflow? A CSV export means it fits into whatever outreach process (calls, mail, door-knocking) you already run."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC is prospecting software in the sense defined above: it surfaces a weekly ranked list of homes in a contractor's configured service area, shows the property/HVAC-related evidence behind each one, is shared across contractors in the same area (not sold exclusively), costs a flat $99/month, and exports filtered lists to CSV for the contractor's own outreach process. It is not a CRM or field-service platform and doesn't replace one."] },
    ],
    faqs: [
      { question: "Does prospecting software replace my CRM?", answer: "No — it's a separate, earlier step in the funnel (deciding who to contact), not a job-management or scheduling tool." },
      { question: "Is the data always accurate?", answer: "No tool in this category can guarantee that — permit and property records can be incomplete, outdated, or filed inconsistently. Treat any vendor's evidence as a prioritization signal, not a certainty." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "Find HVAC replacement opportunities", href: "/guides/find-hvac-replacement-opportunities" }, { label: "Purchased leads vs. proactive prospecting", href: "/compare/purchased-leads-vs-proactive-prospecting" }, { label: "Pricing", href: "/pricing" }, { label: "Start a trial", href: "/territory" }],
    cta: "See what this kind of evidence looks like for your area",
    ctaHref: "/territory",
  },
  {
    slug: "permit-data-for-hvac-sales",
    kind: "guide",
    title: "Permit Data for HVAC Sales: How to Use It to Find Replacement-Ready Homes",
    description: "A plain-language guide to using permit and property records to find HVAC replacement opportunities before your competitors do — what the data can and can't tell you.",
    seoTitle: "Permit Data for HVAC Sales: How to Use It to Find Replacement-Ready Homes",
    metaDescription: "A plain-language guide to using permit and property records to find HVAC replacement opportunities before your competitors do. What the data can and can't tell you.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC team",
    featuredImage: "/resources/featured-guide-permit-data-sales-signals.png",
    sections: [
      { heading: "What permit data actually is", paragraphs: ["Building permit records are public filings a homeowner or contractor submits to a city or county when HVAC equipment is installed, replaced, or substantially repaired. They typically include the property address, permit type, issue date, and sometimes the contractor or equipment type. Because they're filed at install time, they're one of the few public records that tell you roughly when a home's HVAC system went in — which is the single best predictor of when it's due for replacement again."] },
      { heading: "Why this matters for HVAC sales", paragraphs: ["Most HVAC marketing works backward from the lead — wait for a homeowner to call, or buy a shared lead from a marketplace like Angi where three to five contractors get the same name. Permit data lets you work forward from the property: identify homes whose systems are old enough to be replacement candidates, before the homeowner has started calling anyone. That's a targeting advantage, not a guarantee — permit data shows history, not intent."] },
      { heading: "What permit data can tell you", bullets: ["Approximate install/replacement date for a property's HVAC system (where a permit was filed and is publicly accessible)", "Whether a property has a documented history of HVAC work at all", "In some jurisdictions, the general type of work performed"] },
      { heading: "What it can't tell you", bullets: ["Whether the homeowner wants to replace their system right now", "The exact brand, model, or condition of the current equipment, beyond what the permit states", "Guaranteed accuracy — permits can be filed late, filed under a different address format, or not filed at all for unpermitted work"] },
      { heading: "How contractors are actually using this today", paragraphs: ["Convex, a sales-intelligence vendor, has published several guides on combining permit history with contact data and rooftop equipment views to shorten the sales cycle. The pattern they describe — permit age as a replacement-timing signal — is the same underlying mechanism several prospecting tools in this category use, ResponseHVAC included."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC surfaces a weekly list of specific homes in a contractor's service area that show evidence of being replacement-worthy, using available property and HVAC-related records, with the evidence shown for each one — not just a name and address. Opportunities are shared across contractors in the same area, not sold as an exclusive lead. The current launch market is Dallas, Texas."] },
    ],
    faqs: [
      { question: "Is permit data public?", answer: "Yes — building permits are public records in essentially every U.S. jurisdiction, though access methods (online portal vs. in-person request) vary by city or county." },
      { question: "Does permit data replace a referral or inbound lead?", answer: "No — it's a prospecting signal to prioritize outbound effort, not a replacement for a contractor's existing lead sources." },
      { question: "How current is permit data?", answer: "This depends on how quickly the issuing jurisdiction publishes records, which varies locally and isn't something any vendor controls." },
    ],
    related: [{ label: "Find HVAC replacement opportunities", href: "/guides/find-hvac-replacement-opportunities" }, { label: "HVAC prospecting software", href: "/guides/hvac-prospecting-software" }, { label: "Purchased leads vs. proactive prospecting", href: "/compare/purchased-leads-vs-proactive-prospecting" }, { label: "How ResponseHVAC knows", href: "/how-we-know" }, { label: "Pricing", href: "/pricing" }],
    cta: "See which homes in your area show this kind of evidence — start a 5-day free trial",
    ctaHref: "/territory",
    sources: [{ label: "Convex: Using Permit History for Predictive HVAC Sales", href: "https://www.convex.com/blog/using-permit-history-for-predictive-hvac-sales-how-to-spot-opportunities-early" }, { label: "Convex: Permit History, Contact Data and Rooftop Views", href: "https://www.convex.com/blog/streamlining-hvac-sales-combining-permit-history-contact-data-and-rooftop-equipment-views-to-shorten-the-sales-cycle" }],
  },
];

export const guides = resources.filter((resource) => resource.kind === "guide");
export const comparisons = resources.filter((resource) => resource.kind === "compare");
export const getResource = (slug: string) => resources.find((resource) => resource.slug === slug);
