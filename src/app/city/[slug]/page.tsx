import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, Clock, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { cityCorridors, getCityBySlug } from "@/data/cities";
import { plantCategories } from "@/data/categories";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildCityServiceSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
import { BulkQuoteCalculator } from "@/components/sections/BulkQuoteCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export async function generateStaticParams() {
  return cityCorridors.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  return createPageMetadata({
    title: city.metaTitle,
    description: city.metaDesc,
    path: `/city/${city.slug}`,
    keywords: [
      `wholesale plants supplier ${city.cityName}`,
      `bulk nursery plants ${city.cityName}`,
      `lawn grass carpet ${city.cityName}`,
      `landscaping plants ${city.state}`,
    ],
  });
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Pan-India Logistics", path: "/logistics" },
    { name: `${city.cityName} Hub`, path: `/city/${city.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCityServiceSchema(city)} />
      <JsonLd data={buildFaqSchema(city.faqs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-700/60">
            <Truck className="w-3.5 h-3.5" />
            {city.region} INDIA CORRIDOR • {city.distanceKm} KM DISPATCH
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            {city.headline}
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {city.narrative}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs font-mono max-w-4xl">
            <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/60">
              <span className="text-emerald-300 block text-[10px] uppercase">
                Transit Timeline
              </span>
              <strong className="text-white text-sm flex items-center gap-1.5 mt-1">
                <Clock className="w-4 h-4 text-amber-300" />
                {city.transitHours}
              </strong>
            </div>
            <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-800/60 sm:col-span-2">
              <span className="text-emerald-300 block text-[10px] uppercase">
                Primary Expressway Route
              </span>
              <strong className="text-white text-sm flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-amber-300" />
                {city.highwayCorridor}
              </strong>
            </div>
          </div>

          <div className="pt-2">
            <OpenQuoteButton
              label={`Request ${city.cityName} Delivery Quote`}
              presetNote={`Delivery Corridor: ${city.cityName}, ${city.state}`}
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-4">
            <h2 className="text-2xl font-extrabold font-display text-stone-950">
              Why {city.cityName} Contractors &amp; Homeowners Source Directly
              from Nandi Nursery
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              {city.localClimateNote}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-900 mb-2">
                  Top Supplied Plant Lines
                </h3>
                <ul className="space-y-2 text-xs text-stone-700">
                  {city.topDemandCategories.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-900 mb-2">
                  Typical Site Deployments
                </h3>
                <ul className="space-y-2 text-xs text-stone-700">
                  {city.popularProjects.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
          <h2 className="text-lg font-bold font-display text-stone-950">
            Browse Categories for {city.cityName}
          </h2>
          <div className="space-y-2">
            {plantCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="flex items-center justify-between p-3 rounded-xl bg-[#faf9f5] hover:bg-emerald-50 border border-stone-200/80 text-xs font-semibold text-stone-800 hover:text-emerald-950"
              >
                <span>{cat.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <BulkQuoteCalculator />
      </section>

      {city.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="text-2xl font-extrabold font-display text-stone-950 mb-6 text-center">
            {city.cityName} Plant Dispatch FAQs
          </h2>
          <FaqAccordion items={city.faqs} />
        </section>
      )}

      <FinalCtaBanner />
    </div>
  );
}
