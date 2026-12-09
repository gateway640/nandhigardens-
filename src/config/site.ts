/**
 * Central Business, Brand, Contact & World-Class SEO Configuration
 * Update NEXT_PUBLIC_SITE_URL in .env.local (or below) before production deployment.
 */

const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nandinurserygardens.com";
const normalizedUrl = rawUrl.replace(/\/+$/, "");

export const siteConfig = {
  brandName: "Nandi Nursery & Gardens",
  legalName: "Nandi Nursery & Gardens — Wholesale & Curated Horticulture",
  /** Alternate brand spellings so search & AI crawlers connect every variation */
  alternateNames: [
    "Nandhi Nursery & Gardens",
    "Nandhi Nursery",
    "Nandi Plant Nursery",
    "Nandi Gardens",
    "Nandi Wholesale Nursery",
  ],
  tagline: "Wholesale Plant Nursery, Living Gardens & Landscape Design",
  url: normalizedUrl,
  locale: "en_IN",
  language: "en-IN",
  foundedYear: 2012,

  /** Nursery Founders & Leadership */
  founders: [
    {
      name: "Mogalapu Hari Chandra Prasad",
      role: "Founder & Chief Horticulturist",
      image: "/images/real/founder-mogalapu-hari-chandra-prasad.jpg",
      phone: "+91 95054 54679",
      phoneHref: "+919505454679",
    },
    {
      name: "Mogalapu Tharun Teja",
      role: "Co-Founder & Dispatch Operations",
      image: "/images/real/founder-mogalapu-tharun-teja.jpg",
      phone: "+91 99125 75511",
      phoneHref: "+919912575511",
      email: "tharun2493415@gmail.com",
    },
  ],

  /** Direct Contact & Sourcing Desk */
  contact: {
    phoneDisplay: "+91 95054 54679",
    phoneHref: "+919505454679",
    secondaryPhoneDisplay: "+91 99125 75511",
    secondaryPhoneHref: "+919912575511",
    whatsappNumber: "919505454679",
    email: "Nandinurserygardens@gmail.com",
    rfqEmail: "tharun2493415@gmail.com",
    operatingHours: "Daily: 07:00 AM – 07:00 PM IST (Dispatch 24/7)",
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

  /** Headquarters & Primary Growing Corridor */
  location: {
    streetAddress: "Veeravaram - Dulla Rd, near NandinaBabu Temple",
    locality: "Kadiam, Rajamahendravaram",
    region: "Andhra Pradesh",
    postalCode: "533126",
    country: "IN",
    countryName: "India",
    geo: {
      latitude: 16.8767,
      longitude: 81.8295,
    },
    mapsUrl: "https://share.google/r1NXd4jybayPZUoiV",
  },

  /** Priority Local & National Areas Served (feeds Schema.org LocalBusiness & GardenStore) */
  serviceAreas: [
    "Visakhapatnam (Vizag)",
    "Vijayawada",
    "Rajahmundry",
    "Kadiyam",
    "Kakinada",
    "Guntur",
    "Amaravati",
    "Tirupati",
    "Nellore",
    "Hyderabad",
    "Warangal",
    "Bengaluru",
    "Chennai",
    "Coimbatore",
    "Kochi",
    "Mumbai",
    "Pune",
    "Delhi NCR",
    "Kolkata",
    "Ahmedabad",
    "Andhra Pradesh",
    "Telangana",
    "Tamil Nadu",
    "Karnataka",
    "India",
  ],

  /** Authority Metrics */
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

  /** Nursery Video Tour Config */
  videoTour: {
    title: "Nandi Nursery & Gardens — Growing Grounds & Garden Showcase",
    description:
      "Visual walkthrough of field-hardened avenue trees, architectural palms, flowering ornamentals, grafted fruit orchards, and villa lawn turf.",
    durationIso: "PT2M45S",
    uploadDate: "2026-10-15",
    mp4Url: "",
    youtubeEmbedUrl: "",
    posterImage: "/images/nandi-nursery-panoramic-grounds.jpg",
  },

  /** Brand Media */
  images: {
    logo: "/images/nandi-nursery-gardens-logo.jpg",
    hero: "/images/nandi-nursery-panoramic-grounds.jpg",
    ogDefault: "/images/nandi-nursery-panoramic-grounds.jpg",
    animatedEmblem: "/images/nandi-plant-animated.svg",
    entranceBoard: "/images/real/nandi-nursery-kadiam-entrance-board.jpg",
    templeShrine: "/images/real/nandi-nursery-nandinababu-temple-shrine.jpg",
  },

  /** Social Profiles */
  social: {
    instagram: "https://www.instagram.com/nandinurserygardens",
    youtube: "https://www.youtube.com/@nandinurserygardens",
    facebook: "https://www.facebook.com/nandinurserygardens",
    linkedin: "https://www.linkedin.com/company/nandi-nursery-gardens",
  },

  /** Search Console / Bing Verification */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },

  /** Global Default SEO Metadata */
  seo: {
    defaultTitle:
      "Nandi Nursery & Gardens | Best Plant Nursery, Gardens & Wholesale Plants India",
    titleTemplate: "%s | Nandi Nursery & Gardens",
    defaultDescription:
      "Nandi Nursery & Gardens (Nandhi Nursery) — India's trusted plant nursery & garden center serving Vizag, Vijayawada, Rajahmundry, Hyderabad, Bengaluru, Chennai & all 28 states. Best gardens, wholesale avenue trees, palms, fruit grafts, lawn turf & turnkey landscaping.",
    primaryKeywords: [
      "Nandi Nursery and Gardens",
      "Nandhi Nursery and Gardens",
      "Nandhi nursery",
      "best gardens in vizag",
      "best gardens in vijayawada",
      "plant nursery near me",
      "nearest plant nursery and gardens",
      "plant nursery in visakhapatnam",
      "plant nursery in vijayawada",
      "wholesale plants supplier India",
      "bulk plants supplier",
      "home garden plants nursery",
      "garden landscaping services",
      "natural lawn grass turf rolls",
      "kadiyam wholesale nursery",
    ],
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Nandi Nursery & Gardens, I would like to inquire about plants or garden landscaping.";
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
