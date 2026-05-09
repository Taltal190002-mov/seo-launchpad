/**
 * JSON-LD schema generators — drop into a layout or page as a <script type="application/ld+json">.
 *
 * Pattern:
 *   import { organizationSchema, websiteSchema, breadcrumbSchema } from "./schemas";
 *   <script type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(...)) }} />
 *
 * Validate every schema after deploy:
 *   https://search.google.com/test/rich-results
 */

interface OrgInput {
  name: string;
  url: string;          // canonical site URL, no trailing slash
  logo: string;         // absolute URL to logo image
  description: string;
  telephone?: string;   // E.164 e.g. "+972-50-1234567"
  email?: string;
  sameAs?: string[];    // social profiles
  areaServed?: string;  // ISO country code, e.g. "IL"
  languages?: string[]; // e.g. ["Hebrew", "English"]
}

export const organizationSchema = (i: OrgInput) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${i.url}/#organization`,
  name: i.name,
  url: i.url,
  logo: i.logo,
  description: i.description,
  ...(i.telephone || i.email
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          ...(i.telephone ? { telephone: i.telephone } : {}),
          ...(i.email ? { email: i.email } : {}),
          contactType: "customer service",
          ...(i.areaServed ? { areaServed: i.areaServed } : {}),
          ...(i.languages ? { availableLanguage: i.languages } : {}),
        },
      }
    : {}),
  ...(i.sameAs && i.sameAs.length ? { sameAs: i.sameAs } : {}),
});

interface WebSiteInput {
  name: string;
  url: string;
  description?: string;
  inLanguage?: string;          // BCP 47, e.g. "he-IL", "en-US"
  searchUrlTemplate?: string;   // e.g. "https://site.com/search?q={search_term_string}"
}

export const websiteSchema = (i: WebSiteInput) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${i.url}/#website`,
  url: i.url,
  name: i.name,
  ...(i.description ? { description: i.description } : {}),
  ...(i.inLanguage ? { inLanguage: i.inLanguage } : {}),
  publisher: { "@id": `${i.url}/#organization` },
  ...(i.searchUrlTemplate
    ? {
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: i.searchUrlTemplate },
          "query-input": "required name=search_term_string",
        },
      }
    : {}),
});

interface LocalBusinessInput extends OrgInput {
  type:
    | "BeautySalon"
    | "MedicalClinic"
    | "Dentist"
    | "Restaurant"
    | "Cafe"
    | "LegalService"
    | "AutoRepair"
    | "Plumber"
    | "Electrician"
    | "HairSalon"
    | "GymOrFitnessCenter"
    | "Store"
    | "LocalBusiness"; // fallback
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry: string; // ISO, e.g. "IL"
  };
  geo?: { latitude: number; longitude: number };
  priceRange?: string; // "$", "$$", "₪", "₪₪"
  image?: string;
  hasMap?: string;
  openingHours: { dayOfWeek: string[]; opens: string; closes: string }[];
  areaServedCities?: string[]; // ["Netanya", "Herzliya", ...]
}

export const localBusinessSchema = (i: LocalBusinessInput) => ({
  "@context": "https://schema.org",
  "@type": i.type,
  "@id": `${i.url}/#business`,
  name: i.name,
  url: i.url,
  ...(i.telephone ? { telephone: i.telephone } : {}),
  ...(i.image ? { image: i.image } : {}),
  ...(i.priceRange ? { priceRange: i.priceRange } : {}),
  description: i.description,
  address: { "@type": "PostalAddress", ...i.address },
  ...(i.geo
    ? { geo: { "@type": "GeoCoordinates", ...i.geo } }
    : {}),
  openingHoursSpecification: i.openingHours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    ...h,
  })),
  ...(i.areaServedCities
    ? {
        areaServed: i.areaServedCities.map((city) => ({
          "@type": "City",
          name: city,
        })),
      }
    : {}),
  ...(i.hasMap ? { hasMap: i.hasMap } : {}),
});

interface ServiceInput {
  name: string;
  serviceType: string;
  description: string;
  url: string;
  providerId: string; // e.g. "https://site.com/#business"
  areaServedCities?: string[];
  price?: string;
  priceCurrency?: string; // "ILS", "USD", "EUR"
}

