"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useQuote } from "@/context/QuoteContext";
import { Container } from "@/components/ui/Container";

const visualShowcase = [
  {
    id: "trees",
    label: "Avenue & Shade Trees",
    spec: "6ft – 16ft • Bulk & Estate",
    image: "/images/tabebuia-neem-avenue-boulevard.jpg",
    href: "/category/avenue-shade-trees",
  },
  {
    id: "palms",
    label: "Palms & Villa Lawns",
    spec: "6ft – 22ft • Korean Turf",
    image: "/images/luxury-garden-design-landscaping.jpg",
    href: "/category/tropical-palms",
  },
  {
    id: "terrace",
    label: "Terrace & Fruit Gardens",
    spec: "12-Month Grafts • Flowers",
    image: "/images/rooftop-terrace-garden-sanctuary.jpg",
    href: "/category/grafted-fruit-plants",
  },
  {
    id: "indoor",
    label: "Indoor Biophilic",
    spec: "75% Shade Acclimatized",
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    href: "/category/indoor-office-foliage",
  },
];

export function HeroSection() {
  const { openModal } = useQuote();
  const [activeId, setActiveId] = useState("trees");
  const current =
    visualShowcase.find((v) => v.id === activeId) || visualShowcase[0];

  return (
    <section className="relative bg-[#102119] text-[#f2ede4] overflow-hidden border-b border-white/10">
      {/* Crisp Botanical Background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={siteConfig.images.hero}
          alt="Nandi Nursery and Gardens panoramic nursery grounds"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1812] via-[#102119]/85 to-[#102119]/65" />
      </div>

      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Concise Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/25 bg-white shrink-0">
                <Image
                  src={siteConfig.images.logo}
                  alt="Nandi Nursery and Gardens Seal"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <span className="text-[13px] font-medium text-[#d9a02e]">
                {siteConfig.brandName} • {siteConfig.metrics.acreage} acres
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[50px] lg:text-[56px] font-display font-medium text-[#f2ede4] tracking-[-0.025em] leading-[1.06]">
              Wholesale plants &amp; living gardens
            </h1>

            <p className="text-[#d6d2c9] text-[15px] sm:text-[18px] leading-[1.5] max-w-[32rem]">
              Direct farm-gate trees, palms, fruit grafts, turf rolls, and
              custom home landscaping across all {siteConfig.metrics.statesServed}{" "}
              Indian states.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <Link
                href="/catalog"
                className="h-12 px-6 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[14px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <span>Explore plants</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>

              <button
                type="button"
                onClick={() => openModal()}
                className="h-12 px-5 rounded-lg bg-[#162b20]/90 hover:bg-[#1e372a] text-[#f2ede4] font-medium text-[14px] border border-white/15 inline-flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                Request quote
              </button>
            </div>
          </div>

          {/* Right Visual 2x2 Photo Mosaic */}
          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {visualShowcase.map((tile) => {
                const isActive = tile.id === activeId;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setActiveId(tile.id)}
                    className={`group relative aspect-[4/3] rounded-xl overflow-hidden border text-left transition-colors duration-150 cursor-pointer ${
                      isActive ? "border-[#d9a02e]" : "border-white/15"
                    }`}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.label}
                      fill
                      priority
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3">
                      <span className="block text-[13px] sm:text-[14px] font-medium text-[#f2ede4] leading-tight">
                        {tile.label}
                      </span>
                      <span className="block text-[10px] sm:text-[11px] font-mono text-[#d9a02e] mt-0.5 tabular-nums truncate">
                        {tile.spec}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Selection Bar */}
            <div className="bg-[#162b20] rounded-xl px-3.5 sm:px-4 py-3 border border-white/12 flex items-center justify-between gap-3">
              <div className="text-[13px] min-w-0 truncate">
                <span className="text-[#f2ede4] font-medium">
                  {current.label}
                </span>
                <span className="hidden sm:inline text-[#8b887e] ml-2 font-mono text-[12px]">
                  {current.spec}
                </span>
              </div>
              <Link
                href={current.href}
                className="text-[13px] font-medium text-[#d9a02e] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
