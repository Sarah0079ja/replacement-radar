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
    slug: "permit-data-for-hvac-sales",
    kind: "guide",
    title: "Permit Data for HVAC Sales: How to Use It to Find Replacement-Ready Homes",
    description: "A plain-language guide to using permit and property records to find HVAC replacement opportunities before your competitors do. What the data can and cannot tell you.",
    seoTitle: "Permit Data for HVAC Sales: How to Use It to Find Replacement-Ready Homes",
    metaDescription: "A plain-language guide to using permit and property records to find HVAC replacement opportunities before your competitors do. What the data can and can't tell you.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC editorial team",
    sections: [
      { heading: "What permit data actually is", paragraphs: ["Building permit records are public filings a homeowner or contractor submits to a city or county when HVAC equipment is installed, replaced, or substantially repaired. They typically include the property address, permit type, issue date, and sometimes the contractor or equipment type. Because they are filed at install time, they can provide a useful historical signal about when work occurred. A permit is not proof of the current condition of a system or a homeowner's intent."] },
      { heading: "Why this matters for HVAC sales", paragraphs: ["Most HVAC marketing works backward from the lead: wait for a homeowner to call, or buy a shared lead from a marketplace where several contractors may receive the same inquiry. Permit data lets you work forward from the property by identifying homes with documented HVAC history before a homeowner has inquired. That is a targeting advantage, not a guarantee. Permit data shows history, not intent."] },
      { heading: "What permit data can tell you", bullets: ["An approximate install or replacement date where a permit was filed and is publicly accessible.", "Whether a property has a documented history of HVAC work at all.", "In some jurisdictions, the general type of work performed."] },
      { heading: "What it cannot tell you", bullets: ["Whether the homeowner wants to replace a system right now.", "The exact brand, model, or condition of current equipment beyond what the permit states.", "Guaranteed accuracy. Permits can be filed late, filed under a different address format, or not filed for unpermitted work."] },
      { heading: "How contractors use this signal", paragraphs: ["Convex, a sales-intelligence vendor, has published guides on combining permit history with contact data and rooftop equipment views to shorten the sales cycle. The pattern they describe, using permit age as a replacement-timing signal, is one approach in this category. It should be treated as a prioritization input rather than a verified statement about a property's current equipment."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC surfaces a weekly list of specific homes in a contractor's service area that show available property and HVAC-related evidence, with the evidence shown for each one. Opportunities are shared across contractors in the same area, not sold as exclusive leads. The current launch and validated market is Dallas, Texas."] },
    ],
    faqs: [
      { question: "Is permit data public?", answer: "Building permits are public records in many U.S. jurisdictions, but access methods and available fields vary by city or county." },
      { question: "Does permit data replace a referral or inbound lead?", answer: "No. It is a prospecting signal that can help prioritize outbound effort, not a replacement for a contractor's existing lead sources." },
      { question: "How current is permit data?", answer: "It depends on how quickly the issuing jurisdiction publishes records. Publication timing varies locally and is outside any vendor's control." },
    ],
    related: [{ label: "Find HVAC replacement opportunities", href: "/guides/find-hvac-replacement-opportunities" }, { label: "Lead generation alternatives", href: "/compare/hvac-lead-generation-alternatives" }, { label: "How ResponseHVAC knows", href: "/how-we-know" }, { label: "Pricing", href: "/pricing" }],
    cta: "See which homes in your area show this kind of evidence",
    ctaHref: "/territory",
    sources: [{ label: "Convex: Using Permit History for Predictive HVAC Sales", href: "https://www.convex.com/blog/using-permit-history-for-predictive-hvac-sales-how-to-spot-opportunities-early" }],
  },
  {
    slug: "hvac-lead-generation-alternatives",
    kind: "compare",
    title: "HVAC Lead Generation Alternatives: Beyond Angi and HomeAdvisor",
    description: "Buying HVAC leads is not the only option. Compare lead marketplaces, outbound targeting, and in-house approaches with their real tradeoffs.",
    seoTitle: "HVAC Lead Generation Alternatives: Beyond Angi and HomeAdvisor",
    metaDescription: "Buying HVAC leads isn't the only option. Compare lead-marketplace, outbound-targeting, and in-house approaches with the real tradeoffs of each.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC editorial team",
    sections: [
      { heading: "The core tradeoff with bought leads", paragraphs: ["A common frustration with marketplace leads is that the same homeowner inquiry may be sold to multiple contractors, creating a race to call first. Exclusive-lead services respond to that complaint by charging more for a single-contractor match. Neither model removes the need for a contractor to qualify the opportunity and run a sales process."] },
      { heading: "Compare the main approaches", table: { headers: ["Approach", "How it works", "Real tradeoff"], rows: [["Shared-lead marketplaces", "Pay per lead; the same homeowner inquiry may be sold to multiple contractors.", "Lower upfront cost per lead, but speed-to-call and competition can affect booked-job economics."], ["Exclusive-lead services", "Pay more for a single-contractor match.", "Removes the race-to-call problem, but costs more and still may not explain why the homeowner is a fit."], ["In-house marketing", "Use ads, referrals, reviews, or a business profile to create demand.", "More control and no per-lead resale, but requires ongoing budget or time."], ["Property/permit-based targeting", "Identify homes showing replacement-timing evidence before a homeowner inquires.", "You reach out first, so the contractor still owns the outbound effort and compliance responsibility."]] } },
      { heading: "The honest tradeoff with property-based targeting", paragraphs: ["Property and permit-based targeting does not eliminate outbound work. A contractor still has to call, mail, or knock on the door. What changes is which homes receive that effort. It is a targeting-quality improvement, not a replacement for a sales process."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC is a $99/month tool in this last category. It does not sell inbound leads, and the opportunities it surfaces are shared across contractors in the same service area rather than exclusive. The current launch and validated market is Dallas, Texas, with a five-day free trial."] },
    ],
    faqs: [
      { question: "Are property-data tools the same as buying leads?", answer: "No. There is no homeowner inquiry involved. The contractor decides who to contact based on property-level evidence rather than an inbound request." },
      { question: "Is property-based targeting guaranteed to be cheaper than buying leads?", answer: "No. Cost-effectiveness depends on a contractor's own close rate, outreach execution, and market. ResponseHVAC does not guarantee a savings result." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "HVAC customer acquisition cost", href: "/guides/hvac-customer-acquisition-cost" }, { label: "Pricing", href: "/pricing" }, { label: "Start a trial", href: "/territory" }],
    cta: "Try a different kind of targeting for five days",
    ctaHref: "/territory",
  },
  {
    slug: "find-hvac-replacement-opportunities",
    kind: "guide",
    title: "How to Find HVAC Replacement Opportunities Before Competitors Do",
    description: "Three real ways HVAC contractors identify replacement-ready homes, with the actual effort and limits of each approach.",
    seoTitle: "How to Find HVAC Replacement Opportunities Before Competitors Do",
    metaDescription: "Three real ways HVAC contractors identify replacement-ready homes: canvassing, referral mining, and property/permit evidence, with the effort each requires.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC editorial team",
    sections: [
      { heading: "Three approaches contractors use today", paragraphs: ["There is no single source of HVAC replacement work. The useful question is where your team can focus its limited outreach time and what evidence it can verify before contacting a property."] },
      { heading: "1. Blind canvassing and door-knocking", paragraphs: ["Walk a neighborhood, knock on doors, and ask whether anyone needs HVAC service. It can work, but effort is spread evenly across every home regardless of whether that home's system is old or new. Most doors will not be a fit for a replacement conversation at that moment."] },
      { heading: "2. Mining your own service history", paragraphs: ["Many contractors already have install dates for their own past customers and can proactively reach out as systems age. This is free and uses data you already have, but it only covers homes you have already serviced rather than the broader market."] },
      { heading: "3. Property and permit-evidence targeting", paragraphs: ["Use public permit records and available property data to flag homes where documented history makes a replacement conversation worth considering before canvassing or calling. This narrows where you spend outbound effort. It does not replace the outbound step itself."] },
      { heading: "The difference is where the effort goes", paragraphs: ["Canvassing and evidence-based targeting both require a human to make contact. The difference is whether that contact is random or informed by a signal. Evidence can be incomplete or outdated, and a documented permit history does not mean a homeowner is ready to buy right now. Treat it as a prioritization layer on top of a sales process."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC surfaces a weekly ranked list of specific homes in a contractor's configured service area, with available property and HVAC-related evidence shown directly. That gives a contractor context for deciding how to prioritize outreach. The product is $99/month with a five-day free trial, and Dallas is the current launch market."] },
    ],
    faqs: [
      { question: "Do I still have to call or visit the home myself?", answer: "Yes. ResponseHVAC surfaces a list and supporting evidence; contacting the homeowner is the contractor's own process." },
      { question: "Is this only for residential HVAC?", answer: "Yes. The current product is scoped to residential HVAC replacement opportunities." },
    ],
    related: [{ label: "Permit data for HVAC sales", href: "/guides/permit-data-for-hvac-sales" }, { label: "How ResponseHVAC knows", href: "/how-we-know" }, { label: "Service area", href: "/territory" }, { label: "Pricing", href: "/pricing" }],
    cta: "See this week's list for your area",
    ctaHref: "/territory",
  },
  {
    slug: "hvac-customer-acquisition-cost",
    kind: "guide",
    title: "HVAC Customer Acquisition Cost: How to Calculate and Lower It",
    description: "The simple formula for HVAC customer acquisition cost, what belongs in the calculation, and the levers that can move it. Includes a free calculator.",
    seoTitle: "HVAC Customer Acquisition Cost: How to Calculate and Lower It",
    metaDescription: "The simple formula for HVAC customer acquisition cost, what counts as a real cost input, and the levers that can move it. Includes a free calculator.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC editorial team",
    sections: [
      { heading: "The formula, in full", paragraphs: ["Customer Acquisition Cost (CAC) = Total sales and marketing spend over a period ÷ Number of new customers acquired in that period."] },
      { heading: "What to include in total spend", paragraphs: ["Include ad spend, lead-purchase costs, marketing software subscriptions, and a reasonable allocation of sales-staff time spent on acquisition. Do not count service calls to existing customers as acquisition work. Leaving out labor cost is one way contractors can understate their own CAC."] },
      { heading: "Why CAC matters more than cost per lead", paragraphs: ["Cost per lead measures the top of the funnel. Two contractors can pay the same amount per lead and end up with very different CAC if their close rates differ. CAC connects the acquisition spend to the customers that spend actually produces."] },
      { heading: "Three levers that can lower CAC", bullets: ["Improve close rate with faster follow-up and effort directed at better-fit homes or segments.", "Shift channel mix toward referrals and existing-customer reactivation, which can carry different acquisition economics but take time to build.", "Reduce wasted outbound effort by targeting a specific list of likely-candidate homes instead of canvassing an entire neighborhood blindly."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["ResponseHVAC does not sell leads or run ads. It narrows which homes a contractor's own outbound effort targets. It does not measure or guarantee a contractor's resulting CAC; that depends on the contractor's close rate and process."] },
      { heading: "Try the calculator", paragraphs: ["Use the free HVAC Lead Cost and ROI Calculator to model lead spend, conversion, gross profit, contribution after marketing, and break-even assumptions with your own numbers."] },
    ],
    faqs: [
      { question: "What is a good HVAC CAC?", answer: "There is no single benchmark. It depends on average job value, gross margin, and market. Compare your CAC against your own economics rather than a generic industry number." },
      { question: "Does lowering CAC always mean spending less?", answer: "No. Sometimes it means spending the same amount more precisely rather than cutting the budget." },
    ],
    related: [{ label: "Free HVAC Lead Cost and ROI Calculator", href: "/tools/hvac-lead-cost-calculator" }, { label: "Lead generation alternatives", href: "/compare/hvac-lead-generation-alternatives" }, { label: "Find replacement opportunities", href: "/guides/find-hvac-replacement-opportunities" }, { label: "Pricing", href: "/pricing" }],
    cta: "Calculate your real CAC, then see how targeting could change it",
    ctaHref: "/tools/hvac-lead-cost-calculator",
  },
  {
    slug: "servicetitan-vs-housecall-pro-vs-jobber-for-small-hvac-shops",
    kind: "compare",
    title: "ServiceTitan vs. Housecall Pro vs. Jobber: Which Fits a Small HVAC Shop?",
    description: "An honest comparison of three field-service platforms for small residential HVAC shops: scale, pricing model, and what each is built for.",
    seoTitle: "ServiceTitan vs. Housecall Pro vs. Jobber for Small HVAC Shops",
    metaDescription: "An honest comparison of three field-service platforms for small residential HVAC shops: scale, pricing model, and what each is built for.",
    publishedAt: "November 29, 2026",
    updatedAt: "November 29, 2026",
    attribution: "ResponseHVAC editorial team",
    sections: [
      { heading: "Scope of this comparison", paragraphs: ["ResponseHVAC is not a field-service management or CRM platform, and this page does not position it as a competitor to the three tools below. It is a prospecting layer that can sit alongside them. This comparison exists to help HVAC owners researching field-service software understand the category honestly."] },
      { heading: "At-a-glance comparison", table: { headers: ["", "ServiceTitan", "Housecall Pro", "Jobber"], rows: [["Built for", "Larger residential and commercial HVAC, plumbing, and electrical operations with dispatch, inventory, and financing needs.", "Small-to-mid home-service businesses wanting an all-in-one tool with an easier adoption path.", "Small home-service businesses prioritizing scheduling, invoicing, and client communication."], ["Typical fit", "Multi-crew shops with complex dispatch and inventory needs.", "Solo-to-small teams wanting essential features without enterprise complexity.", "Solo-to-small teams with a focus on scheduling and invoicing."], ["Pricing model", "Quote-based and scaled to company size; verify current terms directly.", "Tiered monthly plans with published pricing; verify current terms directly.", "Tiered monthly plans with published pricing; verify current terms directly."], ["Potential friction", "Onboarding complexity and cost may be a better fit once a shop outgrows simpler tools.", "Lighter advanced dispatch and inventory for larger operations.", "Lighter dispatch depth for shops running many simultaneous crews."]] } },
      { heading: "How to choose", paragraphs: ["The right tool depends more on crew size and dispatch complexity than on a feature checklist. A one- or two-truck shop and an eight-truck shop have different operating needs. Review each vendor's current product and pricing information before deciding."] },
      { heading: "Where ResponseHVAC fits", paragraphs: ["Whichever platform a contractor uses for day-to-day operations, ResponseHVAC's prospecting list is a separate, earlier step in the funnel. It helps identify which homes to target, with available evidence, before a job gets scheduled in any field-service platform. ResponseHVAC costs $99/month with a five-day free trial, and Dallas is the current launch market."] },
    ],
    faqs: [
      { question: "Does ResponseHVAC integrate with these platforms?", answer: "Not currently. ResponseHVAC exports filtered opportunity lists to CSV, which a contractor can bring into an outreach or CRM process manually." },
      { question: "Which of the three is cheapest?", answer: "Pricing changes and is not fully public for all three. ServiceTitan is quote-based, so check each vendor's current pricing page directly." },
    ],
    related: [{ label: "Pricing", href: "/pricing" }, { label: "HVAC customer acquisition cost", href: "/guides/hvac-customer-acquisition-cost" }, { label: "Start a trial", href: "/territory" }],
    cta: "Whatever you run your business on, see which homes to target first",
    ctaHref: "/territory",
  },
];

export const guides = resources.filter((resource) => resource.kind === "guide");
export const comparisons = resources.filter((resource) => resource.kind === "compare");
export const getResource = (slug: string) => resources.find((resource) => resource.slug === slug);
