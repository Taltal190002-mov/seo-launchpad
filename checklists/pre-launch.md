# Pre-launch SEO Checklist

Run this RIGHT before going public. ~30 minutes.

## Foundation
- [ ] `robots.txt` deployed at `/robots.txt`, returns 200, points to sitemap
- [ ] `sitemap.xml` deployed at `/sitemap.xml`, returns 200, lists every public page
- [ ] `<title>` and `<meta description>` unique on every public page
- [ ] Canonical URL on every public page (no duplicates, no noindex)
- [ ] No `noindex` left over from staging (search the codebase: `noindex`)
- [ ] No `Disallow: /` in robots.txt (kills the entire site)

## Identity & schema
- [ ] Organization JSON-LD in root layout
- [ ] WebSite JSON-LD in root layout (with optional SearchAction if internal search exists)
- [ ] Per-page Service / Product / Article schema where applicable
- [ ] BreadcrumbList JSON-LD on category and detail pages
- [ ] FAQ schema on top 3-5 content pages (real questions, real answers)
- [ ] Validate every schema at https://search.google.com/test/rich-results

## Visual & favicon
- [ ] `/icon.png` returns 200, ≥48x48, square, recognizable
- [ ] `/apple-icon.png` returns 200
- [ ] `/manifest.webmanifest` returns 200, includes proper icons
- [ ] OG image (1200x630) renders correctly in https://www.opengraph.xyz/

## Performance
- [ ] PageSpeed mobile ≥ 70 (≥ 80 ideal) on top 3 pages
- [ ] LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms
- [ ] All images use `next/image` (or equivalent) with width/height
- [ ] All custom fonts use `next/font` (or `font-display: swap`)
- [ ] No render-blocking third-party scripts above the fold

## Security headers (Vercel/Cloudflare adds most automatically)
- [ ] `Strict-Transport-Security` present
- [ ] `X-Content-Type-Options: nosniff` present
- [ ] `X-Frame-Options: DENY` (or `frame-ancestors 'none'` in CSP)
- [ ] HTTPS enforced (HTTP redirects to HTTPS)
- [ ] Source maps NOT publicly accessible (try `/_next/static/.../X.js.map` → should 404)

## Crawlability
- [ ] Test with `curl -A "Googlebot" https://yoursite.com` — page returns full HTML, not JS shell
- [ ] All key pages are server-rendered or pre-rendered, not pure client-side
- [ ] No login wall blocking content that should be public

## Compliance (don't ship without these)
- [ ] Privacy policy page exists and is accurate
- [ ] Accessibility statement (in Israel: ת"י 5568)
- [ ] Terms of service page exists
- [ ] Cookie disclosure if you set non-essential cookies
- [ ] All forms have honest unsubscribe / data deletion path

## GEO / AI search
- [ ] `/llms.txt` deployed (markdown, summarizes the site)
- [ ] Top 3 content pages start with a 50-70 word direct answer
- [ ] H2s phrased as questions where natural ("What is X?" / "How do I Y?")

## Final pre-press checks
- [ ] All staging/test URLs removed from sitemap
- [ ] All TODO/PLACEHOLDER text removed from public pages
- [ ] Email templates use canonical production domain
- [ ] All external links open in new tab where appropriate
- [ ] 404 page works and is helpful (not a stack trace)

## After deploy (within 24h)
- [ ] Submit sitemap in Google Search Console
- [ ] Request indexing for top 5 pages via URL Inspection tool
- [ ] Add property to Bing Webmaster Tools (free, also feeds DuckDuckGo)
- [ ] Set up Google Business Profile if local
- [ ] Verify HTTPS at https://www.ssllabs.com/ssltest/ (target: A or A+)
