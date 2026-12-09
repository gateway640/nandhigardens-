import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { plantCategories } from "@/data/categories";
import type { PlantCategory } from "@/data/categories";
import type { PlantSpecies } from "@/data/species";
import type { CityCorridor } from "@/data/cities";
import type { HorticulturalGuide } from "@/data/guides";
import type { GardenServicePackage } from "@/data/pillars";

export function absoluteUrl(path = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${cleanPath === "/" ? "/" : cleanPath}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = siteConfig.images.ogDefault,
  imageAlt = `${siteConfig.brandName} — Wholesale Plant Nursery & Gardens`,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullImage = image.startsWith("http") ? image : absoluteUrl(image);
  const mergedKeywords = Array.from(
    new Set([...keywords, ...siteConfig.seo.primaryKeywords])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.brandName,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WholesaleStore", "GardenStore", "LocalBusiness"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.brandName,
        legalName: siteConfig.legalName,
        alternateName: [...siteConfig.alternateNames],
        url: `${siteConfig.url}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${siteConfig.url}/#logo`,
          url: absoluteUrl(siteConfig.images.logo),
          caption: `${siteConfig.brandName} Official Circular Emblem`,
        },
        image: [
          absoluteUrl(siteConfig.images.hero),
          absoluteUrl(siteConfig.images.entranceBoard),
          absoluteUrl("/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg"),
          absoluteUrl("/images/real/kadiam-all-india-truck-stacking.jpg"),
          absoluteUrl(siteConfig.images.logo),
        ],
        founder: siteConfig.founders.map((f) => ({
          "@type": "Person",
          name: f.name,
          jobTitle: f.role,
          image: absoluteUrl(f.image),
          telephone: f.phoneHref,
        })),
        telephone: siteConfig.contact.phoneHref,
        email: siteConfig.contact.email,
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, NEFT, RTGS, IMPS, Bank Transfer",
        foundingDate: String(siteConfig.foundedYear),
        foundingLocation: {
          "@type": "Place",
          name: `${siteConfig.location.locality}, ${siteConfig.location.region}`,
        },
        description: siteConfig.seo.defaultDescription,
        knowsAbout: [
          "Wholesale Plant Supply",
          "Landscape Architecture & Villa Gardens",
          "Avenue Shade Trees",
          "Architectural Tropical Palms",
          "Grafted Fruit Orchards",
          "Natural Lawn Grass Carpets",
          "Terrace & Balcony Gardening",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.location.streetAddress,
          addressLocality: siteConfig.location.locality,
          addressRegion: siteConfig.location.region,
          postalCode: siteConfig.location.postalCode,
          addressCountry: siteConfig.location.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.location.geo.latitude,
          longitude: siteConfig.location.geo.longitude,
        },
        hasMap: siteConfig.location.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...siteConfig.contact.openingHoursSchema.days],
            opens: siteConfig.contact.openingHoursSchema.opens,
            closes: siteConfig.contact.openingHoursSchema.closes,
          },
        ],
        areaServed: siteConfig.serviceAreas.map((area) => ({
          "@type": area === "India" ? "Country" : "Place",
          name: area,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Nandi Nursery & Gardens Plant & Landscaping Catalog",
          itemListElement: plantCategories.map((cat) => ({
            "@type": "OfferCatalog",
            name: cat.name,
            url: absoluteUrl(`/category/${cat.slug}`),
          })),
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phoneHref,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: [
              "English",
              "Telugu",
              "Hindi",
              "Tamil",
              "Kannada",
            ],
          },
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.secondaryPhoneHref,
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Telugu", "Hindi"],
          },
        ],
        sameAs: [...Object.values(siteConfig.social), siteConfig.location.mapsUrl],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: siteConfig.metrics.ratingValue,
          reviewCount: siteConfig.metrics.reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.brandName,
        alternateName: [...siteConfig.alternateNames],
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteConfig.url}/catalog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#navigation`,
        name: "Primary Navigation",
        itemListElement: [
          { "@type": "SiteNavigationElement", position: 1, name: "Plant Catalog", url: absoluteUrl("/catalog") },
          { "@type": "SiteNavigationElement", position: 2, name: "Locations & Nearest Nursery", url: absoluteUrl("/locations") },
          { "@type": "SiteNavigationElement", position: 3, name: "Garden Design & Landscaping", url: absoluteUrl("/landscaping-services") },
          { "@type": "SiteNavigationElement", position: 4, name: "Wholesale Price Matrix", url: absoluteUrl("/wholesale-price-list") },
          { "@type": "SiteNavigationElement", position: 5, name: "Pan-India Logistics", url: absoluteUrl("/logistics") },
          { "@type": "SiteNavigationElement", position: 6, name: "Horticultural Guides", url: absoluteUrl("/guides") },
          { "@type": "SiteNavigationElement", position: 7, name: "Contact Sourcing Desk", url: absoluteUrl("/contact") },
        ],
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildPlantFaqSchema(species: PlantSpecies) {
  return buildFaqSchema([
    {
      question: `How much sunlight and water does ${species.name} (${species.botanicalName}) need?`,
      answer: `${species.name} thrives in ${species.sunlight} exposure with ${species.waterNeed} watering. ${species.careInstructions}`,
    },
    {
      question: `What is the recommended planting spacing and size for ${species.name}?`,
      answer: `We supply ${species.name} at ${species.heightRange} in ${species.bagSizes.join(
        ", "
      )}. Recommended spacing: ${species.plantingSpacing}.`,
    },
    {
      question: `What is the wholesale and retail price range for ${species.name}?`,
      answer: `Direct farm-gate wholesale rates start from ₹${species.wholesalePriceMin} to ₹${species.wholesalePriceMax} (MOQ ${species.moq} units), with single home-garden packs starting from ₹${species.retailPriceMin}.`,
    },
  ]);
}

