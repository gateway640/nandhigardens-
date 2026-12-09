"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Truck, ShieldCheck, MessageCircle } from "lucide-react";
import { cityCorridors } from "@/data/cities";
import { buildWhatsAppUrl } from "@/config/site";

type CategoryCalcKey =
  | "avenue-trees"
  | "palms"
  | "shrubs"
  | "grass"
  | "fruits";

const CATEGORY_PRESETS: Record<
  CategoryCalcKey,
  {
    label: string;
    subtitle: string;
    image: string;
    defaultQty: number;
    minQty: number;
    maxQty: number;
    step: number;
    unitPrice: number;
    capacityPer17ft: number;
    bagOptions: string[];
  }
> = {
  "avenue-trees": {
    label: "Avenue trees",
    subtitle: "6ft – 16ft",
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    defaultQty: 300,
    minQty: 50,
    maxQty: 5000,
    step: 25,
    unitPrice: 120,
    capacityPer17ft: 400,
    bagOptions: ['12" – 14" Heavy Bag', '18" Specimen Bag', "Hessian Root-Ball"],
  },
  palms: {
    label: "Palms",
    subtitle: "6ft – 22ft",
    image: "/images/luxury-garden-design-landscaping.jpg",
    defaultQty: 50,
    minQty: 10,
    maxQty: 600,
    step: 5,
    unitPrice: 950,
    capacityPer17ft: 75,
    bagOptions: ["Burlapped Root-Ball", '21" Container'],
  },
  shrubs: {
    label: "Shrubs",
    subtitle: "6\" – 12\" bags",
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    defaultQty: 2500,
    minQty: 250,
    maxQty: 25000,
    step: 250,
    unitPrice: 32,
    capacityPer17ft: 2200,
    bagOptions: ['6" Median Bag', '10" Flowering Bush'],
  },
  grass: {
    label: "Lawn turf",
    subtitle: "Sq. ft. rolls",
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    defaultQty: 5000,
    minQty: 500,
    maxQty: 50000,
    step: 500,
    unitPrice: 20,
    capacityPer17ft: 8000,
    bagOptions: ["Korean Velvet Rolls", "Bermuda 419 Turf"],
  },
  fruits: {
    label: "Fruit grafts",
    subtitle: "Early fruiting",
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    defaultQty: 500,
    minQty: 50,
    maxQty: 8000,
    step: 50,
    unitPrice: 68,
    capacityPer17ft: 950,
    bagOptions: ['8" Orchard Bag', '12" Fruiting Specimen'],
  },
};

