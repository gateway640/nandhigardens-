import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { PlantCategory } from "@/data/categories";
import type { PlantSpecies } from "@/data/species";
import type { CityCorridor } from "@/data/cities";
import type { HorticulturalGuide } from "@/data/guides";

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
          absoluteUrl(siteConfig.images.logo),
        ],
        telephone: siteConfig.contact.phoneHref,
        email: siteConfig.contact.email,
        priceRange: "₹₹",
        foundingDate: String(siteConfig.foundedYear),
        description: siteConfig.seo.defaultDescription,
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
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phoneHref,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Telugu", "Tamil", "Kannada"],
          },
        ],
        sameAs: Object.values(siteConfig.social),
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

export function buildProductSchema(species: PlantSpecies) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(`/plants/${species.slug}`)}#product`,
    name: `${species.name} (${species.botanicalName})`,
    description: species.description,
    sku: species.id.toUpperCase(),
    category: species.categoryLabel,
    image: absoluteUrl(species.image),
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
      offerCount: String(species.bagSizes.length),
      availability: species.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/plants/${species.slug}`),
      seller: {
        "@id": `${siteConfig.url}/#organization`,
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
    "@type": "Service",
    name: `Wholesale & Landscape Plant Supply in ${city.cityName}, ${city.state}`,
    serviceType: "Wholesale Nursery Plant Supply & Landscape Delivery",
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: city.cityName,
      },
      {
        "@type": "State",
        name: city.state,
      },
    ],
    description: city.narrative,
    url: absoluteUrl(`/city/${city.slug}`),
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
      : absoluteUrl("/about"),
    embedUrl: siteConfig.videoTour.youtubeEmbedUrl || absoluteUrl("/about"),
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}
