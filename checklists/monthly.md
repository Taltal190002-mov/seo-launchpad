# Monthly SEO Review Checklist

Block 1-2 hours, first Monday of every month. This is the habit that compounds.

## 1. GSC review (30 min)

Open https://search.google.com/search-console

### Performance → Search results → Last 28 days
- [ ] Total clicks vs previous 28 days — trend up?
- [ ] Total impressions vs previous 28 days — trend up?
- [ ] Average position — moving toward 1?
- [ ] Top 5 queries — list them, are they ones you want to rank for?
- [ ] Top 5 pages — list them, are they your money pages?

### Looking for opportunities
- [ ] Filter by **Impressions > 50, CTR < 3%** → these are "shown but not clicked".
      Action: rewrite their `<title>` + meta description.
- [ ] Filter by **Position 6-15** → these are "almost on page 1".
      Action: expand the page content + add internal links to it.
- [ ] Filter by **Position 1-5, Clicks low** → optimize description for higher CTR.

### Indexing
- [ ] Indexing → Pages → "Why pages aren't indexed" → fix any new errors
- [ ] Sitemaps → all sitemaps "Success"? if "Couldn't fetch" → check accessibility

### Enhancements
- [ ] All rich-result types green? Fix any new warnings/errors

## 2. Performance check (15 min)

- [ ] PageSpeed Insights on top 3 pages — any red metric?
- [ ] If LCP > 2.5s — investigate image sizes, render-blocking JS
- [ ] If CLS > 0.1 — find the shifting element (usually images without dimensions or late-loading fonts)
- [ ] If INP > 200ms — heavy JS handler somewhere; profile

## 3. Content refresh (30 min)

- [ ] Pick 1 evergreen page → update stats, examples, screenshots, dates
- [ ] If you wrote a new piece this month — make sure it's:
  - In the sitemap
  - Linked from at least 2 other pages
  - Has FAQ schema
  - Has 1 image with proper alt
- [ ] Look at competitors' new content — anything to match?

## 4. Backlinks check (15 min)

Use [Ahrefs Free Webmaster Tools](https://ahrefs.com/webmaster-tools) or GSC Links report.

- [ ] Any new referring domains? Reach out to thank them, build relationship
- [ ] Any toxic links (spam, low-quality)? Disavow if substantial

## 5. Local SEO (if applicable, 15 min)

- [ ] Google Business Profile — any new reviews? Reply within 24h
- [ ] GBP photos — added 1+ this month?
- [ ] GBP posts — published 1+ updates?
- [ ] NAP audit — does the address/phone match exactly across: site, GBP, Yelp, industry directories?

## 6. Set the next month's intent (5 min)

Write down:
- 1 query you want to rank for next month
- 1 page you want to improve
- 1 piece of content you'll write

Save this as `seo-monthly-[YYYY-MM].md` in your project root or notes app. Look at it next month.
