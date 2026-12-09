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
import { Container } from "@/components/ui/Container";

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
            sp.categoryLabel.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc")
          return a.wholesalePriceMin - b.wholesalePriceMin;
        if (sortBy === "price-desc")
          return b.wholesalePriceMin - a.wholesalePriceMin;
        if (sortBy === "moq") return a.moq - b.moq;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [category, sunlight, search, sortBy]);

  const handleQuickAdd = (sp: PlantSpecies) => {
    addToQuote(sp, sp.bagSizes[0], sp.moq);
  };

  return (
    <section
      className="py-16 bg-[#f7f4ee] border-y border-[#1f1b16]/10"
      id="wholesale-catalog-section"
    >
      <Container>
        {!compactHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Live inventory
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                Featured plant species
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-[13px] font-medium text-[#195e3d] hover:underline font-mono tabular-nums"
            >
              View all {filtered.length} varieties
            </Link>
          </div>
        )}

        {/* Filter Bar */}
        <div className="bg-[#fdfbf7] rounded-2xl p-4 border border-[#1f1b16]/10 mb-6 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search
                className="w-4 h-4 text-[#6c7469] absolute left-3.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search plant or botanical name"
                aria-label="Search plant species"
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] text-[#1a1d19] placeholder:text-[#6c7469] focus:outline-none focus:border-[#195e3d]"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <Sun className="w-4 h-4 text-[#6c7469] shrink-0" strokeWidth={1.5} />
              <select
                value={sunlight}
                onChange={(e) => setSunlight(e.target.value)}
                aria-label="Filter by sunlight"
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#fdfbf7] text-[#1a1d19]"
              >
                <option value="all">All light</option>
                <option value="Full Sun">Full Sun</option>
                <option value="Partial Shade">Partial Shade</option>
                <option value="Indoor Low-Light">Indoor</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal
                className="w-4 h-4 text-[#6c7469] shrink-0"
                strokeWidth={1.5}
              />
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
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#fdfbf7] text-[#1a1d19]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="moq">MOQ: Lowest first</option>
              </select>
            </div>
          </div>

          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`h-8 px-3 rounded-lg text-[12px] font-medium shrink-0 whitespace-nowrap transition-colors duration-150 cursor-pointer tabular-nums ${
                category === "all"
                  ? "bg-[#102119] text-[#f2ede4]"
                  : "bg-[#efe9df] text-[#4c534a] hover:text-[#1a1d19]"
              }`}
            >
              All ({plantSpeciesList.length})
            </button>
            {plantCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`h-8 px-3 rounded-lg text-[12px] font-medium shrink-0 whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  category === cat.slug
                    ? "bg-[#102119] text-[#f2ede4]"
                    : "bg-[#efe9df] text-[#4c534a] hover:text-[#1a1d19]"
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Photo-Forward Cards */}
        {filtered.length === 0 ? (
          <div className="bg-[#fdfbf7] rounded-2xl p-10 text-center border border-[#1f1b16]/10 space-y-3">
            <p className="text-[15px] font-medium text-[#1a1d19]">
              No matching species found
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setSunlight("all");
              }}
              className="h-9 px-4 rounded-lg bg-[#102119] text-[#f2ede4] text-[13px] font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sp) => (
              <article
                key={sp.id}
                className="bg-[#fdfbf7] rounded-2xl overflow-hidden border border-[#1f1b16]/10 hover:border-[#195e3d]/35 transition-colors duration-150 flex flex-col h-full"
              >
                <Link
                  href={`/plants/${sp.slug}`}
                  className="relative aspect-[4/3] bg-[#efe9df] block overflow-hidden"
                >
                  <Image
                    src={sp.image}
                    alt={sp.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                    <span className="text-[12px] font-mono text-[#d9a02e]">
                      {sp.botanicalName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#0c1812]/80 text-[#f2ede4] text-[11px] font-mono tabular-nums">
                      {sp.heightRange}
                    </span>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <Link href={`/plants/${sp.slug}`} className="block">
                      <h3 className="text-[17px] font-display font-medium text-[#1a1d19] hover:text-[#195e3d] leading-snug line-clamp-1">
                        {sp.name}
                      </h3>
                    </Link>

                    <div className="flex items-center justify-between text-[13px] tabular-nums">
                      <span className="font-mono font-medium text-[#102119]">
                        ₹{sp.wholesalePriceMin}–₹{sp.wholesalePriceMax}
                      </span>
                      <span className="text-[12px] text-[#6c7469] font-mono">
                        MOQ {sp.moq}+ • Retail ₹{sp.retailPriceMin}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-[12px] text-[#6c7469]">
                      <span className="inline-flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {sp.sunlight}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {sp.waterNeed}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1f1b16]/8 flex items-center justify-between gap-3">
                    <Link
                      href={`/plants/${sp.slug}`}
                      className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1"
                    >
                      <span>View spec</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(sp)}
                      className="h-9 px-3.5 rounded-lg bg-[#102119] hover:bg-[#195e3d] text-[#f2ede4] text-[12px] font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Quote</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
