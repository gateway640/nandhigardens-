import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { gardenServices } from "@/data/pillars";
import { plantCategories } from "@/data/categories";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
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

export default function LandscapingServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Garden Design & Landscaping", path: "/landscaping-services" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-700/60">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>BESPOKE GARDEN ARCHITECTURE &amp; INSTALLATION</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white leading-tight">
              Turnkey Home Gardens, Villa Lawns &amp; Commercial Landscaping
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Because we grow our own trees, flowering shrubs, turf carpets, and
              indoor collections, Nandi Nursery &amp; Gardens designs and builds
              lasting landscapes without contractor plant-sourcing markups.
            </p>
            <div className="pt-2">
              <OpenQuoteButton
                label="Book Site Consultation / Design Quote"
                presetNote="Garden Design & Turnkey Landscaping Inquiry"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-emerald-800/60 shadow-2xl">
              <Image
                src="/images/luxury-garden-design-landscaping.jpg"
                alt="Luxury landscaped villa garden and greenhouse by Nandi Nursery and Gardens"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gardenServices.map((svc) => (
            <div
              key={svc.slug}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200 shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-950 font-mono text-[10px] font-bold uppercase tracking-wider inline-block">
                  {svc.timeline}
                </span>
                <h2 className="text-xl font-bold font-display text-stone-950">
                  {svc.title}
                </h2>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {svc.subtitle}
                </p>
                <div className="pt-2 border-t border-stone-100">
                  <span className="text-[10px] font-mono uppercase text-stone-400 font-bold block mb-2">
                    Ideal For: {svc.idealFor}
                  </span>
                  <ul className="space-y-2 text-xs text-stone-700">
                    {svc.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <OpenQuoteButton
                label="Inquire This Package"
                presetNote={`Inquiry for ${svc.title}`}
                className="w-full py-3 px-4 rounded-xl bg-[#0c1f17] hover:bg-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* Plant Palette Cross-Links */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200">
          <h2 className="text-2xl font-extrabold font-display text-stone-950 mb-4">
            Botanical Collections Integrated in Our Garden Designs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plantCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="p-4 rounded-xl bg-[#faf9f5] hover:bg-emerald-50 border border-stone-200 flex items-center justify-between text-xs font-bold text-stone-900"
              >
                <span>{cat.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-800" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
