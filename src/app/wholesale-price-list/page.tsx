import React from "react";
import Link from "next/link";
import { plantSpeciesList } from "@/data/species";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "Wholesale Plants Price List (2026) & Home Garden Rate Card | Nandi Nursery",
  description:
    "Transparent 2026 wholesale plants rate card & MOQ tiers from Nandi Nursery & Gardens: avenue trees, tropical palms, grafted fruit saplings, shrubs & fresh lawn grass rolls.",
  path: "/wholesale-price-list",
  keywords: [
    "wholesale plants price list india 2026",
    "nursery plant wholesale rate card",
    "korean velvet grass price per sq ft",
    "avenue tree wholesale rate",
  ],
});

export default function WholesalePriceListPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Wholesale Price Matrix", path: "/wholesale-price-list" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold block">
            TRANSPARENT FARM-GATE RATE MATRIX • 2026
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            Wholesale Plants Rate Card &amp; Retail Pack Tiers
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Indicative farm-gate pricing across 24+ high-demand varieties. Final
            project quotations scale favorably with container-load volumes and
            consolidated shipping.
          </p>
          <div className="pt-2">
            <OpenQuoteButton label="Request Formal GST BOQ Quote" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0c1f17] text-stone-100 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-4 px-5">Plant / Species</th>
                  <th className="py-4 px-4">Division</th>
                  <th className="py-4 px-4">Height / Spec</th>
                  <th className="py-4 px-4">Bulk Rate (₹)</th>
                  <th className="py-4 px-4">Bulk MOQ</th>
                  <th className="py-4 px-4">Retail Garden (₹)</th>
                  <th className="py-4 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {plantSpeciesList.map((sp) => (
                  <tr
                    key={sp.id}
                    className="hover:bg-emerald-50/40 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <Link
                        href={`/plants/${sp.slug}`}
                        className="font-bold text-stone-950 hover:text-emerald-900 block"
                      >
                        {sp.name}
                      </Link>
                      <span className="text-[11px] font-mono italic text-stone-500">
                        {sp.botanicalName}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-stone-600">
                      <Link
                        href={`/category/${sp.category}`}
                        className="hover:underline"
                      >
                        {sp.categoryLabel}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-stone-700">
                      {sp.heightRange}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-950">
                      ₹{sp.wholesalePriceMin} – ₹{sp.wholesalePriceMax}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-stone-700">
                      {sp.moq}+
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-stone-700">
                      From ₹{sp.retailPriceMin}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        href={`/plants/${sp.slug}`}
                        className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-900 hover:text-white text-stone-900 font-bold text-xs transition-colors inline-block"
                      >
                        Spec Sheet
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
