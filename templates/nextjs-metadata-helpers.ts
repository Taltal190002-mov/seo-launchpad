/**
 * Next.js metadata helpers — typed, reusable patterns for per-page SEO.
 *
 * Usage:
 *   // Root layout
 *   export const metadata = rootMetadata({ ... });
 *
 *   // Per-page
 *   export const metadata = pageMetadata({
 *     title: "Microblading in Netanya — M.L Beautique",
 *     description: "120-155 chars with action + value.",
 *     path: "/services/microblading",
 *   });
 */

import type { Metadata } from "next";

interface RootMetadataInput {
  defaultTitle: string;
  titleTemplate?: string; // e.g. "%s | Brand"
  defaultDescription: string;
  brandName: string;
  baseUrl: string;
  locale: string; // "he_IL", "en_US"
  keywords?: string;
  ogImagePath?: string; // relative or absolute
}

export function rootMetadata(i: RootMetadataInput): Metadata {
  const ogImage = i.ogImagePath ?? "/og-default.png";
  return {
    title: {
      default: i.defaultTitle,
      template: i.titleTemplate ?? `%s | ${i.brandName}`,
    },
    description: i.defaultDescription,
    metadataBase: new URL(i.baseUrl),
    alternates: { canonical: "/" },
    keywords: i.keywords,
    icons: {
      icon: "/icon.png",
      apple: "/apple-icon.png",
      shortcut: "/icon.png",
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      locale: i.locale,
      siteName: i.brandName,
      title: i.defaultTitle,
      description: i.defaultDescription,
      url: i.baseUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: i.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: i.defaultTitle,
      description: i.defaultDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string; // e.g. "/services/microblading" — used to build canonical
  keywords?: string;
  ogImagePath?: string;
  noIndex?: boolean;
}

export function pageMetadata(i: PageMetadataInput): Metadata {
  return {
    title: i.title,
    description: i.description,
    alternates: { canonical: i.path },
    ...(i.keywords ? { keywords: i.keywords } : {}),
    openGraph: {
      title: i.title,
      description: i.description,
      url: i.path,
      ...(i.ogImagePath
        ? { images: [{ url: i.ogImagePath, width: 1200, height: 630, alt: i.title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: i.title,
      description: i.description,
      ...(i.ogImagePath ? { images: [i.ogImagePath] } : {}),
    },
    ...(i.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/**
 * Article-specific metadata for blog posts.
 * Adds `publishedTime` and `modifiedTime` for OpenGraph article rich data.
 */
interface ArticleMetadataInput extends PageMetadataInput {
  publishedAt: string; // ISO 8601
  modifiedAt?: string;
  authorName?: string;
}

export function articleMetadata(i: ArticleMetadataInput): Metadata {
  const base = pageMetadata(i);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: i.publishedAt,
      modifiedTime: i.modifiedAt ?? i.publishedAt,
      ...(i.authorName ? { authors: [i.authorName] } : {}),
    },
  };
}
