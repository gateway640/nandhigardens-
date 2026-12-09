import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { plantSpeciesList } from "@/data/species";
import { plantCategories } from "@/data/categories";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildCatalogCollectionSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SpeciesExplorer } from "@/components/sections/SpeciesExplorer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title: "Wholesale & Home Garden Plant Catalog | Botanical Varieties",
  description:
    "Browse the complete plant species catalog at Nandi Nursery & Gardens: avenue shade trees, exotic palms, grafted fruit saplings, flowering shrubs, fresh lawn grass rolls & indoor air-purifying flora.",
  path: "/catalog",
  keywords: [
    "plant catalog wholesale india",
    "nursery plant price list",
    "botanical species index",
  ],
});

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const resolved = await searchParams;
  const initialQuery = resolved.q || "";
  const initialCategory = resolved.category || "all";

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Catalog", path: "/catalog" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCatalogCollectionSchema(plantSpeciesList)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            {siteConfig.brandName} field register
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1] max-w-4xl">
            Complete commercial &amp; home garden catalog
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Inspect verified heights, bag dimensions, direct farm-gate wholesale
            rates, retail availability, and 17-foot container payloads across{" "}
            {plantCategories.length} divisions and {plantSpeciesList.length}+
            indexed species.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {plantCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="px-3 py-1.5 rounded-lg bg-[#162b20] hover:bg-[#1e372a] border border-white/10 text-[13px] text-[#f2ede4] transition-colors duration-150"
              >
                {c.shortTitle}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <SpeciesExplorer
        initialCategory={initialCategory}
        initialQuery={initialQuery}
        compactHeader
      />

      <FinalCtaBanner />
    </div>
  );
}
