import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { horticulturalGuides } from "@/data/guides";
import { globalProcurementFaqs } from "@/data/pillars";
import {
  createPageMetadata,
  buildFaqSchema,
  buildVideoObjectSchema,
  buildNurseryGallerySchema,
  buildHomeCollectionSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { VideoTourShowcase } from "@/components/sections/VideoTourShowcase";
import { SpeciesExplorer } from "@/components/sections/SpeciesExplorer";
import { BulkQuoteCalculator } from "@/components/sections/BulkQuoteCalculator";
import { CityCorridorExplorer } from "@/components/sections/CityCorridorExplorer";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "Nandi Nursery & Gardens | Wholesale Bulk Plants Supplier & Curated Garden Center India",
  description:
    "Nandi Nursery & Gardens (Nandhi Nursery) is India's premier wholesale bulk plants supplier & home garden center. Avenue trees, exotic palms, grafted fruit saplings, flowering shrubs, fresh lawn turf & garden design nationwide.",
  path: "/",
  keywords: [
    "Nandi Nursery and Gardens",
    "Nandhi Nursery and Gardens",
    "wholesale plants supplier India",
    "bulk plants supplier",
    "home garden plants nursery",
    "avenue trees wholesale",
  ],
});

const visualLandscapes = [
  {
    title: "Luxury villa lawns",
    timeline: "7 – 21 days",
    image: "/images/luxury-garden-design-landscaping.jpg",
    href: "/landscaping-services",
  },
  {
    title: "Rooftop & balcony gardens",
    timeline: "2 – 5 days",
    image: "/images/rooftop-terrace-garden-sanctuary.jpg",
    href: "/landscaping-services",
  },
  {
    title: "Corporate biophilic spaces",
    timeline: "3 – 14 days",
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    href: "/landscaping-services",
  },
];

const realYardPhotos = [
  {
    title: "Kadiam nursery gate",
    caption: "Veeravaram - Dulla Rd",
    image: "/images/real/nandi-nursery-kadiam-entrance-board.jpg",
    alt: "Nandi Nursery and Gardens teal signboard entrance in Kadiam",
    href: "/contact",
  },
  {
    title: "Ficus spiral & cloud bonsai",
    caption: "Sculpted specimens",
    image: "/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg",
    alt: "Sculpted Ficus microcarpa spiral bonsai trees at Nandi Nursery",
    href: "/plants/ficus-microcarpa-bonsai-cloud-topiary",
  },
  {
    title: "Table & fan palms",
    caption: "Shaded nursery blocks",
    image: "/images/real/kadiam-fan-palm-livistona-stock.jpg",
    alt: "Livistona and Licuala fan palms in grow bags under palm shade",
    href: "/plants/licuala-grandis-table-fan-palm",
  },
  {
    title: "All-India loading bay",
    caption: "Pan-India dispatch",
    image: "/images/real/kadiam-all-india-truck-stacking.jpg",
    alt: "Multi-tier palm and grow-bag truck loading at Nandi Nursery Kadiam",
    href: "/logistics",
  },
];

