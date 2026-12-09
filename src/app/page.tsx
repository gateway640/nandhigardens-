import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  HelpCircle,
  BookOpen,
  Sparkles,
  Award,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { horticulturalGuides } from "@/data/guides";
import { globalProcurementFaqs, gardenServices } from "@/data/pillars";
import {
  createPageMetadata,
  buildFaqSchema,
  buildVideoObjectSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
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

export default function HomePage() {
  const faqSchema = buildFaqSchema(globalProcurementFaqs);
  const videoSchema = buildVideoObjectSchema();

  return (
    <div>
      <JsonLd data={faqSchema} />
      <JsonLd data={videoSchema} />

      {/* 1. Dark Canopy Hero + Sector Matrix */}
      <HeroSection />

      {/* 2. 4-Column Authority Metrics Strip */}
      <section
        className="bg-white border-b border-stone-200/80 py-11"
        id="trust-credentials-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="border-l-2 border-emerald-800 pl-4 py-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-mono tracking-tight">
                  {siteConfig.metrics.acreage}
                </span>
                <span className="text-xs font-bold text-emerald-800 uppercase">
                  Acres
                </span>
              </div>
              <p className="text-xs font-bold text-stone-800 mt-1 uppercase tracking-wide">
                Growing &amp; Display Grounds
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                Fertile alluvial cultivation beds paired with curated garden
                showcases.
              </p>
            </div>

            <div className="border-l-2 border-emerald-800 pl-4 py-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-mono tracking-tight">
                  {siteConfig.metrics.plantsDispatched}
                </span>
                <span className="text-xs font-bold text-emerald-800 uppercase">
                  Supplied
                </span>
              </div>
              <p className="text-xs font-bold text-stone-800 mt-1 uppercase tracking-wide">
                Trees, Palms &amp; Flora
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                Delivered to NHAI highways, villa townships, orchards &amp;
                private residences.
              </p>
            </div>

            <div className="border-l-2 border-emerald-800 pl-4 py-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-mono tracking-tight">
                  {siteConfig.metrics.survivalRate}
                </span>
                <span className="text-xs font-bold text-emerald-800 uppercase">
                  Survival
                </span>
              </div>
              <p className="text-xs font-bold text-stone-800 mt-1 uppercase tracking-wide">
                Field Transplant Index
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                Open-sun hardened foliage with intact hessian-burlap feeder root
                balls.
              </p>
            </div>

            <div className="border-l-2 border-emerald-800 pl-4 py-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-mono tracking-tight">
                  {siteConfig.metrics.statesServed}
                </span>
                <span className="text-xs font-bold text-emerald-800 uppercase">
                  States
                </span>
              </div>
              <p className="text-xs font-bold text-stone-800 mt-1 uppercase tracking-wide">
                Pan-India + Local Delivery
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                Multi-tier racked containers &amp; turnkey villa garden setups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Nursery Video Tour & Botanical Showcase */}
      <VideoTourShowcase />

      {/* 4. Commercial & Garden Plant Categories Grid */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        id="commercial-categories-grid"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-900 mb-1 font-mono block">
              SPECIALIZED NURSERY DIVISIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-display">
              Wholesale &amp; Home Garden Plant Categories
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base max-w-2xl">
              From 16-foot highway avenue trees to terrace grafted mangoes and
              fresh lawn carpets—sourced straight from our growing beds.
            </p>
          </div>

          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 hover:text-emerald-950 uppercase tracking-wider font-mono shrink-0"
          >
            <span>Explore Full 24+ Species Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plantCategories.map((cat) => (
            <article
              key={cat.slug}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-emerald-800/40 hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <Link
                href={`/category/${cat.slug}`}
                className="relative h-44 overflow-hidden bg-stone-100 block"
              >
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 font-mono block">
                    {cat.shortTitle}
                  </span>
                  <h3 className="text-base font-bold font-display text-white leading-snug">
                    {cat.name}
                  </h3>
                </div>
              </Link>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                  {cat.description}
                </p>

                <div className="pt-3 border-t border-stone-100 space-y-1 text-[11px] font-mono">
                  <div className="flex justify-between gap-2 text-stone-500">
                    <span>Bulk MOQ:</span>
                    <span className="text-emerald-900 font-bold text-right truncate">
                      {cat.typicalMoq.split("(")[0]}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 text-stone-500">
                    <span>Home Garden:</span>
                    <span className="text-stone-800 font-medium text-right truncate">
                      Retail Ready
                    </span>
                  </div>
                </div>

                <Link
                  href={`/category/${cat.slug}`}
                  className="pt-2 border-t border-stone-100 text-xs font-bold text-emerald-950 hover:text-emerald-800 flex items-center justify-between"
                >
                  <span>Browse Varieties</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Why Source Direct / Alluvial Agronomy Section */}
      <section className="bg-[#0b1c15] text-stone-200 py-16 sm:py-20 border-y border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900 text-emerald-300 text-xs font-bold uppercase tracking-widest font-mono border border-emerald-800">
                <Award className="w-3.5 h-3.5" />
                <span>DIRECT GROWER ADVANTAGE</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display leading-tight">
                Why Infrastructure Contractors &amp; Homeowners Trust{" "}
                {siteConfig.brandName}
              </h2>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                Grown in rich alluvial delta loam rather than urban transit
                pots, our nursery stock builds vigorous fibrous root systems
                that survive highway freight and burst into lush growth in any
                Indian soil.
              </p>

              <div className="space-y-3 pt-1 text-xs">
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/40">
                  <h3 className="font-bold text-amber-300 text-sm font-display mb-1">
                    1. Intact Alluvial Root-Ball Encapsulation
                  </h3>
                  <p className="text-stone-300 leading-relaxed">
                    Fibrous feeder roots cling tightly to nutrient-dense loam
                    wrapped in breathable burlap—halting moisture loss across
                    long-distance highway routes.
                  </p>
                </div>
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/40">
                  <h3 className="font-bold text-amber-300 text-sm font-display mb-1">
                    2. 100% Sun-Hardened &amp; Shade-Acclimatized Grading
                  </h3>
                  <p className="text-stone-300 leading-relaxed">
                    Outdoor trees toughen under full tropical sun while indoor
                    houseplants acclimate gently under 75% shade nets—preventing
                    post-delivery leaf drop.
                  </p>
                </div>
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/40">
                  <h3 className="font-bold text-amber-300 text-sm font-display mb-1">
                    3. Farm-Gate Pricing (Zero Middleman Inflation)
                  </h3>
                  <p className="text-stone-300 leading-relaxed">
                    Eliminate 40%–120% reseller markups on large BOQs while
                    enjoying authentic botanical labeling and expert aftercare.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/about"
                  className="px-5 py-3 rounded-xl bg-white text-stone-950 font-bold text-xs hover:bg-stone-100 transition-colors shadow-xs"
                >
                  Explore Nursery Facilities
                </Link>
                <Link
                  href="/wholesale-price-list"
                  className="px-5 py-3 rounded-xl bg-stone-900 text-stone-200 hover:text-white font-semibold text-xs border border-stone-700 transition-colors"
                >
                  View Wholesale &amp; Retail Rate Card
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-emerald-800/60 shadow-2xl aspect-4/3">
                <Image
                  src="/images/nandi-nursery-panoramic-grounds.jpg"
                  alt="Nandi Nursery and Gardens open-sun cultivation beds and greenhouses"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent flex flex-col justify-end p-6">
                  <span className="text-amber-300 text-xs font-bold uppercase tracking-wider font-mono">
                    {siteConfig.brandName} • {siteConfig.location.locality}
                  </span>
                  <span className="text-lg font-bold text-white font-display">
                    500+ Acres Active Nursery &amp; Garden Showground
                  </span>
                  <span className="text-xs text-stone-300 mt-1 font-mono">
                    Daily racked container departures + local villa landscape crews
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-stone-900/70 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">
                    Primary Soil Profile:
                  </span>
                  <strong className="text-white text-sm font-sans block mt-0.5">
                    Rich Alluvial Loam
                  </strong>
                  <span className="text-[10px] text-emerald-400 mt-1 block">
                    pH 6.5 – 7.2 • High Humus
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-stone-900/70 border border-stone-800">
                  <span className="text-stone-400 block text-[11px]">
                    Climate Resilience:
                  </span>
                  <strong className="text-white text-sm font-sans block mt-0.5">
                    Sun &amp; Drought Hardened
                  </strong>
                  <span className="text-[10px] text-emerald-400 mt-1 block">
                    4°C to 46°C Adaptable
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive Species Explorer */}
      <SpeciesExplorer />

      {/* 7. Interactive Bulk Quote & Truckload Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <BulkQuoteCalculator />
      </section>

      {/* 8. Turnkey Villa, Terrace & Corporate Garden Design Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-[11px] font-bold uppercase tracking-wider font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
                <span>TURNKEY GARDEN DESIGN &amp; LANDSCAPING</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-display">
                Complete Home, Villa &amp; Corporate Landscape Creation
              </h2>
            </div>
            <Link
              href="/landscaping-services"
              className="text-xs font-bold text-emerald-900 hover:text-emerald-950 inline-flex items-center gap-1 font-mono uppercase"
            >
              <span>View Garden Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gardenServices.map((svc) => (
              <div
                key={svc.slug}
                className="bg-[#faf9f5] rounded-2xl p-6 border border-stone-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-800 block">
                    {svc.timeline}
                  </span>
                  <h3 className="text-lg font-bold font-display text-stone-950">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {svc.subtitle}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-xs text-stone-700">
                    {svc.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/landscaping-services"
                  className="text-xs font-bold text-emerald-950 hover:underline inline-flex items-center gap-1 pt-2 border-t border-stone-200"
                >
                  <span>Explore Design Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Pan-India City Corridor Logistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <CityCorridorExplorer />
      </section>

      {/* 10. Horticultural Guides & Care Knowledge Base */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-900 mb-1 font-mono">
              <BookOpen className="w-3.5 h-3.5" />
              <span>AGRONOMY &amp; GARDENING GUIDES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-display">
              Plant Care, Turf Selection &amp; Procurement Guides
            </h2>
          </div>
          <Link
            href="/guides"
            className="text-xs font-bold text-emerald-900 hover:underline font-mono uppercase inline-flex items-center gap-1"
          >
            <span>All {horticulturalGuides.length} Field Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {horticulturalGuides.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-emerald-800/40 hover:shadow-lg transition-all group flex flex-col"
            >
              <div className="relative h-44 bg-stone-100">
                <Image
                  src={guide.image}
                  alt={guide.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-emerald-800">
                    {guide.categoryBadge} • {guide.readTime}
                  </span>
                  <h3 className="text-base font-bold font-display text-stone-950 mt-1 group-hover:text-emerald-900 leading-snug">
                    {guide.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-emerald-900 inline-flex items-center gap-1">
                  <span>Read Field Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200 text-stone-800 text-xs font-bold uppercase tracking-wider mb-2 font-mono">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-800" />
            <span>PROCUREMENT &amp; GARDENING FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Answers on MOQs, home garden orders, container survival protocols,
            GST billing, and lawn installation.
          </p>
        </div>

        <FaqAccordion items={globalProcurementFaqs} />
      </section>

      {/* 12. Final Dark Canopy CTA */}
      <FinalCtaBanner />
    </div>
  );
}
