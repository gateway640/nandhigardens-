import React from "react";
import Image from "next/image";
import { Award, CheckCircle2, Sprout } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildVideoObjectSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { VideoTourShowcase } from "@/components/sections/VideoTourShowcase";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "About Nandi Nursery & Gardens (Nandhi Nursery) | 500+ Acres Horticulture Legacy",
  description:
    "Discover Nandi Nursery & Gardens: our heritage emblem, 500+ acres of alluvial cultivation, shade-house acclimatization, grafted mother orchards & pan-India logistics.",
  path: "/about",
  keywords: [
    "about nandi nursery and gardens",
    "nandhi nursery heritage",
    "horticulture farm india",
  ],
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About & Nursery Tour", path: "/about" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildVideoObjectSchema()} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
              <Award className="w-4 h-4" />
              <span>ESTABLISHED {siteConfig.foundedYear} • HYBRID NURSERY &amp; GARDENS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white leading-tight">
              Rooted in Botanical Tradition. Built for India&apos;s Landscapes.
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {siteConfig.brandName} (frequently searched as{" "}
              <strong className="text-white">Nandhi Nursery &amp; Gardens</strong>
              ) unites traditional alluvial agronomy with modern horticultural
              standards—serving both high-volume NHAI/commercial contractors and
              passionate homeowners creating lush green sanctuaries.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-amber-300/60 shadow-2xl bg-white">
              <Image
                src={siteConfig.images.logo}
                alt="Nandi Nursery and Gardens Official Seal Emblem"
                fill
                priority
                sizes="256px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Tour & Showcase */}
      <VideoTourShowcase />

      {/* Operational Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Mother-Orchard Grafting Authenticity",
              body: "Every mango, guava, citrus, and coconut sapling is propagated from indexed high-yield mother trees—guaranteeing true fruit sweetness and rapid early bearing.",
            },
            {
              title: "Alluvial Loam Root Integrity",
              body: "Cultivated in balanced pH 6.5–7.2 alluvial soils rather than loose dust—producing cohesive root balls that arrive moist and establish rapidly.",
            },
            {
              title: "Transparent Wholesale & Retail Care",
              body: "Whether loading 32-foot multi-axle highway tree containers or curating 15 balcony plants, every buyer receives honest botanical guidance and aftercare.",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs space-y-3"
            >
              <Sprout className="w-6 h-6 text-emerald-800" />
              <h2 className="text-xl font-bold font-display text-stone-950">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold font-display text-stone-950">
              Our Operational Quality Standards
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              {[
                "100% botanical species tagging and caliper grading before dispatch",
                "Organic neem cake, seaweed extract & hydrogel root conditioning",
                "GST tax invoicing, portal E-Way bills & phytosanitary clearance",
                "Dedicated villa lawn, terrace setup & corporate greenery teams",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-stone-200">
            <Image
              src="/images/flowering-shrubs-fruit-nursery-shadehouse.jpg"
              alt="Inside Nandi Nursery and Gardens flowering shadehouse"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
