"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, Film, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

const tourChapters = [
  {
    id: "grounds",
    step: "01",
    title: "Alluvial Growing Grounds",
    subtitle: "500+ Acres Sun-Hardened Cultivation",
    caption:
      "Open-sun alluvial loam blocks fostering dense secondary feeder roots for 98.4% post-transplant survival.",
    image: "/images/nandi-nursery-panoramic-grounds.jpg",
    duration: "0:42",
  },
  {
    id: "trees-palms",
    step: "02",
    title: "Avenue Trees & Specimen Palms",
    subtitle: "Root-Trained 6ft – 22ft Dispatch Stock",
    caption:
      "Uniform trunk-caliper Peltophorum, Terminalia Mantaly, Royal Palms & Foxtail Palms stabilized in burlap root balls.",
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    duration: "0:38",
  },
  {
    id: "shadehouse",
    step: "03",
    title: "Shade-House Flowers & Grafted Fruits",
    subtitle: "Clonal Mother-Orchard Grafts & Ornamentals",
    caption:
      "75% shade-net conditioning for vibrant Bougainvillea, Dwarf Ixora, Hibiscus, Thai Mango & Taiwan Pink Guava.",
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    duration: "0:45",
  },
  {
    id: "gardens",
    step: "04",
    title: "Turnkey Gardens & Turf Carpets",
    subtitle: "Korean Velvet Lawns, Bamboo & Biophilic Interiors",
    caption:
      "Fresh dawn-harvested turf rolls, Golden Bamboo privacy borders, and luxury residential garden installations.",
    image: "/images/luxury-garden-design-landscaping.jpg",
    duration: "0:40",
  },
];

export function VideoTourShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const hasRealVideo =
    Boolean(siteConfig.videoTour.mp4Url) ||
    Boolean(siteConfig.videoTour.youtubeEmbedUrl);

  useEffect(() => {
    if (hasRealVideo || !isPlaying) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % tourChapters.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [hasRealVideo, isPlaying]);

  const current = tourChapters[activeIdx];

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      id="nursery-video-tour"
    >
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Video / Interactive Walkthrough Stage */}
          <div className="lg:col-span-7 relative bg-[#0b1c15] min-h-[320px] sm:min-h-[420px] overflow-hidden">
            {siteConfig.videoTour.mp4Url ? (
              <video
                src={siteConfig.videoTour.mp4Url}
                poster={siteConfig.videoTour.posterImage}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            ) : siteConfig.videoTour.youtubeEmbedUrl ? (
              <iframe
                src={siteConfig.videoTour.youtubeEmbedUrl}
                title={siteConfig.videoTour.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full min-h-[340px]"
              />
            ) : (
              <>
                <Image
                  key={current.id}
                  src={current.image}
                  alt={`${current.title} — ${current.subtitle}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className={`object-cover transition-transform duration-[4500ms] ease-out ${
                    isPlaying ? "scale-105" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081710]/95 via-[#081710]/25 to-transparent" />

                {/* Top Overlay Status Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/75 backdrop-blur-md text-amber-300 text-[11px] font-mono font-bold border border-white/15">
                    <Film className="w-3.5 h-3.5" />
                    <span>
                      NURSERY REEL • CHAPTER {current.step}/04
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={
                      isPlaying ? "Pause walkthrough reel" : "Play walkthrough reel"
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-stone-950 text-xs font-bold shadow-md cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play Tour</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom Caption & Progress */}
                <div className="absolute bottom-0 inset-x-0 p-6 space-y-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                      {current.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-0.5">
                      {current.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-200 mt-1 max-w-xl leading-relaxed">
                      {current.caption}
                    </p>
                  </div>

                  {/* Interactive Chapter Selector */}
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {tourChapters.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => {
                          setActiveIdx(idx);
                          setIsPlaying(false);
                        }}
                        className={`text-left p-2 rounded-lg border transition-all cursor-pointer ${
                          activeIdx === idx
                            ? "bg-emerald-800/85 border-amber-300 text-white"
                            : "bg-stone-950/60 border-white/15 text-stone-300 hover:bg-stone-900/80"
                        }`}
                      >
                        <div className="text-[10px] font-mono text-amber-300">
                          {chap.step} • {chap.duration}
                        </div>
                        <div className="text-[11px] font-semibold truncate">
                          {chap.title.split(" ")[0]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Animated Botanical Showcase & Direct Tour Info */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#faf9f5] space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-[11px] font-bold uppercase tracking-wider font-mono">
                <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
                <span>LIVE NURSERY &amp; GARDEN WALKTHROUGH</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 font-display leading-tight">
                Inspect Root Hardening, Shade Houses &amp; Dispatch Staging
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Before any container truck departs or any villa garden begins,
                verify exact plant heights, trunk calipers, leaf vibrancy, and
                burlap root-ball integrity via live WhatsApp video inspection
                with our block managers.
              </p>
            </div>

            {/* Animated SVG Botanical Card (inspired by hggnursery.com's plant-animated.svg) */}
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
              <div className="relative w-24 h-20 rounded-xl overflow-hidden bg-emerald-50 border border-emerald-100 shrink-0">
                <Image
                  src={siteConfig.images.animatedEmblem}
                  alt="Animated botanical plant growth emblem"
                  fill
                  sizes="96px"
                  className="object-contain p-1"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-800 block">
                  ZERO BROKERAGE GUARANTEE
                </span>
                <p className="text-xs font-bold text-stone-900 leading-snug">
                  Request a Live Video Call Tour of Today&apos;s Stock Lot
                </p>
                <p className="text-[11px] text-stone-500">
                  Instant photo &amp; video verification prior to loading.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-200">
              <Link
                href="/about"
                className="text-xs font-bold text-emerald-950 hover:text-emerald-800 inline-flex items-center gap-1.5"
              >
                <span>Explore Nursery Infrastructure</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-xl bg-[#0c1f17] hover:bg-emerald-900 text-white text-xs font-bold transition-colors"
              >
                Book Live Farm Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
