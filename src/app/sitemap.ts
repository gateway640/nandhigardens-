import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { plantSpeciesList } from "@/data/species";
import { cityCorridors } from "@/data/cities";
import { horticulturalGuides } from "@/data/guides";
import { pillarPages } from "@/data/pillars";

function imgUrl(path: string): string {
  return path.startsWith("http") ? path : `${siteConfig.url}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-09");

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        imgUrl(siteConfig.images.hero),
        imgUrl(siteConfig.images.entranceBoard),
        imgUrl("/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg"),
        imgUrl("/images/real/kadiam-all-india-truck-stacking.jpg"),
        imgUrl(siteConfig.images.logo),
      ],
    },
    {
      url: `${siteConfig.url}/catalog`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/locations`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        imgUrl(siteConfig.images.entranceBoard),
        imgUrl("/images/nandi-nursery-panoramic-grounds.jpg"),
      ],
    },
    {
      url: `${siteConfig.url}/landscaping-services`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.92,
      images: [
        imgUrl("/images/luxury-garden-design-landscaping.jpg"),
        imgUrl("/images/rooftop-terrace-garden-sanctuary.jpg"),
      ],
    },
    {
      url: `${siteConfig.url}/wholesale-price-list`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [imgUrl("/images/real/kadiam-royal-palm-avenue-stock.jpg")],
    },
    {
      url: `${siteConfig.url}/bulk-quote-calculator`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/logistics`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        imgUrl("/images/real/kadiam-all-india-truck-stacking.jpg"),
        imgUrl("/images/real/kadiam-all-india-permit-carrier.jpg"),
        imgUrl("/images/real/kadiam-palm-truck-loading-crew.jpg"),
      ],
    },
    {
      url: `${siteConfig.url}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [imgUrl("/images/rooftop-terrace-garden-sanctuary.jpg")],
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.82,
      images: [
        imgUrl(siteConfig.images.entranceBoard),
        imgUrl("/images/real/founder-mogalapu-hari-chandra-prasad.jpg"),
        imgUrl("/images/real/founder-mogalapu-tharun-teja.jpg"),
        imgUrl(siteConfig.images.templeShrine),
        imgUrl(siteConfig.images.logo),
      ],
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        imgUrl(siteConfig.images.entranceBoard),
        imgUrl(siteConfig.images.templeShrine),
      ],
    },
    {
      url: `${siteConfig.url}/sitemap`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = pillarPages.map((p) => ({
    url: `${siteConfig.url}/${p.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.92,
    images: [
      imgUrl(
        p.slug.includes("home-garden")
          ? "/images/rooftop-terrace-garden-sanctuary.jpg"
          : p.slug.includes("best-gardens") || p.slug.includes("nearest")
          ? "/images/luxury-garden-design-landscaping.jpg"
          : siteConfig.images.hero
      ),
    ],
  }));

  const categoryRoutes: MetadataRoute.Sitemap = plantCategories.map((c) => ({
    url: `${siteConfig.url}/category/${c.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [imgUrl(c.image)],
  }));

  const speciesRoutes: MetadataRoute.Sitemap = plantSpeciesList.map((sp) => ({
    url: `${siteConfig.url}/plants/${sp.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
    images: [imgUrl(sp.image)],
  }));

  const cityRoutes: MetadataRoute.Sitemap = cityCorridors.map((city) => ({
    url: `${siteConfig.url}/city/${city.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: city.region === "Coastal AP" ? 0.94 : 0.88,
    images: [
      imgUrl(
        city.region === "Coastal AP"
          ? "/images/real/kadiam-all-india-truck-stacking.jpg"
          : "/images/nandi-nursery-panoramic-grounds.jpg"
      ),
    ],
  }));

  const guideRoutes: MetadataRoute.Sitemap = horticulturalGuides.map((g) => ({
    url: `${siteConfig.url}/guides/${g.slug}`,
    lastModified: new Date(g.updatedDate),
    changeFrequency: "monthly",
    priority: 0.82,
    images: [imgUrl(g.image)],
  }));

  return [
    ...coreRoutes,
    ...pillarRoutes,
    ...categoryRoutes,
    ...speciesRoutes,
    ...cityRoutes,
    ...guideRoutes,
  ];
}
