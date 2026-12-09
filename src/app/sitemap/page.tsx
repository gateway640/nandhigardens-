import React from "react";
import Link from "next/link";
import { plantCategories } from "@/data/categories";
import { plantSpeciesList } from "@/data/species";
import { cityCorridors } from "@/data/cities";
import { horticulturalGuides } from "@/data/guides";
import { pillarPages } from "@/data/pillars";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createPageMetadata({
  title:
    "Complete Horticultural HTML Sitemap & SEO Index | Nandi Nursery & Gardens",
  description:
    "Full HTML crawl index of Nandi Nursery & Gardens: core procurement hubs, 8 plant divisions, 29 indexed botanical species, 10 pan-India delivery corridors, and care guides.",
  path: "/sitemap",
});

export default function HtmlSitemapPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Sitemap", path: "/sitemap" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-3">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4]">
            Horticultural sitemap &amp; index
          </h1>
          <p className="text-[#b8b4aa] text-[15px]">
            Direct index across all botanical divisions, plant species, regional
            corridors, and field guides.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <section className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3">
              <h2 className="text-[18px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-2">
                Core pages &amp; pillars
              </h2>
              <ul className="space-y-2 text-[13px] text-[#195e3d]">
                <li>
                  <Link href="/" className="hover:underline">
                    Home — Nandi Nursery &amp; Gardens
                  </Link>
                </li>
                <li>
                  <Link href="/catalog" className="hover:underline">
                    Complete botanical catalog
                  </Link>
                </li>
                <li>
                  <Link href="/locations" className="hover:underline">
                    Nearest nursery &amp; city hubs
                  </Link>
                </li>
                <li>
                  <Link href="/wholesale-price-list" className="hover:underline">
                    Wholesale &amp; retail rate card
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bulk-quote-calculator"
                    className="hover:underline"
                  >
                    Freight &amp; truckload calculator
                  </Link>
                </li>
                <li>
                  <Link href="/landscaping-services" className="hover:underline">
                    Turnkey garden &amp; landscaping
                  </Link>
                </li>
                <li>
                  <Link href="/logistics" className="hover:underline">
                    Pan-India container logistics
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">
                    About nursery &amp; video tour
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact sourcing desk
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

            <section className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3">
              <h2 className="text-[18px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-2">
                Botanical divisions ({plantCategories.length})
              </h2>
              <ul className="space-y-2 text-[13px] text-[#195e3d]">
                {plantCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/category/${cat.slug}`} className="hover:underline">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3">
              <h2 className="text-[18px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-2">
                Regional delivery hubs ({cityCorridors.length})
              </h2>
              <ul className="space-y-2 text-[13px] text-[#195e3d]">
                {cityCorridors.map((city) => (
                  <li key={city.slug}>
                    <Link href={`/city/${city.slug}`} className="hover:underline">
                      {city.cityName}, {city.state}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-4">
            <h2 className="text-[18px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-2">
              Indexed plant species ({plantSpeciesList.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[13px] text-[#195e3d]">
              {plantSpeciesList.map((sp) => (
                <li key={sp.slug}>
                  <Link href={`/plants/${sp.slug}`} className="hover:underline">
                    {sp.name}{" "}
                    <span className="text-[#6c7469] font-mono text-[12px]">
                      ({sp.botanicalName})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-4">
            <h2 className="text-[18px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-2">
              Horticultural guides ({horticulturalGuides.length})
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[13px] text-[#195e3d]">
              {horticulturalGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="hover:underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </section>
    </div>
  );
}
