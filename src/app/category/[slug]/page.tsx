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
import { Container } from "@/components/ui/Container";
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
    { name: "Catalog", path: "/catalog" },
    { name: category.shortTitle, path: `/category/${category.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCategoryCollectionSchema(category, species)} />
      <JsonLd data={buildFaqSchema(category.faqs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <p className="text-[13px] font-medium text-[#d9a02e] tabular-nums">
              Botanical division • {species.length} species indexed
            </p>
            <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1]">
              {category.name}
            </h1>
            <p className="text-[#b8b4aa] text-[15px] leading-relaxed">
              {category.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[13px] tabular-nums">
              <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
                <span className="text-[#8b887e] block text-[12px]">
                  Wholesale bulk tier
                </span>
                <span className="font-medium text-[#f2ede4] block mt-0.5">
                  {category.typicalMoq}
                </span>
              </div>
              <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
                <span className="text-[#8b887e] block text-[12px]">
                  Home &amp; retail pack
                </span>
                <span className="font-medium text-[#f2ede4] block mt-0.5">
                  {category.retailPack}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/12">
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
        </Container>
      </section>

      {/* Applications & Soil Info */}
      <section className="bg-[#fdfbf7] border-b border-[#1f1b16]/10 py-12">
        <Container className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
              Primary landscape &amp; garden applications
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] text-[#1a1d19]">
              {category.popularUses.map((use) => (
                <li
                  key={use}
                  className="flex items-start gap-2.5 bg-[#f7f4ee] p-3.5 rounded-xl border border-[#1f1b16]/10"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#195e3d] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#f7f4ee] p-6 rounded-xl border border-[#1f1b16]/10 flex flex-col justify-center space-y-2">
            <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
              Climate &amp; soil hardiness
            </h2>
            <p className="text-[14px] text-[#4c534a] leading-relaxed">
              {category.soilAndClimate}
            </p>
          </div>
        </Container>
      </section>

      {/* Species Cards */}
      <section className="py-16 bg-[#f7f4ee]">
        <Container>
          <h2 className="text-[28px] font-display font-medium text-[#1a1d19] mb-8">
            Cultivated {category.shortTitle} varieties
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {species.map((sp) => (
              <article
                key={sp.id}
                className="bg-[#fdfbf7] rounded-2xl border border-[#1f1b16]/10 overflow-hidden flex flex-col justify-between h-full"
              >
                <div className="grid grid-cols-1 sm:grid-cols-5 flex-1">
                  <Link
                    href={`/plants/${sp.slug}`}
                    className="sm:col-span-2 relative h-52 sm:h-auto sm:min-h-[200px] bg-[#efe9df] block"
                  >
                    <Image
                      src={sp.image}
                      alt={sp.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="sm:col-span-3 p-6 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[12px] font-mono text-[#6c7469] block">
                        {sp.botanicalName}
                      </span>
                      <Link href={`/plants/${sp.slug}`}>
                        <h3 className="text-[19px] font-display font-medium text-[#1a1d19] hover:text-[#195e3d]">
                          {sp.name}
                        </h3>
                      </Link>
                      <p className="text-[13px] text-[#4c534a] leading-relaxed">
                        {sp.tagline}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex flex-wrap gap-4 text-[12px] text-[#6c7469]">
                        <span className="inline-flex items-center gap-1.5">
                          <Ruler className="w-4 h-4" strokeWidth={1.5} />
                          {sp.heightRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Sun className="w-4 h-4" strokeWidth={1.5} />
                          {sp.sunlight}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Droplets className="w-4 h-4" strokeWidth={1.5} />
                          {sp.waterNeed}
                        </span>
                      </div>
                      <div className="bg-[#f7f4ee] px-3 py-2.5 rounded-lg border border-[#1f1b16]/8 text-[13px] font-mono tabular-nums flex justify-between">
                        <span>
                          Bulk:{" "}
                          <strong className="font-medium text-[#1a1d19]">
                            ₹{sp.wholesalePriceMin}–₹{sp.wholesalePriceMax}
                          </strong>
                        </span>
                        <span className="text-[#4c534a]">MOQ: {sp.moq}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#f7f4ee] border-t border-[#1f1b16]/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/plants/${sp.slug}`}
                    className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Spec &amp; care sheet</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                  <AddSpeciesToQuoteButton species={sp} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {category.faqs.length > 0 && (
        <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
          <Container narrow>
            <h2 className="text-[26px] font-display font-medium text-[#1a1d19] mb-6 text-center">
              {category.shortTitle} FAQs
            </h2>
            <FaqAccordion items={category.faqs} />
          </Container>
        </section>
      )}

      <section className="bg-[#f7f4ee] border-t border-[#1f1b16]/10 py-12">
        <Container>
          <p className="text-[13px] font-medium text-[#6c7469] mb-4">
            Other nursery divisions
          </p>
          <div className="flex flex-wrap gap-2.5">
            {plantCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="px-3.5 py-2 rounded-lg bg-[#fdfbf7] hover:bg-[#efe9df] text-[#1a1d19] text-[13px] font-medium border border-[#1f1b16]/10 transition-colors duration-150"
                >
                  {c.shortTitle}
                </Link>
              ))}
          </div>
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
