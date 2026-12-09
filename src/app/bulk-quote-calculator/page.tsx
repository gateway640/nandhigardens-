import React from "react";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildCalculatorAppSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    { name: "Freight calculator", path: "/bulk-quote-calculator" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCalculatorAppSchema()} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            Volumetric logistics modeler
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Bulk plant &amp; truckload freight estimator
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Model multi-tier container dimensions, sapling counts, turf area,
            and highway freight budgets before issuing project tenders.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container>
          <BulkQuoteCalculator />
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
