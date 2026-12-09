import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { pillarPages, getPillarBySlug } from "@/data/pillars";
import { plantCategories } from "@/data/categories";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
import { BulkQuoteCalculator } from "@/components/sections/BulkQuoteCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const dynamicParams = false;

export async function generateStaticParams() {
  return pillarPages.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  const { pillar } = await params;
  const page = getPillarBySlug(pillar);
  if (!page) return {};

  return createPageMetadata({
    title: page.metaTitle,
    description: page.metaDesc,
    path: `/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function PillarLandingPage({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  const { pillar } = await params;
  const page = getPillarBySlug(pillar);
  if (!page) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: `${page.h1} ${page.h1Accent}`, path: `/${page.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(page.faqs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block">
            {page.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            {page.h1} <span className="text-amber-300">{page.h1Accent}</span>
          </h1>
          <p className="text-stone-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {page.lead}
          </p>
          <div className="pt-2">
            <OpenQuoteButton label="Request Formal Quotation / Garden Plan" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {page.highlights.map((hl) => (
            <div
              key={hl.title}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs space-y-2"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-800" />
              <h2 className="text-lg font-bold font-display text-stone-950">
                {hl.title}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {hl.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-4">
          {page.bodyParagraphs.map((para) => (
            <p
              key={para}
              className="text-sm sm:text-base text-stone-700 leading-relaxed"
            >
              {para}
            </p>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-extrabold font-display text-stone-950 mb-5">
            Explore Direct-Sourced Plant Divisions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plantCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="p-4 rounded-xl bg-white hover:bg-emerald-50 border border-stone-200 flex items-center justify-between text-xs font-bold text-stone-900 shadow-2xs"
              >
                <span>{cat.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-800" />
              </Link>
            ))}
          </div>
        </div>

        <BulkQuoteCalculator />

        {page.faqs.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-extrabold font-display text-stone-950 mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={page.faqs} />
          </div>
        )}
      </section>

      <FinalCtaBanner />
    </div>
  );
}