export function buildProductSchema(species: PlantSpecies) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(`/plants/${species.slug}`)}#product`,
    name: `${species.name} (${species.botanicalName})`,
    description: species.description,
    sku: species.id.toUpperCase(),
    category: species.categoryLabel,
    image: [
      absoluteUrl(species.image),
      absoluteUrl(siteConfig.images.logo),
    ],
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    manufacturer: {
      "@id": `${siteConfig.url}/#organization`,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: String(species.wholesalePriceMin),
      highPrice: String(species.wholesalePriceMax),
      priceValidUntil: "2027-12-31",
      offerCount: String(species.bagSizes.length),
      itemCondition: "https://schema.org/NewCondition",
      availability: species.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/plants/${species.slug}`),
      seller: {
        "@id": `${siteConfig.url}/#organization`,
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 3,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 2,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Botanical Name",
        value: species.botanicalName,
      },
      {
        "@type": "PropertyValue",
        name: "Sunlight Requirement",
        value: species.sunlight,
      },
      {
        "@type": "PropertyValue",
        name: "Water Requirement",
        value: species.waterNeed,
      },
      {
        "@type": "PropertyValue",
        name: "Height Range",
        value: species.heightRange,
      },
      {
        "@type": "PropertyValue",
        name: "Wholesale Minimum Order Quantity",
        value: `${species.moq} units`,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.metrics.ratingValue,
      reviewCount: "94",
      bestRating: "5",
    },
  };
}

export function buildCategoryCollectionSchema(
  category: PlantCategory,
  species: PlantSpecies[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(`/category/${category.slug}`)}#collection`,
    name: category.name,
    description: category.description,
    url: absoluteUrl(`/category/${category.slug}`),
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: species.length,
      itemListElement: species.map((sp, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: sp.name,
        url: absoluteUrl(`/plants/${sp.slug}`),
      })),
    },
  };
}

