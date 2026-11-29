# ResponseHVAC Resources

The public Resources section is built from a small typed content registry rather than a CMS or database.

## Public routes

- `/resources` — resource directory
- `/guides` — educational guides
- `/compare` — comparison articles
- `/guides/[slug]` — guide detail pages
- `/compare/[slug]` — comparison detail pages
- `/tools/hvac-lead-cost-calculator` — existing free calculator

## Adding an article

Add a `ResourceArticle` entry to `app/app/content/resources.ts`. Include its slug, title, description, SEO metadata, attribution, dates, optional `featuredImage`, category, sections, FAQs, related links, and product CTA. Add the slug to the appropriate `guides` or `comparisons` list. The existing dynamic route will generate the page, canonical metadata, Open Graph metadata, Article/FAQ structured data, table of contents, and related-resource links.

Use verified product language and source citations. Do not add unsupported customer results, guarantees, exclusivity claims, or industry statistics.

## Navigation and sitemap

The public header and footer link to `/resources`. Add new public article URLs to `app/app/sitemap.ts` so they are discoverable by search engines. Keep authenticated, transactional, API, and application routes out of the sitemap.

## Analytics

No analytics provider was present in the application when this section was implemented. The calculator and resource pages therefore do not send user inputs or fabricated events to a tracking service.
