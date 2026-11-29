# ResponseHVAC Resources

The public Resources section is built from a small typed content registry rather than a CMS or database.

## Public routes

- `/resources` — resource directory
- `/guides` — educational guides
- `/compare` — comparison articles
- `/guides/[slug]` — guide detail pages
- `/compare/[slug]` — comparison detail pages
- `/tools/hvac-lead-cost-calculator` — existing free calculator

## Initial publishing wave

The initial five approved articles are:

- `/guides/find-hvac-replacement-opportunities`
- `/guides/generate-hvac-leads-without-buying-leads`
- `/compare/purchased-leads-vs-proactive-prospecting`
- `/guides/hvac-prospecting-software`
- `/guides/permit-data-for-hvac-sales`

The CAC guide and the ServiceTitan/Housecall Pro/Jobber comparison are reserved for a later publishing wave. Legacy URLs for those topics redirect to the current calculator or comparison directory where appropriate.

## Adding an article

Add a `ResourceArticle` entry to `app/app/content/resources.ts`. Include its slug, title, description, SEO metadata, attribution, dates, `featuredImage`, sections, FAQs, related links, and product CTA. Put the corresponding 1200×630 branded image in `app/public/resources/` and use its public path in `featuredImage`. Add the slug to the appropriate `guides` or `comparisons` list. The existing dynamic route will generate the page, canonical metadata, Open Graph metadata, Article/Breadcrumb/FAQ structured data, table of contents, and related-resource links.

Use verified product language and source citations. Do not add unsupported customer results, guarantees, exclusivity claims, or industry statistics.

## Navigation and sitemap

The public header and footer link to `/resources`. Add new public article URLs to `app/app/sitemap.ts` so they are discoverable by search engines. Keep authenticated, transactional, API, and application routes out of the sitemap.

## Analytics

No analytics provider was present in the application when this section was implemented. The calculator and resource pages therefore do not send user inputs or fabricated events to a tracking service.
