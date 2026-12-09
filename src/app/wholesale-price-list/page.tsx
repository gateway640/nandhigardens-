import React from "react";
import Link from "next/link";
import { plantSpeciesList } from "@/data/species";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    { name: "Price card", path: "/wholesale-price-list" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            2026 farm-gate rate card
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Wholesale rates &amp; retail garden tiers
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Indicative ex-nursery pricing across our indexed botanical lines.
            Container-load tenders qualify for tiered volume reductions.
          </p>
          <div className="pt-2">
            <OpenQuoteButton label="Request formal GST quote" />
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container>
          <div className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px] tabular-nums">
                <thead>
                  <tr className="bg-[#102119] text-[#f2ede4] text-[12px] font-medium">
                    <th className="py-3.5 px-5">Plant / species</th>
                    <th className="py-3.5 px-4">Division</th>
                    <th className="py-3.5 px-4">Height range</th>
                    <th className="py-3.5 px-4 text-right">Bulk rate (₹)</th>
                    <th className="py-3.5 px-4 text-right">MOQ</th>
                    <th className="py-3.5 px-4 text-right">Retail (₹)</th>
                    <th className="py-3.5 px-5 text-right">Spec</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1f1b16]/8">
                  {plantSpeciesList.map((sp) => (
                    <tr
                      key={sp.id}
                      className="hover:bg-[#efe9df]/50 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-5">
                        <Link
                          href={`/plants/${sp.slug}`}
                          className="font-medium text-[#1a1d19] hover:text-[#195e3d] block"
                        >
                          {sp.name}
                        </Link>
                        <span className="text-[12px] font-mono text-[#6c7469]">
                          {sp.botanicalName}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#4c534a]">
                        <Link
                          href={`/category/${sp.category}`}
                          className="hover:underline"
                        >
                          {sp.categoryLabel}
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#4c534a]">
                        {sp.heightRange}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-right font-medium text-[#1a1d19]">
                        ₹{sp.wholesalePriceMin}–₹{sp.wholesalePriceMax}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-right text-[#4c534a]">
                        {sp.moq}+
                      </td>
                      <td className="py-3.5 px-4 font-mono text-right text-[#4c534a]">
                        ₹{sp.retailPriceMin}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <Link
                          href={`/plants/${sp.slug}`}
                          className="h-8 px-3 rounded-md bg-[#efe9df] hover:bg-[#102119] hover:text-[#f2ede4] text-[#1a1d19] font-medium text-[12px] inline-flex items-center transition-colors duration-150"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
