import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { horticulturalGuides, getGuideBySlug } from "@/data/guides";
import { plantSpeciesList } from "@/data/species";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildGuideArticleSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export async function generateStaticParams() {
  return horticulturalGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return createPageMetadata({
    title: guide.metaTitle,
    description: guide.metaDesc,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    image: guide.image,
    imageAlt: guide.imageAlt,
    type: "article",
    publishedTime: guide.publishedDate,
    modifiedTime: guide.updatedDate,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedSpecies = plantSpeciesList.filter((s) =>
    guide.relatedSpeciesSlugs.includes(s.slug)
  );

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.categoryBadge, path: `/guides/${guide.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildGuideArticleSchema(guide)} />
      <JsonLd data={buildFaqSchema(guide.faqs)} />

      <article>
        <header className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
          <Container narrow className="space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono text-[#b8b4aa]">
              <span className="px-2.5 py-1 rounded-md bg-[#162b20] text-[#d9a02e] border border-white/10">
                {guide.categoryBadge}
              </span>
              <span>{guide.readTime}</span>
              <span>•</span>
              <span>Updated {guide.updatedDate}</span>
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1]">
              {guide.title}
            </h1>
            <p className="text-[#b8b4aa] text-[16px] leading-relaxed">
              {guide.subtitle}
            </p>
            <p className="text-[13px] text-[#8b887e]">
              {guide.authorName} • {guide.authorRole}
            </p>
          </Container>
        </header>

        <section className="py-16 bg-[#f7f4ee]">
          <Container narrow className="space-y-10">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#1f1b16]/10">
              <Image
                src={guide.image}
                alt={guide.imageAlt}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="bg-[#fdfbf7] border border-[#1f1b16]/10 rounded-2xl p-6 space-y-3">
              <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
                Key agronomy takeaways
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#1a1d19]">
                {guide.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                      strokeWidth={1.5}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              {guide.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                    {sec.heading}
                  </h2>
                  <p className="text-[15px] text-[#4c534a] leading-[1.7]">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <section className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-5">
              <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                Step-by-step execution checklist
              </h2>
              <ol className="space-y-3">
                {guide.howToSteps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#f7f4ee] border border-[#1f1b16]/8"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#102119] text-[#d9a02e] font-mono text-[12px] flex items-center justify-center shrink-0 tabular-nums">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium text-[#1a1d19] text-[15px]">
                        {step.title}
                      </h3>
                      <p className="text-[13px] text-[#4c534a] mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {relatedSpecies.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-[22px] font-display font-medium text-[#1a1d19]">
                  Stock referenced in this guide
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedSpecies.map((sp) => (
                    <Link
                      key={sp.id}
                      href={`/plants/${sp.slug}`}
                      className="bg-[#fdfbf7] rounded-xl p-5 border border-[#1f1b16]/10 hover:border-[#195e3d]/35 flex flex-col justify-between transition-colors duration-150"
                    >
                      <div>
                        <span className="text-[12px] font-mono text-[#6c7469] block">
                          {sp.botanicalName}
                        </span>
                        <h3 className="font-medium text-[15px] text-[#1a1d19] mt-1">
                          {sp.name}
                        </h3>
                      </div>
                      <span className="text-[13px] font-mono tabular-nums text-[#195e3d] mt-3 inline-flex items-center gap-1">
                        <span>From ₹{sp.wholesalePriceMin}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {guide.faqs.length > 0 && (
              <section className="space-y-4 pt-2">
                <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                  Field answers
                </h2>
                <FaqAccordion items={guide.faqs} />
              </section>
            )}
          </Container>
        </section>
      </article>

      <FinalCtaBanner />
    </div>
  );
}
