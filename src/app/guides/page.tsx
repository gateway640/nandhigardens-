import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { horticulturalGuides } from "@/data/guides";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title: "Horticultural Field Guides, Turf Comparisons & Garden Care Library",
  description:
    "In-depth agronomy and landscaping guides by Nandi Nursery & Gardens: NHAI avenue tree procurement, terrace fruit gardening, Korean Velvet vs Bermuda 419 turf, high-density fruit orchards & container logistics.",
  path: "/guides",
  keywords: [
    "indian nursery planting guides",
    "lawn grass comparison india",
    "terrace gardening fruit guide",
    "nhai plantation technical manual",
  ],
});

export default function GuidesIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Horticultural Guides", path: "/guides" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>AGRONOMY &amp; GARDENING KNOWLEDGE CENTER</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            Horticultural Guides &amp; Commercial Spec Manuals
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Practical, science-backed guidance for landscape architects,
            procurement officers, orchard growers, and Indian home gardeners.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {horticulturalGuides.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-emerald-800/40 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="relative h-48 block bg-stone-100 overflow-hidden"
                >
                  <Image
                    src={guide.image}
                    alt={guide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                    <span>{guide.categoryBadge}</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <Link href={`/guides/${guide.slug}`}>
                    <h2 className="text-xl font-bold font-display text-stone-950 group-hover:text-emerald-900 leading-snug">
                      {guide.title}
                    </h2>
                  </Link>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {guide.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#faf9f5] border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="font-mono text-stone-500">
                  Updated {guide.updatedDate}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="font-bold text-emerald-950 inline-flex items-center gap-1"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
