import React from "react";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BulkQuoteCalculator } from "@/components/sections/BulkQuoteCalculator";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title: "Bulk Plant Quote & Container Freight Volumetric Calculator",
  description:
    "Calculate multi-axle racked truckload capacity (17ft, 22ft, 32ft), farm-gate plant baseline costs, and interstate freight estimates across India with Nandi Nursery & Gardens.",
  path: "/bulk-quote-calculator",
  keywords: [
    "bulk plant freight calculator",
    "nursery container truck capacity",
    "wholesale plants quote estimator",
  ],
});

export default function BulkQuoteCalculatorPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Freight & Quote Calculator", path: "/bulk-quote-calculator" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold block mb-2">
            VOLUMETRIC LOGISTICS MODELER
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            Interactive Bulk Plant &amp; Truckload Cost Estimator
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Plan container dimensions, tree counts, turf sq. ft., and highway
            freight budgets in real time before issuing your project tender or
            PO.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <BulkQuoteCalculator />
      </section>

      <FinalCtaBanner />
    </div>
  );
}
