# SEO Launchpad — Deep Reference

This is the long form. SKILL.md is the workflow; this is the encyclopedia. Pull pieces from here into the run when the user asks "why".

---

## 1. The four search surfaces in 2026

Every SEO decision now needs to optimize for **four** surfaces, not one:

### 1.1 Classic Google Search (the 10 blue links)
Still ~50% of clicks for most niches. Won by:
- Title tag + meta description (CTR drivers)
- Strong H1 with target query
- Backlinks from authoritative domains
- Topical depth + freshness
- Core Web Vitals

### 1.2 Google AI Overviews (Position Zero)
The AI-generated answer block above organic results. Triggers on:
- Informational queries (~39% trigger rate)
- Complex multi-step questions
- "How to" / "What is" / "Best X for Y" queries

Won by:
- FAQ + HowTo schema (eligibility gates)
- 50-70 word direct answer in opening paragraph
- Question-led H2s
- Strong topical authority (multiple pages on related topics)
- E-E-A-T signals (real author, real business, real expertise)

### 1.3 Generative Engines (ChatGPT, Perplexity, Claude, Gemini)
Different from Google AI Overview — these are the LLMs themselves. ~64% of LLM traffic is ChatGPT, ~20% Perplexity. Won by:
- llms.txt at site root
- Citable, factual, dated content (LLMs prefer recent + verified)
- Structured data they can parse (clean HTML, semantic tags, JSON-LD)
- Brand mentions across the web (entities the LLM has seen named together)

### 1.4 Map Pack (local pack)
Three-result box that appears for local-intent queries. Almost entirely controlled by:
- Google Business Profile (NAP, categories, photos, hours)
- Reviews (volume + recency + keywords in reviews)
- Proximity to searcher (uncontrollable)
- Citation consistency across the web (Yelp, Tripadvisor, industry directories)

The website's role in Map Pack is small but non-zero:
- LocalBusiness schema confirms NAP
- Embedded map increases relevance
- City/neighborhood landing pages capture "service in [neighborhood]" queries

---

## 2. Schema.org — every type that matters, with rules

### 2.1 Organization

The brand-level entity. Every site has exactly one.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Brand",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "description": "What the brand does in 1-2 sentences",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+972-50-...",
    "contactType": "customer service",
    "areaServed": "IL",
    "availableLanguage": ["Hebrew", "English"]
  },
  "sameAs": [
    "https://instagram.com/...",
    "https://facebook.com/...",
    "https://linkedin.com/company/..."
  ]
}
```

`sameAs` is the **knowledge panel signal** — Google uses it to verify the entity. Always populate with social profiles + Wikipedia/Wikidata if applicable.

### 2.2 WebSite

Sitewide. Enables Sitelinks Search Box in Google.

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://example.com/#website",
  "name": "Brand",
  "url": "https://example.com",
  "publisher": { "@id": "https://example.com/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://example.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

`potentialAction` only if the site has internal search. Otherwise omit.

### 2.3 LocalBusiness (and subtypes)

Pick the most specific subtype: `BeautySalon`, `MedicalClinic`, `Restaurant`, `LegalService`, etc.

```json
{
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": "https://example.com/#business",
  "name": "Brand",
  "url": "https://example.com",
  "telephone": "+972-50-...",
  "image": "https://example.com/storefront.jpg",
  "priceRange": "₪₪",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "...",
    "addressLocality": "City",
    "addressRegion": "Region",
    "postalCode": "...",
    "addressCountry": "IL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.32,
    "longitude": 34.85
  },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], "opens": "09:00", "closes": "19:00" }
  ],
  "areaServed": [
    { "@type": "City", "name": "Netanya" },
    { "@type": "City", "name": "Herzliya" }
  ],
  "hasMap": "https://maps.google.com/?q=...",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Service 1", "url": "..." } }
    ]
  }
}
```

`priceRange` accepts `$`, `$$`, `$$$`, `$$$$`, `₪`, `₪₪`, etc. Use the local currency symbol.

### 2.4 Service

Per-offering schema. Each service page should have one.

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Microblading",
  "serviceType": "Permanent makeup",
  "provider": { "@id": "https://example.com/#business" },
  "areaServed": [{ "@type": "City", "name": "Netanya" }],
  "offers": {
    "@type": "Offer",
    "price": "1400",
    "priceCurrency": "ILS"
  },
  "description": "...",
  "url": "https://example.com/services/microblading"
}
```

