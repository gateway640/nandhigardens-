"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

const tourChapters = [
  {
    id: "grounds",
    step: "01",
    title: "Kadiam nursery yard",
    subtitle: "Veeravaram - Dulla Rd",
    image: "/images/real/nandi-nursery-kadiam-entrance-board.jpg",
  },
  {
    id: "bonsai-topiary",
    step: "02",
    title: "Spiral & cloud topiary",
    subtitle: "Sculpted Ficus specimens",
    image: "/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg",
  },
  {
    id: "mango-palms",
    step: "03",
    title: "Fruiting grafts & palms",
    subtitle: "Polybags ready to plant",
    image: "/images/real/kadiam-grafted-mango-fruiting-saplings.jpg",
  },
  {
    id: "dispatch-fleet",
    step: "04",
    title: "Pan-India loading",
    subtitle: "All-India container bay",
    image: "/images/real/kadiam-all-india-truck-stacking.jpg",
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
    <section className="py-16 bg-[#f7f4ee]" id="nursery-video-tour">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[13px] font-medium text-[#195e3d]">
              Visual nursery walkthrough
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
              Inside Nandi Nursery &amp; Gardens
            </h2>
          </div>
          <Link
            href="/about"
            className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Book live video tour</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Main Wide Visual / Video Frame */}
          <div className="lg:col-span-8 relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#102119] border border-[#1f1b16]/10">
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
                className="w-full h-full"
              />
            ) : (
              <>
                <Image
                  key={current.id}
                  src={current.image}
                  alt={`${current.title} — ${current.subtitle}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[12px] font-mono text-[#d9a02e] block">
                      {current.step} • {current.subtitle}
                    </span>
                    <h3 className="text-[22px] sm:text-[26px] font-display font-medium text-[#f2ede4]">
                      {current.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="h-9 px-3.5 rounded-lg bg-[#fdfbf7] hover:bg-white text-[#1a1d19] text-[13px] font-medium inline-flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" strokeWidth={1.5} />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" strokeWidth={1.5} />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right 4 Visual Thumbnails */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
            {tourChapters.map((chap, idx) => {
              const active = activeIdx === idx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`flex flex-col sm:flex-row lg:flex-row sm:items-center gap-2.5 sm:gap-3 p-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                    active
                      ? "bg-[#102119] border-[#102119] text-[#f2ede4]"
                      : "bg-[#fdfbf7] border-[#1f1b16]/10 text-[#1a1d19] hover:bg-[#efe9df]"
                  }`}
                >
                  <div className="relative w-full aspect-[16/9] sm:w-20 sm:h-14 sm:aspect-auto rounded-lg overflow-hidden shrink-0 bg-[#efe9df]">
                    <Image
                      src={chap.image}
                      alt={chap.title}
                      fill
                      sizes="(max-width: 640px) 45vw, 80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-[11px] font-mono tabular-nums ${
                        active ? "text-[#d9a02e]" : "text-[#6c7469]"
                      }`}
                    >
                      {chap.step}
                    </span>
                    <span className="block text-[13px] sm:text-[14px] font-medium truncate">
                      {chap.title}
                    </span>
                    <span
                      className={`block text-[11px] sm:text-[12px] truncate ${
                        active ? "text-[#b8b4aa]" : "text-[#6c7469]"
                      }`}
                    >
                      {chap.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
