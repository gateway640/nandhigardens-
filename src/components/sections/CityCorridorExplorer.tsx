"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Truck, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { cityCorridors } from "@/data/cities";

export function CityCorridorExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(cityCorridors[0].slug);
  const selected =
    cityCorridors.find((c) => c.slug === selectedSlug) || cityCorridors[0];

  return (
    <div
      className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-2xl"
      id="nationwide-logistics-section"
    >
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-700/50 font-mono">
          <Truck className="w-3.5 h-3.5" />
          <span>Direct Pan-India Highway Logistics</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight">
          Nationwide Racked Plant Delivery with 98.4% Transit Survival
        </h2>
        <p className="mt-2 text-sm sm:text-base text-stone-300 leading-relaxed">
          Multi-tier horizontal racked containers and fresh lawn turf pallets
          leave daily across major national expressways—arriving hydrated and
          site-ready.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* City Selector List */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase text-stone-400 tracking-wider block font-mono">
            Select Delivery Destination Corridor:
          </span>
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {cityCorridors.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setSelectedSlug(c.slug)}
                className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between text-xs cursor-pointer ${
                  selected.slug === c.slug
                    ? "bg-emerald-800/60 border-emerald-500 text-white font-bold shadow-xs"
                    : "bg-stone-800/50 border-stone-700/60 text-stone-300 hover:bg-stone-800"
                }`}
              >
                <div>
                  <div className="text-sm font-semibold">{c.cityName}</div>
                  <div className="text-[11px] text-stone-400">
                    {c.state} • {c.region} India
                  </div>
                </div>
                <div className="text-right font-mono">
                  <span className="text-emerald-400 font-bold block">
                    {c.distanceKm} km
                  </span>
                  <span className="text-[10px] text-stone-400">
                    {c.transitHours.split("(")[0]}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* City Detail Card */}
        <div className="lg:col-span-2 bg-stone-800/75 border border-stone-700 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-700 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300">
                  {selected.highwayCorridor}
                </span>
                <h3 className="text-2xl font-bold font-display text-white mt-0.5">
                  {selected.cityName}, {selected.state}
                </h3>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 border border-stone-700 text-emerald-300">
                  <Clock className="w-3.5 h-3.5" />
                  {selected.transitHours}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {selected.narrative}
            </p>

            <div className="bg-emerald-950/60 border border-emerald-800/50 rounded-xl p-4 text-xs text-stone-200 leading-relaxed">
              <strong className="text-amber-300 block font-mono uppercase text-[10px] tracking-wider mb-1">
                Local Agronomy &amp; Climate Match
              </strong>
              {selected.localClimateNote}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[10px] font-mono uppercase text-stone-400 font-bold block mb-2">
                  Top Requested Stock in {selected.cityName}
                </span>
                <ul className="space-y-1.5 text-stone-300">
                  {selected.topDemandCategories.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-stone-400 font-bold block mb-2">
                  Representative Site Deployments
                </span>
                <ul className="space-y-1.5 text-stone-300">
                  {selected.popularProjects.map((proj) => (
                    <li key={proj} className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{proj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-700 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/logistics"
              className="text-xs text-stone-300 hover:text-white underline font-mono"
            >
              Inspect Container Fleet &amp; Racking Protocols
            </Link>
            <Link
              href={`/city/${selected.slug}`}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs inline-flex items-center gap-1.5"
            >
              <span>Open {selected.cityName} Supply Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
