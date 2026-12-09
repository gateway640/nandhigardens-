import React from "react";
import { siteConfig } from "@/config/site";
import { cityCorridors } from "@/data/cities";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildLocationsDirectorySchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LocationsFinder } from "@/components/sections/LocationsFinder";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "Nearest Plant Nursery & Delivery Cities | Vizag, Vijayawada & Pan-India Hubs",
  description:
    "Find the nearest Nandi Nursery & Gardens delivery hub across Vizag (Visakhapatnam), Vijayawada, Rajahmundry, Kakinada, Guntur, Tirupati, Hyderabad, Bengaluru, Chennai & 28 states.",
  path: "/locations",
  keywords: [
    "nearest plant nursery",
    "best gardens in vizag",
    "best gardens in vijayawada",
    "plant nursery near me",
    "andhra pradesh plant nursery",
  ],
});

const locationFaqs = [
  {
    question:
      "How fast do plants reach Visakhapatnam (Vizag) and Vijayawada?",
    answer:
      "Direct NH-16 vans and racked trucks arrive in Vijayawada in 3–4 hours and Visakhapatnam (Vizag) in 3.5–4.5 hours, serving MVP Colony, Rushikonda, Madhurawada, Benz Circle, Poranki, and Tadepalli same-day.",
  },
  {
    question:
      "Can homeowners order garden plants without big commercial minimums?",
    answer:
      "Yes! Alongside bulk container drops for highways and townships, we deliver residential lawn carpets, terrace fruit grafts, flowering beds, and indoor plants directly to homes.",
  },
];

export default function LocationsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildLocationsDirectorySchema(cityCorridors)} />
      <JsonLd data={buildFaqSchema(locationFaqs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-14 sm:py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e] tabular-nums">
            {cityCorridors.length} city hubs • {siteConfig.metrics.statesServed}{" "}
            states covered
          </p>
          <h1 className="text-[30px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Nearest nursery hubs &amp; city garden delivery
          </h1>
          <p className="text-[#b8b4aa] text-[14px] sm:text-[15px] max-w-2xl leading-relaxed">
            Same-day delivery across Vizag, Vijayawada, Kakinada, Rajahmundry,
            and Guntur, plus overnight racked transport to Hyderabad,
            Bengaluru, Chennai, Mumbai, and Delhi NCR.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16 bg-[#f7f4ee]">
        <Container>
          <LocationsFinder />
        </Container>
      </section>

      <section className="py-14 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container narrow>
          <h2 className="text-[24px] sm:text-[28px] font-display font-medium text-[#1a1d19] mb-6 text-center">
            Local delivery questions
          </h2>
          <FaqAccordion items={locationFaqs} />
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
