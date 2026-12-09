import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Sun, Droplets, Ruler } from "lucide-react";
import { plantCategories } from "@/data/categories";
import { getSpeciesByCategory } from "@/data/species";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildCategoryCollectionSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AddSpeciesToQuoteButton } from "@/components/sections/OpenQuoteButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export async function generateStaticParams() {
  return plantCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = plantCategories.find((c) => c.slug === slug);
  if (!category) return {};

  return createPageMetadata({
    title: category.metaTitle,
    description: category.metaDesc,
    path: `/category/${category.slug}`,
    keywords: category.targetKeywords,
    image: category.image,
    imageAlt: category.imageAlt,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = plantCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  const species = getSpeciesByCategory(category.slug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Plant Catalog", path: "/catalog" },
    { name: category.shortTitle, path: `/category/${category.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCategoryCollectionSchema(category, species)} />
      <JsonLd data={buildFaqSchema(category.faqs)} />

      {/* Category Hero */}
      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold block">
              BOTANICAL DIVISION • {species.length} SPECIES INDEXED
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white leading-tight">
              {category.name}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {category.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
              <div className="bg-emerald-950/80 p-3.5 rounded-xl border border-emerald-800/60">
                <span className="text-emerald-300 block text-[10px] uppercase">
                  Wholesale Bulk Tier
                </span>
                <strong className="text-white">{category.typicalMoq}</strong>
              </div>
              <div className="bg-emerald-950/80 p-3.5 rounded-xl border border-emerald-800/60">
                <span className="text-amber-300 block text-[10px] uppercase">
                  Home &amp; Retail Pack
                </span>
                <strong className="text-white">{category.retailPack}</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-emerald-800/60 shadow-2xl">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Soil Info */}
      <section className="bg-white border-b border-stone-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-bold font-display text-stone-950 mb-3">
              Primary Landscape &amp; Garden Applications
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-700">
              {category.popularUses.map((use) => (
                <li
                  key={use}
                  className="flex items-start gap-2 bg-[#faf9f5] p-3 rounded-xl border border-stone-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#faf9f5] p-6 rounded-2xl border border-stone-200 flex flex-col justify-center">
            <h2 className="text-lg font-bold font-display text-stone-950 mb-2">
              Climate &amp; Soil Hardiness Profile
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {category.soilAndClimate}
            </p>
          </div>
        </div>
      </section>

      {/* Species Cards in this Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-stone-950 mb-8">
          Cultivated {category.shortTitle} Varieties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {species.map((sp) => (
            <article
              key={sp.id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="grid grid-cols-1 sm:grid-cols-5">
                <Link
                  href={`/plants/${sp.slug}`}
                  className="sm:col-span-2 relative min-h-[190px] bg-stone-100 block"
                >
                  <Image
                    src={sp.image}
                    alt={sp.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                  />
                </Link>
                <div className="sm:col-span-3 p-5 space-y-3">
                  <div>
                    <span className="text-[11px] font-mono italic text-emerald-800 block">
                      {sp.botanicalName}
                    </span>
                    <Link href={`/plants/${sp.slug}`}>
                      <h3 className="text-xl font-bold font-display text-stone-950 hover:text-emerald-900">
                        {sp.name}
                      </h3>
                    </Link>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {sp.tagline}
                  </p>
                  <div className="flex flex-wrap gap-3 text-[11px] font-mono text-stone-600">
                    <span className="inline-flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-emerald-700" />
                      {sp.heightRange}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      {sp.sunlight}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-sky-600" />
                      {sp.waterNeed}
                    </span>
                  </div>
                  <div className="bg-[#faf9f5] p-2.5 rounded-xl border border-stone-200/80 text-xs font-mono flex justify-between">
                    <span>
                      Bulk:{" "}
                      <strong className="text-emerald-950">
                        ₹{sp.wholesalePriceMin}–₹{sp.wholesalePriceMax}
                      </strong>
                    </span>
                    <span>MOQ: {sp.moq}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-stone-50 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/plants/${sp.slug}`}
                  className="text-xs font-bold text-emerald-900 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full Botanical Spec &amp; Care</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <AddSpeciesToQuoteButton species={sp} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Category FAQs */}
      {category.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="text-2xl font-extrabold font-display text-stone-950 mb-6 text-center">
            {category.shortTitle} Procurement &amp; Care FAQs
          </h2>
          <FaqAccordion items={category.faqs} />
        </section>
      )}

      {/* Cross-link other divisions */}
      <section className="bg-white border-t border-stone-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-mono uppercase tracking-wider font-bold text-stone-500 mb-4">
            Explore Other Nursery Divisions
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {plantCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-emerald-50 text-stone-800 hover:text-emerald-950 text-xs font-semibold border border-stone-200"
                >
                  {c.shortTitle}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
