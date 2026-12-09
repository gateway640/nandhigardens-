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
  buildPlantFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AddSpeciesToQuoteButton } from "@/components/sections/OpenQuoteButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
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
    keywords: [
      ...species.keywords,
      species.botanicalName,
      ...species.commonAliases,
    ],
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

  const plantFaqs = [
    {
      question: `How much sunlight and water does ${species.name} (${species.botanicalName}) need?`,
      answer: `${species.name} thrives in ${species.sunlight} exposure with ${species.waterNeed} watering. ${species.careInstructions}`,
    },
    {
      question: `What is the recommended planting spacing and size for ${species.name}?`,
      answer: `We supply ${species.name} at ${species.heightRange} in ${species.bagSizes.join(
        ", "
      )}. Recommended spacing: ${species.plantingSpacing}.`,
    },
    {
      question: `What is the wholesale and retail price range for ${species.name}?`,
      answer: `Direct farm-gate wholesale rates start from ₹${species.wholesalePriceMin} to ₹${species.wholesalePriceMax} (MOQ ${species.moq} units), with single home-garden packs starting from ₹${species.retailPriceMin}.`,
    },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildProductSchema(species)} />
      <JsonLd data={buildPlantFaqSchema(species)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container>
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/12 bg-[#162b20]">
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
              <div className="flex flex-wrap items-center gap-3 text-[12px]">
                <span className="px-3 py-1 rounded-md bg-[#162b20] text-[#f2ede4] border border-white/12 font-medium">
                  {species.categoryLabel}
                </span>
                <span className="text-[#d9a02e] font-medium">
                  In stock • Farm-gate ready
                </span>
              </div>

              <div>
                <p className="text-[13px] font-mono text-[#b8b4aa]">
                  {species.botanicalName} • Family {species.family}
                </p>
                <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] mt-1 leading-[1.1]">
                  {species.name}
                </h1>
                {species.commonAliases.length > 0 && (
                  <p className="text-[13px] text-[#8b887e] mt-1.5">
                    Also known as: {species.commonAliases.join(", ")}
                  </p>
                )}
              </div>

              <p className="text-[#b8b4aa] text-[15px] leading-relaxed">
                {species.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px] tabular-nums">
                <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
                  <span className="text-[#8b887e] block text-[12px]">
                    Wholesale range
                  </span>
                  <strong className="text-[20px] font-mono font-medium text-[#d9a02e] block mt-1">
                    ₹{species.wholesalePriceMin}–₹{species.wholesalePriceMax}
                  </strong>
                  <span className="text-[12px] text-[#b8b4aa]">
                    MOQ: {species.moq}+ units
                  </span>
                </div>

                <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
                  <span className="text-[#8b887e] block text-[12px]">
                    Home garden retail
                  </span>
                  <strong className="text-[20px] font-mono font-medium text-[#f2ede4] block mt-1">
                    From ₹{species.retailPriceMin}
                  </strong>
                  <span className="text-[12px] text-[#b8b4aa]">
                    Single &amp; villa packs
                  </span>
                </div>

                <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
                  <span className="text-[#8b887e] block text-[12px]">
                    17ft truck payload
                  </span>
                  <strong className="text-[20px] font-mono font-medium text-[#f2ede4] block mt-1">
                    ~{species.truckCapacityPer17ft.toLocaleString("en-IN")}
                  </strong>
                  <span className="text-[12px] text-[#b8b4aa]">
                    Units per Eicher load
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
                  className="h-10 px-4 rounded-lg bg-[#162b20] hover:bg-[#1e372a] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2 border border-white/12 transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  <span>Ask live yard photo</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-5">
            <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
              Agronomy, planting &amp; care sheet
            </h2>

            <div className="space-y-4 text-[14px] text-[#4c534a] leading-relaxed">
              <div>
                <h3 className="font-medium text-[#1a1d19] flex items-center gap-2 mb-1">
                  <Sprout className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                  Transplanting &amp; care
                </h3>
                <p>{species.careInstructions}</p>
              </div>

              <div className="pt-4 border-t border-[#1f1b16]/10">
                <h3 className="font-medium text-[#1a1d19] mb-1">
                  Recommended planting spacing
                </h3>
                <p>{species.plantingSpacing}</p>
              </div>

              <div className="pt-4 border-t border-[#1f1b16]/10 space-y-2">
                <h3 className="font-medium text-[#1a1d19]">
                  Primary applications &amp; climate zones
                </h3>
                <p>{species.primaryUse}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {species.climateZones.map((zone) => (
                    <span
                      key={zone}
                      className="px-2.5 py-1 rounded-md bg-[#f7f4ee] text-[#1a1d19] border border-[#1f1b16]/10 text-[12px]"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-4">
            <h2 className="text-[20px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-3">
              Technical specifications
            </h2>
            <dl className="space-y-3 text-[13px] tabular-nums">
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#1f1b16]/8">
                <dt className="text-[#6c7469] flex items-center gap-2">
                  <Ruler className="w-4 h-4" strokeWidth={1.5} />
                  Height range
                </dt>
                <dd className="font-mono text-[#1a1d19] text-right">
                  {species.heightRange}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#1f1b16]/8">
                <dt className="text-[#6c7469] flex items-center gap-2">
                  <Sun className="w-4 h-4" strokeWidth={1.5} />
                  Sunlight
                </dt>
                <dd className="font-mono text-[#1a1d19] text-right">
                  {species.sunlight}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#1f1b16]/8">
                <dt className="text-[#6c7469] flex items-center gap-2">
                  <Droplets className="w-4 h-4" strokeWidth={1.5} />
                  Irrigation
                </dt>
                <dd className="font-mono text-[#1a1d19] text-right">
                  {species.waterNeed}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#1f1b16]/8">
                <dt className="text-[#6c7469] flex items-center gap-2">
                  <Truck className="w-4 h-4" strokeWidth={1.5} />
                  Growth rate
                </dt>
                <dd className="font-mono text-[#1a1d19] text-right">
                  {species.growthRate}
                </dd>
              </div>
              <div className="pt-1">
                <dt className="text-[#6c7469] mb-2">Available packaging</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {species.bagSizes.map((b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-md bg-[#f7f4ee] border border-[#1f1b16]/10 text-[#1a1d19] text-[12px]"
                    >
                      {b}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#1f1b16]/10 space-y-2 text-[13px] text-[#4c534a]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                <span>GST invoice &amp; phytosanitary permit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                <span>Racked long-distance container ready</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
          <Container>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                Related {species.categoryLabel}
              </h2>
              <Link
                href={`/category/${species.category}`}
                className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
              >
                <span>View category</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/plants/${item.slug}`}
                  className="bg-[#f7f4ee] rounded-2xl p-6 border border-[#1f1b16]/10 hover:border-[#195e3d]/35 transition-colors duration-150 flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="text-[12px] font-mono text-[#6c7469] block">
                      {item.botanicalName}
                    </span>
                    <h3 className="text-[17px] font-display font-medium text-[#1a1d19] mt-1">
                      {item.name}
                    </h3>
                    <p className="text-[13px] text-[#4c534a] mt-1.5 line-clamp-2">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="text-[13px] font-mono tabular-nums text-[#195e3d] mt-4 pt-3 border-t border-[#1f1b16]/8 block">
                    ₹{item.wholesalePriceMin}–₹{item.wholesalePriceMax} •{" "}
                    {item.heightRange}
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-14 bg-[#f7f4ee] border-t border-[#1f1b16]/10">
        <Container narrow>
          <h2 className="text-[24px] font-display font-medium text-[#1a1d19] mb-6 text-center">
            {species.name} FAQs
          </h2>
          <FaqAccordion items={plantFaqs} />
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
