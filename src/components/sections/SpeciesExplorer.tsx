"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Plus,
  Sun,
  Droplets,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import { plantSpeciesList, type PlantSpecies } from "@/data/species";
import { plantCategories } from "@/data/categories";
import { useQuote } from "@/context/QuoteContext";

interface SpeciesExplorerProps {
  initialCategory?: string;
  initialQuery?: string;
  compactHeader?: boolean;
}

export function SpeciesExplorer({
  initialCategory = "all",
  initialQuery = "",
  compactHeader = false,
}: SpeciesExplorerProps) {
  const { addToQuote } = useQuote();
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sunlight, setSunlight] = useState("all");
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "moq"
  >("featured");

  const filtered = useMemo(() => {
    return plantSpeciesList
      .filter((sp) => {
        if (category !== "all" && sp.category !== category) return false;
        if (sunlight !== "all" && sp.sunlight !== sunlight) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          return (
            sp.name.toLowerCase().includes(q) ||
            sp.botanicalName.toLowerCase().includes(q) ||
            sp.commonAliases.some((a) => a.toLowerCase().includes(q)) ||
            sp.tagline.toLowerCase().includes(q) ||
            sp.primaryUse.toLowerCase().includes(q) ||
            sp.categoryLabel.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.wholesalePriceMin - b.wholesalePriceMin;
        if (sortBy === "price-desc") return b.wholesalePriceMin - a.wholesalePriceMin;
        if (sortBy === "moq") return a.moq - b.moq;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [category, sunlight, search, sortBy]);

  const handleQuickAdd = (sp: PlantSpecies) => {
    addToQuote(sp, sp.bagSizes[0], sp.moq);
  };

  return (
    <section
      className="py-16 bg-[#f7f6f2] border-y border-stone-200/80"
      id="wholesale-catalog-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-900 mb-2 font-mono">
                <span>LIVE FIELD INVENTORY • WHOLESALE &amp; GARDEN STOCK</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 font-display tracking-tight leading-tight">
                Botanical Species &amp; Rate Explorer
              </h2>
              <p className="mt-2 text-stone-600 text-sm sm:text-base leading-relaxed">
                Search by common name, Latin botanical classification, or project
                application. View farm-gate wholesale ranges, retail garden
                rates, and add varieties directly to your requisition basket.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-bold font-mono shadow-2xs">
                {filtered.length} Varieties Ready
              </span>
            </div>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-xs mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Neem, Royal Palm, Thai Mango, Bougainvillea, Korean Grass..."
                aria-label="Search plant species"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-stone-50/50"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-500 shrink-0" />
              <select
                value={sunlight}
                onChange={(e) => setSunlight(e.target.value)}
                aria-label="Filter by sunlight"
                className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-medium bg-white"
              >
                <option value="all">All Light Profiles</option>
                <option value="Full Sun">Full Sun (Outdoors)</option>
                <option value="Partial Shade">Partial Shade</option>
                <option value="Indoor Low-Light">Indoor / Low-Light</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-800 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                      | "featured"
                      | "price-asc"
                      | "price-desc"
                      | "moq"
                  )
                }
                aria-label="Sort species"
                className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-medium bg-white"
              >
                <option value="featured">Sort: Featured Varieties</option>
                <option value="price-asc">Price: Low to High (₹)</option>
                <option value="price-desc">Price: High to Low (₹)</option>
                <option value="moq">MOQ: Lowest Bulk Tier</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                category === "all"
                  ? "bg-[#0c1f17] text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              All ({plantSpeciesList.length})
            </button>
            {plantCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  category === cat.slug
                    ? "bg-[#0c1f17] text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-200">
            <h3 className="text-lg font-bold text-stone-900">
              No matching botanical species found
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              We cultivate 150+ varieties on-farm—reset filters or send us your
              custom species requirement.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setSunlight("all");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sp) => (
              <article
                key={sp.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-emerald-800/40 hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <Link
                  href={`/plants/${sp.slug}`}
                  className="relative h-48 overflow-hidden bg-stone-100 block"
                >
                  <Image
                    src={sp.image}
                    alt={sp.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-stone-950/80 text-amber-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                      {sp.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-mono italic text-emerald-200 block">
                      {sp.botanicalName}
                    </span>
                    <h3 className="text-lg font-bold font-display leading-snug text-white">
                      {sp.name}
                    </h3>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                      {sp.tagline}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-[#faf9f5] p-2.5 rounded-xl border border-stone-100">
                      <div>
                        <span className="text-stone-400 block text-[10px]">
                          Wholesale Rate
                        </span>
                        <strong className="text-emerald-950">
                          ₹{sp.wholesalePriceMin} – ₹{sp.wholesalePriceMax}
                        </strong>
                      </div>
                      <div>
                        <span className="text-stone-400 block text-[10px]">
                          Bulk MOQ / Retail
                        </span>
                        <strong className="text-stone-900">
                          {sp.moq}+ | ₹{sp.retailPriceMin} ea
                        </strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-500 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        {sp.sunlight}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5 text-sky-600" />
                        {sp.waterNeed}
                      </span>
                      <span>{sp.heightRange}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <Link
                      href={`/plants/${sp.slug}`}
                      className="text-xs font-bold text-stone-900 hover:text-emerald-900 inline-flex items-center gap-1"
                    >
                      <span>Spec &amp; Care Sheet</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(sp)}
                      className="px-3 py-2 rounded-lg bg-[#0c1f17] hover:bg-emerald-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-amber-300" />
                      <span>Add to Quote</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
