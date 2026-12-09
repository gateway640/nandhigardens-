import React from "react";
import Image from "next/image";
import { CheckCircle2, Sprout } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildVideoObjectSchema,
  buildAboutPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    { name: "About", path: "/about" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildVideoObjectSchema()} />
      <JsonLd data={buildAboutPageSchema()} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <p className="text-[13px] font-medium text-[#d9a02e] tabular-nums">
              Established {siteConfig.foundedYear} • Nursery &amp; gardens
            </p>
            <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1]">
              Rooted in botanical tradition, built for India&apos;s landscapes
            </h1>
            <p className="text-[#b8b4aa] text-[15px] leading-relaxed">
              {siteConfig.brandName} (also searched as Nandhi Nursery &amp;
              Gardens) combines open-field alluvial agronomy with structured
              horticultural grading for highway contractors, landscape
              architects, and homeowners.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-52 h-52 rounded-full overflow-hidden border border-white/15 bg-white">
              <Image
                src={siteConfig.images.logo}
                alt="Nandi Nursery and Gardens Official Seal"
                fill
                priority
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <VideoTourShowcase />

      <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mother-orchard grafting",
                body: "Every mango, guava, citrus, and coconut sapling comes from indexed high-yield mother blocks for true fruit quality and early fruiting.",
              },
              {
                title: "Alluvial root integrity",
                body: "Cultivated in balanced pH 6.5–7.2 alluvial loam rather than loose dust—producing cohesive root balls that establish swiftly.",
              },
              {
                title: "Wholesale & retail parity",
                body: "Whether loading 32-foot highway containers or curating 15 balcony pots, every client receives botanical labeling and clear aftercare.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#f7f4ee] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3"
              >
                <Sprout className="w-5 h-5 text-[#195e3d]" strokeWidth={1.5} />
                <h2 className="text-[19px] font-display font-medium text-[#1a1d19]">
                  {pillar.title}
                </h2>
                <p className="text-[13px] text-[#4c534a] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#f7f4ee] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                Operational quality standards
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#4c534a]">
                {[
                  "Botanical species tagging and trunk caliper grading before dispatch",
                  "Organic neem cake, seaweed extract, and hydrogel root conditioning",
                  "GST invoicing, portal E-Way bills, and phytosanitary permits",
                  "Dedicated villa lawn, terrace setup, and corporate greenery teams",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#1f1b16]/10">
              <Image
                src="/images/flowering-shrubs-fruit-nursery-shadehouse.jpg"
                alt="Inside Nandi Nursery flowering shadehouse"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
