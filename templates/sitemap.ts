/**
 * Next.js App Router sitemap template.
 * Drop in: src/app/sitemap.ts
 *
 * Best practices:
 * - lastModified should reflect REAL content changes, not auto-bumped dates
 * - Only public, indexable URLs go here (no /admin, no /api, no noindex pages)
 * - priority is RELATIVE within YOUR site (1.0 homepage, 0.6-0.9 inner pages)
 * - changeFrequency is a HINT, not a guarantee — be honest
 */

import type { MetadataRoute } from "next";

const BASE_URL = "https://example.com"; // ← change to actual domain

// Stable lastModified dates — bump only when content meaningfully changes.
const LAST_MODIFIED = {
  home: new Date("2026-05-07"),
  about: new Date("2026-04-01"),
  services: new Date("2026-05-07"),
  contact: new Date("2026-03-15"),
  blog: new Date("2026-05-07"), // bump when a new post is added
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: LAST_MODIFIED.services,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Per-service deep pages — replace with your actual services
    ...["service-one", "service-two", "service-three"].map((slug) => ({
      url: `${BASE_URL}/services/${slug}`,
      lastModified: LAST_MODIFIED.services,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${BASE_URL}/about`,
      lastModified: LAST_MODIFIED.about,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: LAST_MODIFIED.contact,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    // For dynamic content (blog posts, products, etc.) — fetch from DB:
    // const posts = await prisma.post.findMany({ where: { published: true } });
    // ...posts.map((p) => ({
    //   url: `${BASE_URL}/blog/${p.slug}`,
    //   lastModified: p.updatedAt,
    //   changeFrequency: "yearly" as const,
    //   priority: 0.6,
    // })),
  ];
}
