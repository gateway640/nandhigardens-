import React from "react";
import { siteConfig } from "@/config/site";
import { plantSpeciesList } from "@/data/species";
import { plantCategories } from "@/data/categories";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SpeciesExplorer } from "@/components/sections/SpeciesExplorer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Wholesale & Home Garden Plant Catalog | 24+ Botanical Varieties",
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
    { name: "Plant Catalog", path: "/catalog" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-2">
            {siteConfig.brandName} • FIELD SPECIES REGISTER
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white leading-tight max-w-4xl">
            Complete Commercial &amp; Garden Plant Catalog
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Explore verified heights, bag dimensions, direct farm-gate wholesale
            pricing, retail garden availability, and 17-foot container payloads
            across {plantCategories.length} specialized divisions and{" "}
            {plantSpeciesList.length}+ indexed botanical species.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {plantCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800/70 text-xs text-emerald-200 font-medium transition-colors"
              >
                {c.shortTitle}
              </Link>
            ))}
          </div>
        </div>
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