### 2.5 Product (e-commerce)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Product Name",
  "image": ["https://...image1.jpg", "https://...image2.jpg"],
  "description": "...",
  "sku": "SKU123",
  "brand": { "@type": "Brand", "name": "Brand" },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/...",
    "priceCurrency": "ILS",
    "price": "199.90",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "127"
  }
}
```

`aggregateRating` only with **real, on-page** reviews.

### 2.6 Article / BlogPosting

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Article title",
  "image": ["https://...hero.jpg"],
  "datePublished": "2026-05-07T10:00:00+03:00",
  "dateModified": "2026-05-07T10:00:00+03:00",
  "author": {
    "@type": "Person",
    "name": "Author Name",
    "url": "https://example.com/authors/..."
  },
  "publisher": { "@id": "https://example.com/#organization" }
}
```

`Person` schema for the author boosts E-E-A-T. Add `jobTitle`, `sameAs`, `image` to the Person object.

### 2.7 FAQPage

Highest leverage for AI Overview eligibility.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Real question users ask",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Direct, factual answer in 1-3 sentences."
      }
    }
  ]
}
```

3-7 FAQs per page. The questions must be answerable directly. Don't pad.

**Critical post-March-2024 caveat:** Google reduced FAQ rich-result display to specific authority sites. The schema is still valuable for AI Overview eligibility even if it doesn't show stars in SERP.

### 2.8 BreadcrumbList

Improves SERP display + helps AI engines understand navigation.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://example.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Microblading", "item": "https://example.com/services/microblading" }
  ]
}
```

### 2.9 HowTo (instructional content)

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to do X",
  "description": "Brief overview",
  "image": "https://...",
  "estimatedCost": { "@type": "MonetaryAmount", "currency": "ILS", "value": "100" },
  "totalTime": "PT30M",
  "step": [
    { "@type": "HowToStep", "name": "Step 1", "text": "..." },
    { "@type": "HowToStep", "name": "Step 2", "text": "..." }
  ]
}
```

Pair with question-led H2s and you're maximally eligible for AI Overviews.

### 2.10 SoftwareApplication (SaaS)

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Product",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "29",
    "priceCurrency": "USD"
  },
  "aggregateRating": { /* if real */ }
}
```

---

## 3. Common SEO mistakes (don't make these)

### 3.1 Title-tag mistakes
- Brand-first ("My Beauty Clinic - Best Service in Town") — keyword first wins
- Same title on every page (template not per-page) — Google ignores
- Over 60 chars — gets truncated in SERP, lower CTR
- Stuffing 5 keywords — looks spammy, hurts CTR

### 3.2 Meta description mistakes
- Auto-generated by CMS — usually generic, low CTR
- Same description on every page — like duplicate titles
- Exactly 156 chars and broken mid-word — leave 5-10 char buffer
- No call to action — "Learn more" or "Book now" boost CTR

### 3.3 H1 mistakes
- More than one h1 — confuses Google
- "Welcome to our website" — no keyword, no signal
- Image only (no text h1) — accessibility AND SEO loss

### 3.4 Structure mistakes
- Skipping h2 → h3 → h4 levels — h2 then h4 looks broken
- Putting nav/footer in h1-h2 — Google reads them as page content
- Tabs/accordions hiding content — Google does index hidden text but discounts it

### 3.5 Canonical mistakes
- Self-referential canonical missing on indexable pages — every indexable page should canonical to itself
- Canonical to a 404 — Google ignores the canonical and may pick a different version
- Canonical on noindex page pointing to indexable — conflicting signal
- HTTP canonical on HTTPS page — protocol mismatch

