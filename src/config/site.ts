/**
 * Central Business, Brand, Contact & World-Class SEO Configuration
 * Edit this single file to update business details, phone/WhatsApp, address,
 * geo coordinates, domain canonical URL, and nursery video tour across every page,
 * JSON-LD structured data graph, XML sitemap, robots.txt, and llms.txt.
 */

export const siteConfig = {
  brandName: "Nandi Nursery & Gardens",
  legalName: "Nandi Nursery & Gardens — Wholesale & Retail Horticulture",
  /** Includes user's alternate spelling so search & AI engines index both seamlessly */
  alternateNames: [
    "Nandhi Nursery & Gardens",
    "Nandhi Nursery",
    "Nandi Plant Nursery",
    "Nandi Wholesale Nursery",
  ],
  tagline: "Wholesale Bulk Plants Supplier & Curated Home Gardens",
  /** Update this to your live production domain (no trailing slash) */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nandinursery.com",
  locale: "en_IN",
  language: "en-IN",
  foundedYear: 2012,

  /** Direct Contact & Sourcing Desk (Update with your live number & email) */
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneHref: "+919876543210",
    whatsappNumber: "919876543210",
    email: "hello@nandinursery.com",
    rfqEmail: "rfq@nandinursery.com",
    operatingHours: "Daily: 07:00 AM – 07:00 PM IST (Container Loading 24/7)",
    openingHoursSchema: {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "19:00",
    },
  },

  /** Headquarters & Nursery Yard Address (Update with your exact facility location) */
  location: {
    streetAddress: "Nursery Boulevard, Main Horticulture Corridor",
    locality: "Kadiyam / South India Growing Belt",
    region: "Andhra Pradesh & South India Network",
    postalCode: "533126",
    country: "IN",
    countryName: "India",
    geo: {
      latitude: 16.9174,
      longitude: 81.8344,
    },
    mapsUrl: "https://maps.google.com/?q=16.9174,81.8344",
  },

  /** Authority Credentials & Metrics */
  metrics: {
    acreage: "500+",
    acreageLabel: "Acres Cultivated",
    speciesCount: "150+",
    survivalRate: "98.4%",
    statesServed: "28",
    plantsDispatched: "15M+",
    ratingValue: "4.9",
    reviewCount: "1420",
  },

  /**
   * Nursery Video Tour Config
   * Drop an MP4 file at `public/videos/nursery-tour.mp4` OR set `youtubeEmbedUrl`
   * to automatically render a live embedded video player alongside the interactive tour!
   */
  videoTour: {
    title: "Nandi Nursery & Gardens — 500-Acre Growing Grounds & Dispatch Tour",
    description:
      "Walk through our field-hardened avenue tree avenues, shade-house flowering ornamentals, grafted fruit beds, and multi-tier racked container loading operations.",
    durationIso: "PT2M45S",
    uploadDate: "2026-10-15",
    mp4Url: "", // e.g. "/videos/nursery-tour.mp4"
    youtubeEmbedUrl: "", // e.g. "https://www.youtube.com/embed/YOUR_VIDEO_ID"
    posterImage: "/images/nandi-nursery-panoramic-grounds.jpg",
  },

  /** Primary Brand Media */
  images: {
    logo: "/images/nandi-nursery-gardens-logo.jpg",
    hero: "/images/nandi-nursery-panoramic-grounds.jpg",
    ogDefault: "/images/nandi-nursery-panoramic-grounds.jpg",
    animatedEmblem: "/images/nandi-plant-animated.svg",
  },

  /** Social & Verification Profiles */
  social: {
    instagram: "https://www.instagram.com/nandinurserygardens",
    youtube: "https://www.youtube.com/@nandinurserygardens",
    facebook: "https://www.facebook.com/nandinurserygardens",
    linkedin: "https://www.linkedin.com/company/nandi-nursery-gardens",
  },

  /** Optional Search Console Verification Meta Tokens */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },

  /** Global Default SEO Metadata */
  seo: {
    defaultTitle:
      "Nandi Nursery & Gardens | Wholesale Bulk Plants Supplier & Curated Garden Center India",
    titleTemplate: "%s | Nandi Nursery & Gardens",
    defaultDescription:
      "Nandi Nursery & Gardens (Nandhi Nursery) is India's premier wholesale bulk plants supplier & curated home garden center. Direct farm-gate avenue trees, exotic palms, flowering shrubs, grafted fruit plants, lawn turf & landscape design.",
    primaryKeywords: [
      "Nandi Nursery & Gardens",
      "Nandhi Nursery & Gardens",
      "Nandhi nursery",
      "wholesale plants supplier India",
      "bulk plants supplier",
      "wholesale plants seller in India",
      "landscape plants wholesale",
      "avenue shade trees bulk",
      "home garden plants nursery",
      "garden landscaping services",
      "natural lawn grass turf rolls",
      "grafted fruit plants nursery",
      "tropical palms wholesale India",
      "Kadiyam wholesale plant nursery",
    ],
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Nandi Nursery & Gardens, I would like to inquire about plants / request a quotation.";
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
