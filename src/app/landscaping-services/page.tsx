import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { gardenServices } from "@/data/pillars";
import { plantCategories } from "@/data/categories";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildServicesCatalogSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "Garden Design, Villa Landscaping & Terrace Setup Services | Nandi Nursery & Gardens",
  description:
    "Turnkey residential villa gardens, rooftop terrace sanctuaries, Korean Velvet lawn installation, automated drip irrigation & corporate biophilic landscaping by Nandi Nursery & Gardens.",
  path: "/landscaping-services",
  keywords: [
    "garden design services india",
    "villa landscaping turnkey",
    "terrace garden setup nursery",
    "natural lawn grass installation",
  ],
});

const gardenFaqs = [
  {
    question:
      "Do you design and build home gardens in Vizag, Vijayawada, and South India?",
    answer:
      "Yes! Our landscaping crews handle soil preparation, Korean Velvet or Bermuda turf installation, privacy bamboo, drip irrigation, and terrace gardening across Vizag, Vijayawada, Rajahmundry, Hyderabad, Bengaluru, and Chennai.",
  },
  {
    question: "How long does residential lawn and garden setup take?",
    answer:
      "Balcony and rooftop terrace installations finish in 2 to 5 days, while complete villa soil grading, lawn turf, palm placement, and automated drip lines finish in 7 to 21 days.",
  },
];

export default function LandscapingServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Garden design", path: "/landscaping-services" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildServicesCatalogSchema(gardenServices)} />
      <JsonLd data={buildFaqSchema(gardenFaqs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <p className="text-[13px] font-medium text-[#d9a02e]">
              Garden architecture &amp; execution
            </p>
            <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1]">
              Turnkey home gardens, villa lawns &amp; landscapes
            </h1>
            <p className="text-[#b8b4aa] text-[15px] leading-relaxed">
              Because we cultivate our own trees, flowering borders, lawn turf,
              and indoor greenery, Nandi Nursery &amp; Gardens designs and builds
              complete gardens without intermediary plant markups.
            </p>
            <div className="pt-2">
              <OpenQuoteButton
                label="Book site consultation"
                presetNote="Garden Design & Turnkey Landscaping Inquiry"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/12">
              <Image
                src="/images/luxury-garden-design-landscaping.jpg"
                alt="Landscaped villa garden and greenhouse by Nandi Nursery and Gardens"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gardenServices.map((svc) => (
              <div
                key={svc.slug}
                className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 flex flex-col justify-between h-full space-y-5"
              >
                <div className="space-y-3">
                  <span className="text-[12px] font-mono text-[#195e3d] block">
                    {svc.timeline}
                  </span>
                  <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
                    {svc.title}
                  </h2>
                  <p className="text-[13px] text-[#4c534a] leading-relaxed">
                    {svc.subtitle}
                  </p>
                  <div className="pt-3 border-t border-[#1f1b16]/8 space-y-2">
                    <span className="text-[12px] text-[#6c7469] block">
                      Ideal for: {svc.idealFor}
                    </span>
                    <ul className="space-y-2 text-[13px] text-[#1a1d19]">
                      {svc.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#195e3d] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <OpenQuoteButton
                  label="Inquire this package"
                  presetNote={`Inquiry for ${svc.title}`}
                  className="w-full h-10 px-4 rounded-lg bg-[#102119] hover:bg-[#195e3d] text-[#f2ede4] font-medium text-[13px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150"
                />
              </div>
            ))}
          </div>

          <div className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10">
            <h2 className="text-[22px] font-display font-medium text-[#1a1d19] mb-5">
              Botanical lines used in our designs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {plantCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="px-4 py-3 rounded-lg bg-[#f7f4ee] hover:bg-[#efe9df] border border-[#1f1b16]/10 flex items-center justify-between text-[13px] font-medium text-[#1a1d19] transition-colors duration-150"
                >
                  <span>{cat.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container narrow>
          <h2 className="text-[24px] sm:text-[28px] font-display font-medium text-[#1a1d19] mb-6 text-center">
            Garden landscaping FAQs
          </h2>
          <FaqAccordion items={gardenFaqs} />
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