export function buildCityServiceSchema(city: CityCorridor) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Plant Nursery, Best Gardens & Landscaping Supply in ${city.cityName}, ${city.state}`,
        serviceType:
          "Wholesale Plant Supply, Home Garden Delivery & Landscaping Services",
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
        areaServed: [
          {
            "@type": "City",
            name: city.cityName,
            geo: {
              "@type": "GeoCoordinates",
              latitude: city.geo.latitude,
              longitude: city.geo.longitude,
            },
          },
          {
            "@type": "State",
            name: city.state,
          },
          ...city.localitiesServed.map((loc) => ({
            "@type": "Place",
            name: `${loc}, ${city.cityName}`,
          })),
        ],
        description: city.narrative,
        url: absoluteUrl(`/city/${city.slug}`),
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: absoluteUrl("/contact"),
          servicePhone: {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phoneHref,
            contactType: "sales",
          },
        },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [...siteConfig.contact.openingHoursSchema.days],
          opens: siteConfig.contact.openingHoursSchema.opens,
          closes: siteConfig.contact.openingHoursSchema.closes,
        },
      },
    ],
  };
}

export function buildServicesCatalogSchema(services: GardenServicePackage[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Turnkey Garden Design & Landscaping Services",
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    itemListElement: services.map((svc, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: svc.title,
        description: svc.subtitle,
      },
    })),
  };
}

export function buildGuideArticleSchema(guide: HorticulturalGuide) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDesc,
        image: absoluteUrl(guide.image),
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        author: {
          "@type": "Organization",
          name: guide.authorName,
        },
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": absoluteUrl(`/guides/${guide.slug}`),
        },
      },
      {
        "@type": "HowTo",
        name: guide.title,
        description: guide.subtitle,
        step: guide.howToSteps.map((step, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: step.title,
          text: step.detail,
        })),
      },
    ],
  };
}

export function buildVideoObjectSchema() {
  if (!siteConfig.videoTour.mp4Url && !siteConfig.videoTour.youtubeEmbedUrl) {
    return null;
  }
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: siteConfig.videoTour.title,
    description: siteConfig.videoTour.description,
    thumbnailUrl: [absoluteUrl(siteConfig.videoTour.posterImage)],
    uploadDate: siteConfig.videoTour.uploadDate,
    duration: siteConfig.videoTour.durationIso,
    contentUrl: siteConfig.videoTour.mp4Url
      ? absoluteUrl(siteConfig.videoTour.mp4Url)
      : undefined,
    embedUrl: siteConfig.videoTour.youtubeEmbedUrl || undefined,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildNurseryGallerySchema() {
  const photos = [
    siteConfig.images.entranceBoard,
    "/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg",
    "/images/real/kadiam-ficus-cloud-bonsai-specimens.jpg",
    "/images/real/kadiam-royal-palm-avenue-stock.jpg",
    "/images/real/kadiam-areca-palm-bulk-bags.jpg",
    "/images/real/kadiam-grafted-mango-fruiting-saplings.jpg",
    "/images/real/kadiam-fan-palm-livistona-stock.jpg",
    "/images/real/kadiam-all-india-truck-stacking.jpg",
  ];
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Nandi Nursery & Gardens — Kadiam Nursery & Dispatch Gallery",
    description:
      "Authentic field photographs from Veeravaram - Dulla Rd, Kadiam showing Ficus spiral bonsai, fruiting mango grafts, palms, and pan-India dispatch trucks.",
    url: absoluteUrl("/about"),
    creator: { "@id": `${siteConfig.url}/#organization` },
    associatedMedia: photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(p),
      url: absoluteUrl(p),
    })),
  };
}

export function buildHomeCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Nandi Nursery & Gardens Plant Divisions",
    numberOfItems: plantCategories.length,
    itemListElement: plantCategories.map((cat, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: cat.name,
      url: absoluteUrl(`/category/${cat.slug}`),
    })),
  };
}

export function buildCatalogCollectionSchema(speciesList: PlantSpecies[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Complete Botanical & Wholesale Plant Catalog",
    url: absoluteUrl("/catalog"),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: speciesList.length,
      itemListElement: speciesList.map((sp, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${sp.name} (${sp.botanicalName})`,
        url: absoluteUrl(`/plants/${sp.slug}`),
      })),
    },
  };
}

export function buildLocationsDirectorySchema(cities: CityCorridor[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Nearest Nursery Hubs & City Garden Delivery Across India",
    url: absoluteUrl("/locations"),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: cities.length,
      itemListElement: cities.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `Best Gardens & Plant Nursery in ${c.cityName}, ${c.state}`,
        url: absoluteUrl(`/city/${c.slug}`),
      })),
    },
  };
}

export function buildPriceCatalogSchema(speciesList: PlantSpecies[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "2026 Wholesale & Retail Nursery Price List",
    url: absoluteUrl("/wholesale-price-list"),
    itemListElement: speciesList.map((sp) => ({
      "@type": "Offer",
      name: sp.name,
      url: absoluteUrl(`/plants/${sp.slug}`),
      priceCurrency: "INR",
      price: String(sp.wholesalePriceMin),
      availability: "https://schema.org/InStock",
    })),
  };
}

export function buildCalculatorAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Bulk Plant & Container Freight Volumetric Modeler",
    url: absoluteUrl("/bulk-quote-calculator"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    provider: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function buildLogisticsServiceSchema(cities: CityCorridor[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pan-India Live Plant Container Freight & Transit",
    serviceType: "Agricultural Freight & Racked Plant Delivery",
    url: absoluteUrl("/logistics"),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: cities.map((c) => ({
      "@type": "City",
      name: c.cityName,
    })),
  };
}

export function buildGuidesIndexSchema(guides: HorticulturalGuide[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Horticultural Guides & Spec Manuals",
    url: absoluteUrl("/guides"),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: guides.length,
      itemListElement: guides.map((g, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: g.title,
        url: absoluteUrl(`/guides/${g.slug}`),
      })),
    },
  };
}

export function buildAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.brandName}`,
    url: absoluteUrl("/about"),
    mainEntity: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function buildContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.brandName}`,
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": `${siteConfig.url}/#organization` },
  };
}
