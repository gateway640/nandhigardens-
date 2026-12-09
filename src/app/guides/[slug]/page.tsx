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
        <header className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-emerald-300">
              <span className="px-2.5 py-1 rounded bg-emerald-900 border border-emerald-700/60 font-bold uppercase">
                {guide.categoryBadge}
              </span>
              <span>{guide.readTime}</span>
              <span>•</span>
              <span>Updated {guide.updatedDate}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white leading-tight">
              {guide.title}
            </h1>
            <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
              {guide.subtitle}
            </p>
            <p className="text-xs font-mono text-stone-400">
              Authored by <strong className="text-white">{guide.authorName}</strong>{" "}
              ({guide.authorRole})
            </p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="relative aspect-16/9 rounded-2xl overflow-hidden border border-stone-200 shadow-lg">
            <Image
              src={guide.image}
              alt={guide.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-lg font-bold font-display text-emerald-950">
              Key Agronomy &amp; Procurement Takeaways
            </h2>
            <ul className="space-y-2 text-sm text-stone-800">
              {guide.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Body Sections */}
          <div className="space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="text-2xl font-extrabold font-display text-stone-950">
                  {sec.heading}
                </h2>
                <p className="text-base text-stone-700 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* HowTo Step-by-Step Section */}
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-5">
            <h2 className="text-2xl font-extrabold font-display text-stone-950">
              Step-by-Step Execution Checklist
            </h2>
            <ol className="space-y-4">
              {guide.howToSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#faf9f5] border border-stone-200/80"
                >
                  <span className="w-7 h-7 rounded-full bg-[#0c1f17] text-amber-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-stone-950 text-base">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Featured Related Species */}
          {relatedSpecies.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold font-display text-stone-950">
                Recommended Stock Mentioned in This Guide
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedSpecies.map((sp) => (
                  <Link
                    key={sp.id}
                    href={`/plants/${sp.slug}`}
                    className="bg-white rounded-xl p-4 border border-stone-200 hover:border-emerald-800/40 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono italic text-emerald-800 block">
                        {sp.botanicalName}
                      </span>
                      <h3 className="font-bold text-sm text-stone-950 mt-0.5">
                        {sp.name}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-900 mt-3 inline-flex items-center gap-1">
                      <span>From ₹{sp.wholesalePriceMin}</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {guide.faqs.length > 0 && (
            <section className="space-y-4 pt-4">
              <h2 className="text-2xl font-extrabold font-display text-stone-950">
                Quick Field Answers
              </h2>
              <FaqAccordion items={guide.faqs} />
            </section>
          )}
        </div>
      </article>

      <FinalCtaBanner />
    </div>
  );
}
