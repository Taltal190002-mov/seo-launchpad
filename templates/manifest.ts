import type { MetadataRoute } from "next";

/**
 * Web App Manifest — drop in src/app/manifest.ts
 * Strengthens favicon recognition (Google ~1-3 weeks to re-index favicons).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brand Name — short tagline",
    short_name: "Brand",
    description: "What the brand does in 1-2 sentences.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff", // ← match brand
    theme_color: "#000000",      // ← match brand primary
    lang: "he", // or "en"
    dir: "rtl", // or "ltr"
    icons: [
      { src: "/icon.png", sizes: "640x640", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "640x640", type: "image/png", purpose: "maskable" },
    ],
  };
}