export default function HomePage() {
  const faqSchema = buildFaqSchema(globalProcurementFaqs);
  const videoSchema = buildVideoObjectSchema();
  const gallerySchema = buildNurseryGallerySchema();

  return (
    <div>
      <JsonLd data={faqSchema} />
      <JsonLd data={videoSchema} />
      <JsonLd data={gallerySchema} />
      <JsonLd data={buildHomeCollectionSchema()} />

      {/* 1. Visual Split Hero */}
      <HeroSection />

      {/* 2. Compact 4-Figure Metric Bar */}
      <section
        className="bg-[#fdfbf7] border-b border-[#1f1b16]/10 py-10"
        id="trust-credentials-section"
      >
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-l-2 border-[#195e3d] pl-4">
              <div className="text-[28px] font-mono font-medium text-[#1a1d19] tabular-nums">
                {siteConfig.metrics.acreage}
              </div>
              <div className="text-[13px] text-[#4c534a]">Cultivated acres</div>
            </div>

            <div className="border-l-2 border-[#195e3d] pl-4">
              <div className="text-[28px] font-mono font-medium text-[#1a1d19] tabular-nums">
                {siteConfig.metrics.plantsDispatched}
              </div>
              <div className="text-[13px] text-[#4c534a]">Plants supplied</div>
            </div>

            <div className="border-l-2 border-[#195e3d] pl-4">
              <div className="text-[28px] font-mono font-medium text-[#1a1d19] tabular-nums">
                {siteConfig.metrics.survivalRate}
              </div>
              <div className="text-[13px] text-[#4c534a]">
                Transplant survival
              </div>
            </div>

            <div className="border-l-2 border-[#195e3d] pl-4">
              <div className="text-[28px] font-mono font-medium text-[#1a1d19] tabular-nums">
                {siteConfig.metrics.statesServed}
              </div>
              <div className="text-[13px] text-[#4c534a]">States delivered</div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Visual Walkthrough & Video Showcase */}
      <VideoTourShowcase />

      {/* 4. Visual 8-Category Plant Gallery */}
      <section
        className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10"
        id="commercial-categories-grid"
      >
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Plant divisions
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                8 botanical collections
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Full catalog</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plantCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-[#f7f4ee] rounded-2xl overflow-hidden border border-[#1f1b16]/10 hover:border-[#195e3d]/40 transition-colors duration-150 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#efe9df]">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-[17px] font-display font-medium text-[#f2ede4]">
                      {cat.shortTitle}
                    </h3>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-[12px] font-mono text-[#4c534a] tabular-nums">
                  <span>{cat.typicalMoq.split("(")[0].trim()}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#195e3d]" strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Visual Grower Standards Strip */}
      <section className="bg-[#102119] text-[#f2ede4] py-16 border-y border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[13px] font-medium text-[#d9a02e]">
                Direct farm-gate advantage
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-display font-medium text-[#f2ede4] leading-[1.12]">
                Grown in alluvial soil for 98.4% survival
              </h2>

              <ul className="space-y-3 text-[14px] text-[#d6d2c9] pt-1">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#d9a02e] shrink-0" strokeWidth={1.5} />
                  <span>Intact burlap-bound alluvial root balls</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#d9a02e] shrink-0" strokeWidth={1.5} />
                  <span>Open-sun hardened outdoor &amp; 75% shade indoor stock</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#d9a02e] shrink-0" strokeWidth={1.5} />
                  <span>Zero middleman markups with GST &amp; E-Way bills</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/wholesale-price-list"
                  className="h-10 px-5 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center transition-colors duration-150"
                >
                  View rate card
                </Link>
                <Link
                  href="/about"
                  className="h-10 px-5 rounded-lg bg-[#162b20] hover:bg-[#1e372a] text-[#f2ede4] font-medium text-[13px] border border-white/12 inline-flex items-center transition-colors duration-150"
                >
                  About nursery
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/12">
                <Image
                  src="/images/avenue-shade-trees-palms-wholesale.jpg"
                  alt="Field-grown avenue trees and palms"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/12">
                <Image
                  src="/images/grafted-fruit-saplings-mango-guava.jpg"
                  alt="Grafted fruit orchard saplings"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Interactive Species Gallery */}
      <SpeciesExplorer />

      {/* 7. Visual Turnkey Garden Landscapes */}
      <section className="py-16 bg-[#fdfbf7] border-b border-[#1f1b16]/10">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Design &amp; execution
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                Turnkey villa, terrace &amp; office gardens
              </h2>
            </div>
            <Link
              href="/landscaping-services"
              className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Explore services</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visualLandscapes.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#1f1b16]/10 group block"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[12px] font-mono text-[#d9a02e] block">
                      {card.timeline}
                    </span>
                    <h3 className="text-[20px] font-display font-medium text-[#f2ede4]">
                      {card.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#f2ede4] shrink-0" strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 7B. Authentic Kadiam Yard & Dispatch Strip */}
      <section className="py-16 bg-[#f7f4ee] border-b border-[#1f1b16]/10">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Direct from our fields
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                Inside our Kadiam nursery &amp; dispatch yard
              </h2>
            </div>
            <Link
              href="/about"
              className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Meet founders &amp; grounds</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {realYardPhotos.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#1f1b16]/10 block"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <span className="text-[11px] font-mono text-[#d9a02e] block">
                    {item.caption}
                  </span>
                  <h3 className="text-[15px] sm:text-[17px] font-display font-medium text-[#f2ede4] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Visual Freight & Quote Modeler */}
      <section className="py-16 bg-[#f7f4ee]">
        <Container>
          <BulkQuoteCalculator />
        </Container>
      </section>

      {/* 9. Pan-India City Corridors */}
      <section className="pb-16 bg-[#f7f4ee]">
        <Container>
          <CityCorridorExplorer />
        </Container>
      </section>

      {/* 10. Visual Field Guides Strip */}
      <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Plant care &amp; specs
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                Field guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
            >
              <span>All {horticulturalGuides.length} guides</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {horticulturalGuides.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bg-[#f7f4ee] rounded-2xl overflow-hidden border border-[#1f1b16]/10 hover:border-[#195e3d]/35 transition-colors duration-150 flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#efe9df]">
                  <Image
                    src={guide.image}
                    alt={guide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[12px] font-mono text-[#6c7469] block">
                      {guide.categoryBadge}
                    </span>
                    <h3 className="text-[16px] font-display font-medium text-[#1a1d19] mt-1 leading-snug">
                      {guide.title}
                    </h3>
                  </div>
                  <span className="text-[13px] font-medium text-[#195e3d] inline-flex items-center gap-1">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. Compact FAQs */}
      <section className="py-16 bg-[#f7f4ee] border-t border-[#1f1b16]/10">
        <Container narrow>
          <div className="text-center mb-8">
            <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
              Quick answers
            </h2>
          </div>
          <FaqAccordion items={globalProcurementFaqs} />
        </Container>
      </section>

      {/* 12. Compact Final CTA */}
      <FinalCtaBanner />
    </div>
  );
}
