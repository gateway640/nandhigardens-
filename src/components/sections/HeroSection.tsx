"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FileSpreadsheet,
  MessageCircle,
  Phone,
  CheckCircle2,
  Sprout,
  Layers,
  ArrowRight,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { sectorMatrixData } from "@/data/pillars";
import { useQuote } from "@/context/QuoteContext";

type SectorKey = keyof typeof sectorMatrixData;

export function HeroSection() {
  const { openModal } = useQuote();
  const [sector, setSector] = useState<SectorKey>("nhai");
  const active = sectorMatrixData[sector];

  return (
    <section className="relative bg-[#0c1f17] text-stone-100 overflow-hidden border-b border-emerald-950">
      {/* Background Panoramic Image + Radial Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={siteConfig.images.hero}
          alt="Nandi Nursery and Gardens sprawling sunlit plant nursery grounds"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#081710]/95 via-[#0c1f17]/88 to-[#123525]/85" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-900/80 text-emerald-300 text-[11px] font-bold uppercase tracking-widest border border-emerald-700/60 font-mono">
              <Sprout className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                {siteConfig.metrics.acreage} ACRES NURSERY • WHOLESALE &amp; HOME GARDENS
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display tracking-tight leading-[1.12]">
              India&apos;s Premier{" "}
              <span className="text-amber-300">Wholesale Plant Nursery</span> &amp;
              Curated Garden Center
            </h1>

            <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Direct farm-gate plants from{" "}
              <strong className="text-white">
                {siteConfig.brandName}
              </strong>{" "}
              (also known as{" "}
              <span className="text-emerald-200 font-medium">
                Nandhi Nursery &amp; Gardens
              </span>
              ) for infrastructure projects, commercial landscaping, and
              bespoke home &amp; villa gardens. Supplying avenue trees,
              architectural palms, flowering shrubs, grafted fruits, fresh turf
              rolls &amp; indoor foliage across all{" "}
              {siteConfig.metrics.statesServed} states.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openModal()}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Submit Bulk RFQ / Garden Inquiry</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  "Hello Nandi Nursery & Gardens, I would like to share a plant list / garden requirement."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all active:scale-95 flex items-center gap-2 border border-emerald-700/80"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>WhatsApp Desk ({siteConfig.contact.phoneDisplay})</span>
              </a>

              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="px-4 py-3.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 text-sm font-semibold flex items-center gap-2 border border-stone-700/80 font-mono"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Farm Desk</span>
              </a>
            </div>

            {/* Trust Checkmarks */}
            <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-300 font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                100% GST Tax Invoiced
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Phytosanitary Certified
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Wholesale &amp; Home Garden Delivery
              </span>
            </div>
          </div>

          {/* Right Interactive Sector Matrix */}
          <div className="lg:col-span-5 bg-[#091510]/92 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-emerald-900/70 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-emerald-700 bg-white shrink-0">
                  <Image
                    src={siteConfig.images.logo}
                    alt="Nandi Nursery Circular Seal"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono block">
                    PROCUREMENT &amp; GARDEN ENGINE
                  </span>
                  <h2 className="text-lg font-bold text-white font-display">
                    Sector &amp; Buyer Matrix
                  </h2>
                </div>
              </div>
              <Layers className="w-5 h-5 text-emerald-400 shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold mb-4">
              {(
                [
                  { id: "nhai", label: "Highways & NHAI" },
                  { id: "corporate", label: "Tech Parks & Resorts" },
                  { id: "home", label: "Home & Villa Gardens" },
                  { id: "orchard", label: "Orchards & Farms" },
                ] as { id: SectorKey; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSector(tab.id)}
                  className={`p-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                    sector === tab.id
                      ? "bg-emerald-800 text-white shadow-xs border border-emerald-600/50"
                      : "bg-stone-900/70 text-stone-400 hover:text-stone-200 border border-stone-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bg-emerald-950/65 p-4 rounded-xl border border-emerald-800/45 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-300 font-display text-sm">
                  {active.title}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 shrink-0">
                  {active.tag}
                </span>
              </div>
              <div className="text-stone-300 text-[11px] leading-relaxed">
                <strong className="text-white block">
                  Standard Specification:
                </strong>
                {active.spec}
              </div>
              <div className="text-stone-300 text-[11px] leading-relaxed">
                <strong className="text-white block">
                  Key Cultivated Varieties:
                </strong>
                {active.varieties}
              </div>
              <div className="text-stone-300 text-[11px] leading-relaxed">
                <strong className="text-white block">
                  Logistics &amp; Pack Format:
                </strong>
                {active.capacity}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-900/60 flex items-center justify-between gap-3">
              <Link
                href="/landscaping-services"
                className="text-xs text-stone-300 hover:text-white inline-flex items-center gap-1 font-mono underline"
              >
                <span>Design &amp; Spec Standards</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openModal(`Sector Inquiry: ${active.title} (${active.spec})`)
                }
                className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs shadow-xs cursor-pointer"
              >
                Get {sector === "home" ? "Garden" : "Sector"} Rate
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