### 3.6 Sitemap mistakes
- Including noindex pages — wastes crawl budget
- Stale lastModified that hasn't changed in years — Google stops trusting it
- All lastModified set to "today" auto-bumped — same problem opposite direction
- Including 50,000 URLs in one file — split into multiple sitemaps + sitemapindex

### 3.7 Robots.txt mistakes
- `Disallow: /` left from staging — entire site blocked
- Blocking JS/CSS folders — Google can't render the page
- Wildcards in wrong places — e.g., `Disallow: *?page=` (the `*` at start often wrong syntax)

### 3.8 Schema mistakes
- Multiple schemas of the same type on one page — split signal
- Schema doesn't match visible content — Google penalizes
- Missing required properties — entire schema ignored
- Aggregate rating without on-page reviews — manual action risk

---

## 4. Hebrew / RTL specifics

### 4.1 hreflang
For Hebrew sites, set:
```html
<html lang="he" dir="rtl">
```

In Next.js metadata:
```ts
alternates: { canonical: "/", languages: { "he-IL": "/" } }
```

If the site is Hebrew-only, that's all. If bilingual:
```ts
languages: {
  "he-IL": "https://site.com/he",
  "en-US": "https://site.com/en",
  "x-default": "https://site.com"
}
```

### 4.2 URL structure for Hebrew
Two valid approaches:
- **Hebrew slugs:** `/treatments/הסרת-שיער-בלייזר` (works, looks great in Hebrew browsers)
- **English slugs with Hebrew content:** `/treatments/laser-hair-removal` (cleaner for sharing, ASCII URLs)

Either works. Don't mix within the same site.

### 4.3 Hebrew keywords
- Israeli search behavior favors short, casual phrases
- Don't translate English keywords directly — research with [Google Trends Israel](https://trends.google.com/trends/?geo=IL)
- "מכון יופי" vs "קליניקת יופי" — different volumes, may need both
- City names: "תל אביב" not "תל-אביב" (varies by city) — match what users type
- Brand transliteration: "M.L Beautique" / "M.L ביוטיק" — both should appear somewhere on the page

### 4.4 Structured data in Hebrew
All `name`, `description`, `text` fields can be Hebrew. URLs and `@id`/`@type` must be ASCII.

```json
{
  "@type": "BeautySalon",
  "name": "M.L Beautique",
  "description": "מכון יופי בנתניה",
  "address": {
    "addressLocality": "נתניה"
  }
}
```

---

## 5. Google Search Console — the playbook

### 5.1 Initial setup (15 min)
1. https://search.google.com/search-console
2. **Add property** → URL prefix → `https://yourdomain.com`
3. **Verify** — pick HTML tag method (easiest):
   ```html
   <meta name="google-site-verification" content="..." />
   ```
   Drop in `<head>` of `app/layout.*` or `index.html`. Re-deploy. Click verify.
4. **Sitemaps** → add `sitemap.xml` → Submit.
5. **URL Inspection** → request indexing for top 5 pages (limit ~10/day).

### 5.2 What to watch monthly
- **Performance** → Search results → 28 days. Watch:
  - Total impressions trend (rising = visibility growing)
  - Average position (lower = better)
  - Top queries — anything with impressions but no clicks = title/description optimization opportunity
- **Indexing** → Pages → "Why pages aren't indexed" — fix any "Discovered, not indexed" or "Crawled, not indexed" issues
- **Enhancements** → all rich-result types — fix any errors/warnings
- **Manual actions** — should always say "No issues detected"

### 5.3 GSC + GBP combo for local
For local businesses, GSC monitors organic SEO; **GBP Insights** monitors Map Pack performance. Both matter. Both are free.

---

## 6. Backlinks (the honest version)

