# Google Search Console — Step-by-step setup

15 minutes. Required for every site. Don't skip.

## 1. Add property

Go to https://search.google.com/search-console.

Click **Add property** → choose **URL prefix** (easier than Domain unless you control DNS).

Enter `https://yourdomain.com` (with the www / non-www variant your site actually uses — the canonical one).

## 2. Verify ownership

Pick the simplest method:

### Option A: HTML tag (recommended for Next.js, Astro, etc.)

Google gives you a snippet like:
```html
<meta name="google-site-verification" content="AbCdEfGhIjKl..." />
```

In Next.js, add it via metadata:
```ts
// app/layout.tsx
export const metadata: Metadata = {
  // ... existing
  verification: {
    google: "AbCdEfGhIjKl...",
  },
};
```

Or paste directly into `<head>`. Deploy. Click "Verify" in GSC.

### Option B: DNS record (best for multi-subdomain control)

Google gives you a TXT record. Add it in your DNS provider (Cloudflare, Vercel DNS, etc.). Wait 5 min. Click verify.

### Option C: Google Analytics / Tag Manager

If you already have GA4 or GTM installed and you're the owner, GSC can verify automatically.

## 3. Submit sitemap

Once verified:
- Sidebar: **Indexing → Sitemaps**
- Type the path: `sitemap.xml` (or your actual sitemap URL)
- Click **Submit**

You should see "Success" within a few minutes. The "Discovered URLs" count will populate over the next 24-48 hours.

## 4. Request indexing for top pages

For each of your top 5 pages (homepage + most important deep pages):

- Top search bar in GSC: paste the full URL of the page
- Press Enter → wait for the URL Inspection report
- If "URL is not on Google" → click **Request Indexing**
- If "URL is on Google" → no action needed

⚠️ Limit: ~10-12 indexing requests per day. Don't waste them on low-priority pages.

## 5. Set preferences

### Geographic target (for local sites)
**Settings → International Targeting → Country tab** → set the country your site primarily serves.

(Note: this option is hidden for "Domain" properties — only available for "URL prefix".)

### Linked products
**Settings → Associations** → link your Google Ads account, GA4 account, etc. Some reports use these.

## 6. Email alerts

GSC sends you emails when:
- New indexing errors appear
- Mobile usability breaks
- Manual actions are taken
- Schema enhancements break

By default these go to the email you signed in with. Make sure that's an inbox you actually read.

## 7. Add the right people

**Settings → Users and permissions → Add user**

Add anyone who needs to monitor: your developer, your SEO consultant, your VA. Pick **Restricted** access for read-only, **Full** for those who can change settings.

## 8. Bing too

Free, takes 5 more minutes, also feeds DuckDuckGo searches.

https://www.bing.com/webmasters/ → import directly from your verified GSC. One-click setup.

---

## What to look at every week

- **Performance** → Search results → 28 days. Eye-test the trend lines.
- **Indexing → Pages** → "Why pages aren't indexed" → fix any new errors.
- **Enhancements** → all sub-sections green? Address red items.

That's it. The rest of the dashboard is for diving in when something specific is wrong.
