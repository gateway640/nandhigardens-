"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, Clock, ArrowRight } from "lucide-react";
import { cityCorridors } from "@/data/cities";

export function LocationsFinder() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");

  const filtered = useMemo(() => {
    return cityCorridors.filter((c) => {
      if (region !== "all" && c.region !== region) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          c.cityName.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q) ||
          c.cityAliases.some((a) => a.toLowerCase().includes(q)) ||
          c.localitiesServed.some((l) => l.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [query, region]);

  const regions = ["all", "Coastal AP", "South", "West", "North", "East"];

  return (
    <div className="space-y-6">
      {/* Search & Region Filter */}
      <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#6c7469] absolute left-3.5 top-1/2 -translate-y-1/2"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or neighborhood (Vizag, Vijayawada, MVP Colony...)"
            aria-label="Search delivery city or area"
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] text-[#1a1d19] placeholder:text-[#6c7469] focus:outline-none focus:border-[#195e3d]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`h-9 px-3 rounded-lg text-[12px] font-medium transition-colors duration-150 cursor-pointer ${
                region === r
                  ? "bg-[#102119] text-[#f2ede4]"
                  : "bg-[#efe9df] text-[#4c534a] hover:text-[#1a1d19]"
              }`}
            >
              {r === "all" ? `All hubs (${cityCorridors.length})` : r}
            </button>
          ))}
        </div>
      </div>

      {/* City Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((city) => (
          <Link
            key={city.slug}
            href={`/city/${city.slug}`}
            className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 hover:border-[#195e3d]/40 transition-colors duration-150 flex flex-col justify-between h-full space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[12px] font-mono tabular-nums">
                <span className="text-[#195e3d] font-medium">
                  {city.region} • {city.state}
                </span>
                <span className="text-[#6c7469]">{city.distanceKm} km</span>
              </div>

              <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
                {city.cityName}
              </h2>

              <p className="text-[12px] font-mono text-[#4c534a] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#195e3d]" strokeWidth={1.5} />
                {city.transitHours.split("(")[0].trim()}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {city.localitiesServed.slice(0, 4).map((loc) => (
                  <span
                    key={loc}
                    className="px-2 py-0.5 rounded bg-[#f7f4ee] border border-[#1f1b16]/8 text-[11px] text-[#4c534a]"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#1f1b16]/8 flex items-center justify-between text-[13px] font-medium text-[#195e3d]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                Open city garden hub
              </span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
