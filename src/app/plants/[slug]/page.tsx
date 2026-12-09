import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Sun,
  Droplets,
  Ruler,
  Truck,
  CheckCircle2,
  Sprout,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { plantSpeciesList, getSpeciesBySlug } from "@/data/species";
import { buildWhatsAppUrl } from "@/config/site";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildProductSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AddSpeciesToQuoteButton } from "@/components/sections/OpenQuoteButton";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export async function generateStaticParams() {
  return plantSpeciesList.map((sp) => ({ slug: sp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = getSpeciesBySlug(slug);
  if (!species) return {};

  return createPageMetadata({
    title: species.metaTitle,
    description: species.metaDesc,
    path: `/plants/${species.slug}`,
    keywords: [...species.keywords, species.botanicalName, ...species.commonAliases],
    image: species.image,
    imageAlt: species.imageAlt,
  });
}

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const species = getSpeciesBySlug(slug);
  if (!species) notFound();

  const related = plantSpeciesList
    .filter((s) => s.category === species.category && s.id !== species.id)
    .slice(0, 3);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: species.categoryLabel, path: `/category/${species.category}` },
    { name: species.name, path: `/plants/${species.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildProductSchema(species)} />

      {/* Top Dark Product Header */}
      <section className="bg-[#0c1f17] text-white py-10 sm:py-14 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-emerald-800/70 shadow-2xl bg-stone-900">
                <Image
                  src={species.image}
                  alt={species.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-900 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-700/60">
                  {species.categoryLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono font-bold">
                  IN STOCK • FARM-GATE READY
                </span>
              </div>

              <div>
                <p className="text-sm font-mono italic text-emerald-300">
                  {species.botanicalName} • Family: {species.family}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white mt-1 leading-tight">
                  {species.name}
                </h1>
                {species.commonAliases.length > 0 && (
                  <p className="text-xs text-stone-400 font-mono mt-1.5">
                    Also known as: {species.commonAliases.join(" • ")}
                  </p>
                )}
              </div>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                {species.description}
              </p>

              {/* Pricing Tiers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-300 block text-[10px] uppercase">
                    Wholesale Bulk Range
                  </span>
                  <strong className="text-xl text-amber-300 block mt-1">
                    ₹{species.wholesalePriceMin} – ₹{species.wholesalePriceMax}
                  </strong>
                  <span className="text-[11px] text-stone-400">
                    MOQ: {species.moq}+ units
                  </span>
                </div>

                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-300 block text-[10px] uppercase">
                    Retail / Home Garden
                  </span>
                  <strong className="text-xl text-white block mt-1">
                    From ₹{species.retailPriceMin}
                  </strong>
                  <span className="text-[11px] text-stone-400">
                    Single &amp; villa packs
                  </span>
                </div>

                <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/60">
                  <span className="text-emerald-300 block text-[10px] uppercase">
                    17ft Container Payload
                  </span>
                  <strong className="text-xl text-white block mt-1">
                    ~{species.truckCapacityPer17ft.toLocaleString("en-IN")}
                  </strong>
                  <span className="text-[11px] text-stone-400">
                    Units per Eicher truck
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <AddSpeciesToQuoteButton species={species} />
                <a
                  href={buildWhatsAppUrl(
                    `Hello Nandi Nursery & Gardens, please share today's live stock photos and exact rates for ${species.name} (${species.botanicalName}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-2 border border-emerald-700"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>Ask Live Yard Photo on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Botanical Specification & Care Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-2xs space-y-5">
            <h2 className="text-2xl font-extrabold font-display text-stone-950">
              Agronomy, Planting &amp; Care Blueprint
            </h2>

            <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
              <div>
                <h3 className="font-bold text-stone-950 flex items-center gap-2 mb-1">
                  <Sprout className="w-4 h-4 text-emerald-700" />
                  Transplanting &amp; Ongoing Care
                </h3>
                <p>{species.careInstructions}</p>
              </div>

              <div className="pt-3 border-t border-stone-100">
                <h3 className="font-bold text-stone-950 mb-1">
                  Recommended Planting Spacing &amp; Layout
                </h3>
                <p>{species.plantingSpacing}</p>
              </div>

              <div className="pt-3 border-t border-stone-100">
                <h3 className="font-bold text-stone-950 mb-1">
                  Ideal Climate Zones &amp; Primary Applications
                </h3>
                <p>
                  <strong>Applications:</strong> {species.primaryUse}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {species.climateZones.map((zone) => (
                    <span
                      key={zone}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-mono"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs Card */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs space-y-4">
            <h2 className="text-xl font-bold font-display text-stone-950 border-b border-stone-100 pb-3">
              Technical Nursery Specifications
            </h2>
            <dl className="space-y-3 text-xs font-mono">
              <div className="flex justify-between gap-4 py-1.5 border-b border-stone-100">
                <dt className="text-stone-500 flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-emerald-700" />
                  Dispatch Height Range
                </dt>
                <dd className="font-bold text-stone-950 text-right">
                  {species.heightRange}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-stone-100">
                <dt className="text-stone-500 flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  Sunlight Exposure
                </dt>
                <dd className="font-bold text-stone-950 text-right">
                  {species.sunlight}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-stone-100">
                <dt className="text-stone-500 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-sky-600" />
                  Irrigation Demand
                </dt>
                <dd className="font-bold text-stone-950 text-right">
                  {species.waterNeed}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-stone-100">
                <dt className="text-stone-500 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-700" />
                  Growth Velocity
                </dt>
                <dd className="font-bold text-stone-950 text-right">
                  {species.growthRate}
                </dd>
              </div>
              <div className="pt-1">
                <dt className="text-stone-500 mb-2">
                  Available Grow-Bag / Root Packaging:
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {species.bagSizes.map((b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-lg bg-[#faf9f5] border border-stone-200 text-stone-900 font-semibold"
                    >
                      {b}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Includes GST Invoice &amp; Phytosanitary Permit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Racked Long-Distance Container Eligible</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Species */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold font-display text-stone-950">
              Related {species.categoryLabel}
            </h2>
            <Link
              href={`/category/${species.category}`}
              className="text-xs font-bold text-emerald-900 hover:underline inline-flex items-center gap-1"
            >
              <span>View Category</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/plants/${item.slug}`}
                className="bg-white rounded-2xl p-5 border border-stone-200 hover:border-emerald-800/40 hover:shadow-md transition-all"
              >
                <span className="text-[11px] font-mono italic text-emerald-800 block">
                  {item.botanicalName}
                </span>
                <h3 className="text-base font-bold font-display text-stone-950 mt-1">
                  {item.name}
                </h3>
                <p className="text-xs text-stone-600 mt-1.5 line-clamp-2">
                  {item.tagline}
                </p>
                <span className="text-xs font-mono font-bold text-emerald-900 mt-3 block">
                  ₹{item.wholesalePriceMin}–₹{item.wholesalePriceMax} •{" "}
                  {item.heightRange}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <FinalCtaBanner />
    </div>
  );
}