You can't audit this skill into existence. Backlinks come from:
- **Industry directories** — submit to 5-10 relevant ones (free or low-cost)
- **Partners/suppliers** — ask vendors and partners to link from their "partners" / "clients" pages
- **Press / interviews** — pitch local newspapers, podcasts, niche blogs
- **Skyscraper / linkbait content** — create something worth linking to (data study, free tool, comprehensive guide)
- **HARO / SourceBottle** — answer journalist queries in your expertise
- **Guest posts** — write for other blogs in the niche, get a byline link

**Don't:**
- Buy links from "SEO agencies" — Google penalizes this
- Use PBN (private blog networks) — manual action waiting to happen
- Mass-comment on blogs with link in profile — spam signal
- Reciprocal link schemes — also flagged
- Buy "expired domains" and 301 — patterns Google detects

The most powerful backlink ratio is **few + high quality**. Five DA-50+ links beat 500 directory links.

---

## 7. The maintenance rhythm

Not a one-time fix. SEO is a habit.

### Daily (if you have analytics dashboards open)
Nothing automatic. Don't compulsively check rankings — they fluctuate.

### Weekly (5 min)
- Glance at GSC Performance trend — week-over-week impressions
- Check for any new GSC errors emails

### Monthly (1-2 hours)
- Full GSC review (impressions, clicks, top queries, top pages)
- Run PageSpeed on top 3 pages, fix any new red metrics
- Update 1 piece of evergreen content (refresh stats, examples)
- Add 1 new piece of content if possible
- Check competitors' new pages — anything you can match?

### Quarterly (half day)
- Full schema audit (Rich Results Test all key page types)
- Refresh sitemap lastModified for genuinely-changed content
- Backlink audit — find any toxic links, disavow if needed
- Re-evaluate keyword strategy — has the niche shifted?

### Annually
- Full content audit — what's outdated, what to delete, what to merge
- Refresh photos, screenshots, examples
- Refresh About / Team / Process pages with new milestones
- Re-test core conversion paths

---

## 8. When NOT to do SEO

Some sites should not invest in SEO. Recognize them and say so.

- **Closed marketplaces / B2B with named accounts** — your users don't search, they're sent. Direct ABM is the play.
- **Highly seasonal one-off campaigns** — paid ads beat SEO when the time-to-value is shorter than SEO's lag.
- **Sites with no unique content** — affiliate aggregators, drop-shippers — you're competing with the source. SEO won't save you.
- **Brand-new categories** — if no one searches for what you do, SEO has nothing to work with. Do PR + content marketing first to create demand.

The honest answer when SEO is wrong: "Pay for ads, build a category, then come back to SEO when there's search volume to capture."

---

## 9. Useful free tools

- [Google Search Console](https://search.google.com/search-console) — must-have
- [Google Business Profile](https://business.google.com) — local must-have
- [Bing Webmaster Tools](https://www.bing.com/webmasters/) — also feeds DuckDuckGo
- [PageSpeed Insights](https://pagespeed.web.dev/) — Core Web Vitals
- [Rich Results Test](https://search.google.com/test/rich-results) — schema validation
- [Schema Markup Validator](https://validator.schema.org/) — generic schema check
- [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly) — basic mobile check
- [Google Trends](https://trends.google.com) — keyword interest over time
- [Ahrefs Free Webmaster Tools](https://ahrefs.com/webmaster-tools) — backlink visibility
- [Microsoft Clarity](https://clarity.microsoft.com) — heatmaps
- [Plausible](https://plausible.io) — privacy analytics (paid but cheap)

---

## 10. Closing principles

1. **SEO is content + architecture + time.** No shortcut.
2. **Match real user intent.** Don't write for keywords; write for the question behind the keyword.
3. **Be patient.** Most pages take 3-6 months to find their final position.
4. **Compound trumps spike.** Steady weekly improvements > one-time blast.
5. **Honesty > tricks.** Every "growth hack" eventually gets penalized. Build something legitimate.

Run this skill at project setup, then again every 90 days. The site grows.
