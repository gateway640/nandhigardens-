"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { cityCorridors } from "@/data/cities";

export function CityCorridorExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(cityCorridors[0].slug);
  const selected =
    cityCorridors.find((c) => c.slug === selectedSlug) || cityCorridors[0];

  return (
    <div
      className="bg-[#102119] text-[#f2ede4] rounded-2xl p-6 sm:p-8 border border-white/10"
      id="nationwide-logistics-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[13px] font-medium text-[#d9a02e]">
            Pan-India delivery corridors
          </p>
          <h2 className="text-[26px] sm:text-[32px] font-display font-medium text-[#f2ede4]">
            Direct racked transport across 28 states
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href="/locations"
            className="text-[13px] text-[#d9a02e] hover:underline inline-flex items-center gap-1.5"
          >
            <span>All {cityCorridors.length} city hubs</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/logistics"
            className="text-[13px] text-[#b8b4aa] hover:text-[#f2ede4] inline-flex items-center gap-1.5"
          >
            <span>Fleet details</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Visual City Pill Bar (Top 10 Priority Cities) */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
        {cityCorridors.slice(0, 10).map((c) => {
          const active = selected.slug === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setSelectedSlug(c.slug)}
              className={`p-3 rounded-lg border text-left transition-colors duration-150 cursor-pointer ${
                active
                  ? "bg-[#1e372a] border-[#d9a02e] text-[#f2ede4]"
                  : "bg-[#162b20] border-white/8 text-[#b8b4aa] hover:text-[#f2ede4]"
              }`}
            >
              <span className="block text-[13px] font-medium truncate">
                {c.cityName}
              </span>
              <span className="block text-[11px] font-mono tabular-nums text-[#8b887e] mt-0.5">
                {c.distanceKm} km • {c.transitHours.split("(")[0].trim()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Visual Selected City Summary Strip */}
      <div className="bg-[#162b20] border border-white/10 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-4 text-[12px] font-mono tabular-nums">
            <span className="text-[#d9a02e]">{selected.state}</span>
            <span className="inline-flex items-center gap-1.5 text-[#b8b4aa]">
              <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
              {selected.transitHours}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#b8b4aa]">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
              {selected.highwayCorridor}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {selected.topDemandCategories.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md bg-[#102119] border border-white/10 text-[12px] text-[#f2ede4]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={`/city/${selected.slug}`}
          className="w-full lg:w-auto h-10 px-5 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center justify-center gap-2 shrink-0 transition-colors duration-150"
        >
          <span>Open {selected.cityName} hub</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