export const serviceSchema = (i: ServiceInput) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: i.name,
  serviceType: i.serviceType,
  description: i.description,
  url: i.url,
  provider: { "@id": i.providerId },
  ...(i.areaServedCities
    ? {
        areaServed: i.areaServedCities.map((city) => ({
          "@type": "City",
          name: city,
        })),
      }
    : {}),
  ...(i.price && i.priceCurrency
    ? {
        offers: {
          "@type": "Offer",
          price: i.price,
          priceCurrency: i.priceCurrency,
        },
      }
    : {}),
});

interface BreadcrumbInput {
  items: { name: string; url: string }[];
}

export const breadcrumbSchema = (i: BreadcrumbInput) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: i.items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

interface FAQInput {
  faqs: { q: string; a: string }[];
}

export const faqSchema = (i: FAQInput) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: i.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

interface ArticleInput {
  headline: string;
  image: string | string[];
  datePublished: string; // ISO 8601
  dateModified?: string;
  author: { name: string; url?: string; image?: string; jobTitle?: string };
  publisherId: string; // "https://site.com/#organization"
  description: string;
  url: string;
}

export const articleSchema = (i: ArticleInput) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: i.headline,
  image: Array.isArray(i.image) ? i.image : [i.image],
  datePublished: i.datePublished,
  ...(i.dateModified ? { dateModified: i.dateModified } : {}),
  author: {
    "@type": "Person",
    name: i.author.name,
    ...(i.author.url ? { url: i.author.url } : {}),
    ...(i.author.image ? { image: i.author.image } : {}),
    ...(i.author.jobTitle ? { jobTitle: i.author.jobTitle } : {}),
  },
  publisher: { "@id": i.publisherId },
  description: i.description,
  mainEntityOfPage: { "@type": "WebPage", "@id": i.url },
});

interface ProductInput {
  name: string;
  image: string | string[];
  description: string;
  sku?: string;
  brandName: string;
  url: string;
  price: string;
  priceCurrency: string;
  availability:
    | "InStock"
    | "OutOfStock"
    | "PreOrder"
    | "BackOrder"
    | "Discontinued";
  rating?: { value: string; count: string };
}

export const productSchema = (i: ProductInput) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: i.name,
  image: Array.isArray(i.image) ? i.image : [i.image],
  description: i.description,
  ...(i.sku ? { sku: i.sku } : {}),
  brand: { "@type": "Brand", name: i.brandName },
  offers: {
    "@type": "Offer",
    url: i.url,
    priceCurrency: i.priceCurrency,
    price: i.price,
    availability: `https://schema.org/${i.availability}`,
    itemCondition: "https://schema.org/NewCondition",
  },
  ...(i.rating
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: i.rating.value,
          reviewCount: i.rating.count,
        },
      }
    : {}),
});

interface SoftwareAppInput {
  name: string;
  applicationCategory: string; // "BusinessApplication", "ProductivityApplication", etc.
  operatingSystem?: string; // "Web", "iOS", "Android"
  description: string;
  price?: string;
  priceCurrency?: string;
  rating?: { value: string; count: string };
}

export const softwareApplicationSchema = (i: SoftwareAppInput) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: i.name,
  applicationCategory: i.applicationCategory,
  operatingSystem: i.operatingSystem ?? "Web",
  description: i.description,
  ...(i.price && i.priceCurrency
    ? {
        offers: {
          "@type": "Offer",
          price: i.price,
          priceCurrency: i.priceCurrency,
        },
      }
    : {}),
  ...(i.rating
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: i.rating.value,
          reviewCount: i.rating.count,
        },
      }
    : {}),
});

interface HowToInput {
  name: string;
  description: string;
  image?: string;
  totalTime?: string; // ISO 8601 duration "PT30M"
  steps: { name: string; text: string; image?: string }[];
  estimatedCost?: { currency: string; value: string };
}

export const howToSchema = (i: HowToInput) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: i.name,
  description: i.description,
  ...(i.image ? { image: i.image } : {}),
  ...(i.totalTime ? { totalTime: i.totalTime } : {}),
  ...(i.estimatedCost
    ? {
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: i.estimatedCost.currency,
          value: i.estimatedCost.value,
        },
      }
    : {}),
  step: i.steps.map((s, idx) => ({
    "@type": "HowToStep",
    position: idx + 1,
    name: s.name,
    text: s.text,
    ...(s.image ? { image: s.image } : {}),
  })),
});
