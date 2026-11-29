# HVAC Lead Cost & ROI Calculator

The public calculator lives at `/tools/hvac-lead-cost-calculator`.

## Scope

- Calculations run in the browser. No inputs are sent to ResponseHVAC or stored in a database.
- Defaults are illustrative assumptions, not verified industry benchmarks.
- The page includes crawlable educational content, FAQ answers, canonical metadata, FAQ and breadcrumb JSON-LD, and a sitemap entry.
- Existing analytics infrastructure was not present during implementation, so calculator events are not currently sent to an analytics provider.

## Formulas

- Monthly lead expenditure = monthly leads × cost per lead
- Total monthly marketing expenditure = lead expenditure + additional expenses
- Expected customers = monthly leads × conversion rate
- CAC = total marketing expenditure ÷ expected customers
- Expected revenue = expected customers × installation revenue
- Gross profit = expected revenue × gross margin
- Contribution after marketing = gross profit − total marketing expenditure
- Marketing ROI = contribution after marketing ÷ total marketing expenditure × 100
- ROAS = expected revenue ÷ monthly lead expenditure
- Break-even conversion rate = total marketing expenditure ÷ (monthly leads × installation revenue × gross margin) × 100
- Break-even cost per lead = (installation revenue × gross margin × conversion rate) − (additional expenses ÷ monthly leads)
