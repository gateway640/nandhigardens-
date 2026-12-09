import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { pillarPages, getPillarBySlug } from "@/data/pillars";
import { plantCategories } from "@/data/categories";
import { cityCorridors } from "@/data/cities";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    image: page.slug.includes("home-garden")
      ? "/images/rooftop-terrace-garden-sanctuary.jpg"
      : page.slug.includes("best-gardens") || page.slug.includes("nearest")
      ? "/images/luxury-garden-design-landscaping.jpg"
      : "/images/nandi-nursery-panoramic-grounds.jpg",
    imageAlt: `${page.h1} ${page.h1Accent} — Nandi Nursery and Gardens`,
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

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            {page.eyebrow}
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            {page.h1} {page.h1Accent}
          </h1>
          <p className="text-[#b8b4aa] text-[15px] sm:text-[16px] max-w-3xl leading-relaxed">
            {page.lead}
          </p>
          <div className="pt-2">
            <OpenQuoteButton label="Request quotation" />
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.highlights.map((hl) => (
              <div
                key={hl.title}
                className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-2.5"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#195e3d]"
                  strokeWidth={1.5}
                />
                <h2 className="text-[18px] font-display font-medium text-[#1a1d19]">
                  {hl.title}
                </h2>
                <p className="text-[13px] text-[#4c534a] leading-relaxed">
                  {hl.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-4">
            {page.bodyParagraphs.map((para) => (
              <p
                key={para}
                className="text-[15px] text-[#4c534a] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <div>
            <h2 className="text-[24px] font-display font-medium text-[#1a1d19] mb-5">
              Explore direct-sourced plant divisions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {plantCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="px-4 py-3.5 rounded-xl bg-[#fdfbf7] hover:bg-[#efe9df] border border-[#1f1b16]/10 flex items-center justify-between text-[13px] font-medium text-[#1a1d19] transition-colors duration-150"
                >
                  <span>{cat.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[24px] font-display font-medium text-[#1a1d19] mb-5">
              Direct city garden &amp; nursery delivery corridors
            </h2>
            <div className="flex flex-wrap gap-2">
              {cityCorridors.slice(0, 10).map((city) => (
                <Link
                  key={city.slug}
                  href={`/city/${city.slug}`}
                  className="px-3.5 py-2 rounded-lg bg-[#fdfbf7] hover:bg-[#efe9df] border border-[#1f1b16]/10 text-[13px] font-medium text-[#1a1d19] transition-colors duration-150"
                >
                  {city.cityName}
                </Link>
              ))}
              <Link
                href="/locations"
                className="px-3.5 py-2 rounded-lg bg-[#102119] text-[#f2ede4] text-[13px] font-medium"
              >
                All {cityCorridors.length} cities
              </Link>
            </div>
          </div>

          <BulkQuoteCalculator />

          {page.faqs.length > 0 && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-[26px] font-display font-medium text-[#1a1d19] mb-6 text-center">
                Frequently asked questions
              </h2>
              <FaqAccordion items={page.faqs} />
            </div>
          )}
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