export function BulkQuoteCalculator() {
  const [catKey, setCatKey] = useState<CategoryCalcKey>("avenue-trees");
  const [qty, setQty] = useState(300);
  const [bagSpec, setBagSpec] = useState('12" – 14" Heavy Bag');
  const [citySlug, setCitySlug] = useState(cityCorridors[0].slug);

  const preset = CATEGORY_PRESETS[catKey];

  const handleCatSelect = (key: CategoryCalcKey) => {
    setCatKey(key);
    setQty(CATEGORY_PRESETS[key].defaultQty);
    setBagSpec(CATEGORY_PRESETS[key].bagOptions[0]);
  };

  const calculation = useMemo(() => {
    const city =
      cityCorridors.find((c) => c.slug === citySlug) || cityCorridors[0];
    const truckloads = Math.max(1, Math.ceil(qty / preset.capacityPer17ft));
    const plantCost = qty * preset.unitPrice;
    const freightPerTruck = Math.round(Math.max(18500, city.distanceKm * 38));
    const totalFreight = truckloads * freightPerTruck;
    const truckType =
      qty > preset.capacityPer17ft * 2
        ? "32ft Racked Container"
        : qty > preset.capacityPer17ft
        ? "22ft Racked Container"
        : "17ft Eicher Racked";

    return {
      city,
      truckloads,
      truckType,
      plantCost,
      totalFreight,
      grandTotal: plantCost + totalFreight,
    };
  }, [qty, preset, citySlug]);

  const handleSendWhatsApp = () => {
    const msg = `Nandi Nursery & Gardens — Bulk Estimate
Category: ${preset.label}
Volume: ${qty.toLocaleString("en-IN")} ${
      catKey === "grass" ? "sq. ft." : "plants"
    } (${bagSpec})
Destination: ${calculation.city.cityName}, ${calculation.city.state}
Fleet: ${calculation.truckloads}x ${calculation.truckType}
Indicative Total: ₹${calculation.grandTotal.toLocaleString("en-IN")}`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10"
      id="truck-estimator-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f1b16]/10 pb-5 mb-6">
        <div>
          <span className="text-[12px] font-medium text-[#195e3d]">
            Cost &amp; truckload estimator
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-display font-medium text-[#1a1d19]">
            Estimate plants &amp; freight
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/10 text-[12px] text-[#4c534a] shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
          GST &amp; E-Way ready
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visual Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {(Object.keys(CATEGORY_PRESETS) as CategoryCalcKey[]).map(
              (key, idx) => {
                const p = CATEGORY_PRESETS[key];
                const active = catKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCatSelect(key)}
                    className={`rounded-xl overflow-hidden border text-left transition-colors duration-150 cursor-pointer ${
                      idx === 4 ? "col-span-2 sm:col-span-1" : ""
                    } ${
                      active
                        ? "border-[#102119] bg-[#102119] text-[#f2ede4]"
                        : "border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1a1d19] hover:bg-[#efe9df]"
                    }`}
                  >
                  <div className="relative aspect-[16/9] w-full bg-[#efe9df]">
                    <Image
                      src={p.image}
                      alt={p.label}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2.5">
                    <span className="block text-[12px] font-medium leading-tight">
                      {p.label}
                    </span>
                    <span
                      className={`block text-[11px] font-mono tabular-nums mt-0.5 ${
                        active ? "text-[#d9a02e]" : "text-[#6c7469]"
                      }`}
                    >
                      {p.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="calc-qty-range"
                className="text-[13px] font-medium text-[#1a1d19]"
              >
                Quantity ({catKey === "grass" ? "sq. ft." : "units"})
              </label>
              <input
                type="number"
                min={preset.minQty}
                max={preset.maxQty}
                step={preset.step}
                value={qty}
                onChange={(e) =>
                  setQty(
                    Math.min(
                      preset.maxQty,
                      Math.max(1, Number(e.target.value) || preset.minQty)
                    )
                  )
                }
                aria-label="Numeric target volume"
                className="w-28 h-9 px-3 rounded-lg border border-[#1f1b16]/15 font-mono text-[13px] text-right text-[#1a1d19] bg-[#f7f4ee] tabular-nums"
              />
            </div>
            <input
              id="calc-qty-range"
              type="range"
              min={preset.minQty}
              max={preset.maxQty}
              step={preset.step}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full accent-[#195e3d] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-bag-select"
                className="block text-[12px] text-[#6c7469] mb-1.5"
              >
                Packaging
              </label>
              <select
                id="calc-bag-select"
                value={bagSpec}
                onChange={(e) => setBagSpec(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] text-[#1a1d19]"
              >
                {preset.bagOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-city-select"
                className="block text-[12px] text-[#6c7469] mb-1.5"
              >
                Delivery city
              </label>
              <select
                id="calc-city-select"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] text-[#1a1d19]"
              >
                {cityCorridors.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.cityName} ({c.distanceKm} km)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Clean Output Summary */}
        <div className="lg:col-span-5 bg-[#102119] text-[#f2ede4] rounded-xl p-6 space-y-5 border border-white/10">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[12px] text-[#8b887e] block">
                {calculation.city.cityName} dispatch
              </span>
              <h3 className="text-[20px] font-display font-medium text-[#f2ede4]">
                {calculation.truckloads} × {calculation.truckType}
              </h3>
            </div>
            <Truck className="w-5 h-5 text-[#d9a02e]" strokeWidth={1.5} />
          </div>

          <div className="grid grid-cols-2 gap-3 text-[13px] tabular-nums">
            <div className="bg-[#162b20] p-3.5 rounded-lg border border-white/8">
              <span className="text-[12px] text-[#8b887e] block">
                Plant baseline
              </span>
              <span className="font-mono text-[16px] text-[#f2ede4]">
                ₹{calculation.plantCost.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="bg-[#162b20] p-3.5 rounded-lg border border-white/8">
              <span className="text-[12px] text-[#8b887e] block">
                Est. freight
              </span>
              <span className="font-mono text-[16px] text-[#f2ede4]">
                ₹{calculation.totalFreight.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-baseline pt-2 border-t border-white/10 tabular-nums">
            <span className="text-[13px] text-[#b8b4aa]">
              Estimated landed total
            </span>
            <span className="font-mono text-[#d9a02e] text-[24px] font-medium">
              ₹{calculation.grandTotal.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="w-full h-11 px-4 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>Send estimate on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
