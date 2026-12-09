import React from "react";
import Link from "next/link";
import { plantCategories } from "@/data/categories";
import { plantSpeciesList } from "@/data/species";
import { cityCorridors } from "@/data/cities";
import { horticulturalGuides } from "@/data/guides";
import { pillarPages } from "@/data/pillars";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Complete Horticultural HTML Sitemap & SEO Index | Nandi Nursery & Gardens",
  description:
    "Full HTML crawl index of Nandi Nursery & Gardens: core procurement hubs, 8 plant divisions, 24+ indexed botanical species, 10 pan-India delivery corridors, and care guides.",
  path: "/sitemap",
});

export default function HtmlSitemapPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "HTML Sitemap", path: "/sitemap" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white">
            Complete Horticultural Sitemap &amp; Index
          </h1>
          <p className="text-stone-300 text-sm mt-2">
            Direct crawlable index across every botanical division, plant
            species, regional supply corridor, and field guide.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <section className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
            <h2 className="text-lg font-bold font-display text-stone-950 border-b border-stone-100 pb-2">
              Core Pages &amp; SEO Pillars
            </h2>
            <ul className="space-y-2 text-xs font-medium text-emerald-950">
              <li>
                <Link href="/" className="hover:underline">
                  Home — Nandi Nursery &amp; Gardens
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:underline">
                  Complete Botanical Catalog
                </Link>
              </li>
              <li>
                <Link href="/wholesale-price-list" className="hover:underline">
                  Wholesale &amp; Retail Rate Card
                </Link>
              </li>
              <li>
                <Link href="/bulk-quote-calculator" className="hover:underline">
                  Freight &amp; Truckload Calculator
                </Link>
              </li>
              <li>
                <Link href="/landscaping-services" className="hover:underline">
                  Turnkey Garden &amp; Landscaping Services
                </Link>
              </li>
              <li>
                <Link href="/logistics" className="hover:underline">
                  Pan-India Container Logistics
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline">
                  About Nursery &amp; Video Tour
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact Sourcing Desk
                </Link>
              </li>
              {pillarPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:underline">
                    {p.h1} {p.h1Accent}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
            <h2 className="text-lg font-bold font-display text-stone-950 border-b border-stone-100 pb-2">
              Botanical Divisions ({plantCategories.length})
            </h2>
            <ul className="space-y-2 text-xs font-medium text-emerald-950">
              {plantCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="hover:underline">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
            <h2 className="text-lg font-bold font-display text-stone-950 border-b border-stone-100 pb-2">
              Regional Delivery Hubs ({cityCorridors.length})
            </h2>
            <ul className="space-y-2 text-xs font-medium text-emerald-950">
              {cityCorridors.map((city) => (
                <li key={city.slug}>
                  <Link href={`/city/${city.slug}`} className="hover:underline">
                    Wholesale &amp; Garden Plants in {city.cityName},{" "}
                    {city.state}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
          <h2 className="text-lg font-bold font-display text-stone-950 border-b border-stone-100 pb-2">
            All Indexed Plant Species ({plantSpeciesList.length})
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-medium text-emerald-950">
            {plantSpeciesList.map((sp) => (
              <li key={sp.slug}>
                <Link href={`/plants/${sp.slug}`} className="hover:underline">
                  {sp.name}{" "}
                  <span className="text-stone-400 italic font-mono">
                    ({sp.botanicalName})
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
          <h2 className="text-lg font-bold font-display text-stone-950 border-b border-stone-100 pb-2">
            Horticultural Guides &amp; Manuals ({horticulturalGuides.length})
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-medium text-emerald-950">
            {horticulturalGuides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="hover:underline">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
