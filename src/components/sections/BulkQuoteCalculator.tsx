"use client";

import React, { useState, useMemo } from "react";
import { Truck, Calculator, ShieldCheck, MessageCircle } from "lucide-react";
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
    label: "Avenue Trees",
    subtitle: "6ft – 16ft Caliper",
    defaultQty: 300,
    minQty: 50,
    maxQty: 5000,
    step: 25,
    unitPrice: 120,
    capacityPer17ft: 400,
    bagOptions: ['12" – 14" Heavy Bag', '18" Specimen Bag', "Hessian Root-Ball"],
  },
  palms: {
    label: "Specimen Palms",
    subtitle: "Architectural Grade",
    defaultQty: 50,
    minQty: 10,
    maxQty: 600,
    step: 5,
    unitPrice: 950,
    capacityPer17ft: 75,
    bagOptions: ["Burlapped Root-Ball", '21" Heavy Container'],
  },
  shrubs: {
    label: "Mass Shrubs",
    subtitle: "Medians & Borders",
    defaultQty: 2500,
    minQty: 250,
    maxQty: 25000,
    step: 250,
    unitPrice: 32,
    capacityPer17ft: 2200,
    bagOptions: ['6" Median Poly-Bag', '10" Flowering Bush'],
  },
  grass: {
    label: "Lawn Grass Turf",
    subtitle: "Sq. Ft. Sod Rolls",
    defaultQty: 5000,
    minQty: 500,
    maxQty: 50000,
    step: 500,
    unitPrice: 20,
    capacityPer17ft: 8000,
    bagOptions: ["Korean Velvet Rolls", "Bermuda 419 Sports Turf"],
  },
  fruits: {
    label: "Grafted Fruits",
    subtitle: "High-Density Orchards",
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
    const freightPerTruck = Math.round(
      Math.max(18500, city.distanceKm * 38)
    );
    const totalFreight = truckloads * freightPerTruck;
    const truckType =
      qty > preset.capacityPer17ft * 2
        ? "32ft Multi-Axle Racked Container"
        : qty > preset.capacityPer17ft
        ? "22ft Heavy Racked Container"
        : "17ft Eicher / Racked Carrier";

    return {
      city,
      truckloads,
      truckType,
      plantCost,
      freightPerTruck,
      totalFreight,
      grandTotal: plantCost + totalFreight,
    };
  }, [qty, preset, citySlug]);

  const handleSendWhatsApp = () => {
    const msg = `*NANDI NURSERY & GARDENS — CONTAINER & BULK ESTIMATE*
- Category: ${preset.label}
- Volume: ${qty.toLocaleString("en-IN")} ${
      catKey === "grass" ? "sq. ft." : "plants"
    } (${bagSpec})
- Destination: ${calculation.city.cityName}, ${calculation.city.state} (${
      calculation.city.distanceKm
    } km)
- Modeled Fleet: ${calculation.truckloads}x ${calculation.truckType}
- Est. Plant Baseline: ₹${calculation.plantCost.toLocaleString("en-IN")}
- Est. Freight Baseline: ₹${calculation.totalFreight.toLocaleString("en-IN")}

Please confirm live farm stock availability & formal GST quotation.`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-md"
      id="truck-estimator-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-900 mb-1 font-mono">
            <Calculator className="w-4 h-4 text-emerald-800" />
            <span>CONTAINER LOGISTICS &amp; VOLUME OPTIMIZER</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 font-display">
            Freight &amp; Truckload Volumetric Modeler
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl">
            Estimate multi-tier racked container requirements and landed
            farm-gate costs across major Indian highway corridors.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-100 border border-stone-200 text-xs font-mono shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-800" />
          <span className="font-semibold text-stone-800">
            GST &amp; E-Way Regulated
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="block text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 font-mono">
              1. Flora Classification
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {(Object.keys(CATEGORY_PRESETS) as CategoryCalcKey[]).map(
                (key) => {
                  const p = CATEGORY_PRESETS[key];
                  const active = catKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleCatSelect(key)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? "border-emerald-900 bg-[#0c1f17] text-white font-bold shadow-xs"
                          : "border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/60"
                      }`}
                    >
                      <span className="block text-xs">{p.label}</span>
                      <span className="text-[10px] opacity-75 font-mono block mt-0.5">
                        {p.subtitle}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="calc-qty-range"
                className="text-xs font-bold text-stone-900 uppercase tracking-wider font-mono"
              >
                2. Target Volume ({catKey === "grass" ? "Sq. Ft." : "Units"})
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
                className="w-28 px-3 py-1 rounded-lg border border-stone-300 font-mono text-sm font-bold text-right text-emerald-950"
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
              className="w-full accent-emerald-800 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
              <span>{preset.minQty.toLocaleString("en-IN")} min</span>
              <span>
                1 Truck ≈ {preset.capacityPer17ft.toLocaleString("en-IN")}
              </span>
              <span>{preset.maxQty.toLocaleString("en-IN")} max</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-bag-select"
                className="block text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 font-mono"
              >
                3. Bag / Root Packaging
              </label>
              <select
                id="calc-bag-select"
                value={bagSpec}
                onChange={(e) => setBagSpec(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium bg-white"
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
                className="block text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 font-mono"
              >
                4. Delivery Destination Corridor
              </label>
              <select
                id="calc-city-select"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium bg-white"
              >
                {cityCorridors.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.cityName}, {c.state} ({c.distanceKm} km)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="lg:col-span-5 bg-[#0c1f17] text-white rounded-2xl p-6 space-y-5 border border-emerald-900 shadow-xl">
          <div className="flex items-center justify-between border-b border-emerald-900 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                ESTIMATED FREIGHT &amp; PAYLOAD
              </span>
              <h3 className="text-lg font-bold font-display text-white">
                {calculation.city.cityName} Dispatch Plan
              </h3>
            </div>
            <Truck className="w-6 h-6 text-amber-300" />
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex justify-between items-center text-stone-300">
              <span>Recommended Fleet:</span>
              <span className="text-amber-300 font-bold text-right">
                {calculation.truckloads} × {calculation.truckType}
              </span>
            </div>
            <div className="flex justify-between items-center text-stone-300">
              <span>Transit Duration:</span>
              <span className="text-white font-semibold">
                {calculation.city.transitHours.split("(")[0]}
              </span>
            </div>
            <div className="flex justify-between items-center text-stone-300 pt-2 border-t border-emerald-900/70">
              <span>Est. Plant Farm-Gate Cost:</span>
              <span className="text-white font-bold">
                ₹{calculation.plantCost.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between items-center text-stone-300">
              <span>Est. Racked Container Freight:</span>
              <span className="text-white font-bold">
                ₹{calculation.totalFreight.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-emerald-800 text-sm">
              <span className="text-emerald-300 font-bold">
                Indicative Landed Total:
              </span>
              <span className="text-amber-300 font-extrabold text-lg">
                ₹{calculation.grandTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-stone-400 leading-relaxed">
            *Indicative baseline ex-GST for project budgeting. Exact rates vary
            by trunk caliper, mixed-load stacking, and seasonal diesel index.
          </p>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="w-full py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Lock This Estimate on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
