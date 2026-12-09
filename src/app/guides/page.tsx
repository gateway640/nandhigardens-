import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { horticulturalGuides } from "@/data/guides";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildGuidesIndexSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    { name: "Guides", path: "/guides" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildGuidesIndexSchema(horticulturalGuides)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            Agronomy &amp; care library
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Horticultural guides &amp; specification manuals
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Practical, field-tested guidance for landscape architects,
            procurement officers, orchard owners, and home gardeners.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {horticulturalGuides.map((guide) => (
              <article
                key={guide.slug}
                className="bg-[#fdfbf7] rounded-2xl overflow-hidden border border-[#1f1b16]/10 hover:border-[#195e3d]/35 transition-colors duration-150 flex flex-col justify-between h-full"
              >
                <div>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="relative aspect-[16/10] block bg-[#efe9df]"
                  >
                    <Image
                      src={guide.image}
                      alt={guide.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] font-mono text-[#6c7469]">
                      <span>{guide.categoryBadge}</span>
                      <span>{guide.readTime}</span>
                    </div>
                    <Link href={`/guides/${guide.slug}`}>
                      <h2 className="text-[19px] font-display font-medium text-[#1a1d19] hover:text-[#195e3d] leading-snug">
                        {guide.title}
                      </h2>
                    </Link>
                    <p className="text-[13px] text-[#4c534a] leading-relaxed">
                      {guide.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#f7f4ee] border-t border-[#1f1b16]/8 flex items-center justify-between text-[12px]">
                  <span className="font-mono text-[#6c7469]">
                    {guide.updatedDate}
                  </span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="font-medium text-[#195e3d] inline-flex items-center gap-1.5 text-[13px]"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
