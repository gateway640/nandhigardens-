"use client";

import React from "react";
import { Plus, FileSpreadsheet } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import type { PlantSpecies } from "@/data/species";

export function OpenQuoteButton({
  label = "Submit Commercial / Garden RFQ",
  presetNote = "",
  className = "px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm shadow-lg transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer",
}: {
  label?: string;
  presetNote?: string;
  className?: string;
}) {
  const { openModal } = useQuote();
  return (
    <button
      type="button"
      onClick={() => openModal(presetNote)}
      className={className}
    >
      <FileSpreadsheet className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}

export function AddSpeciesToQuoteButton({
  species,
  bagSize,
  qty,
  label = "Add to Quote Basket",
  className = "px-5 py-3 rounded-xl bg-[#0c1f17] hover:bg-emerald-900 text-white font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer",
}: {
  species: PlantSpecies;
  bagSize?: string;
  qty?: number;
  label?: string;
  className?: string;
}) {
  const { addToQuote, openModal } = useQuote();

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => addToQuote(species, bagSize, qty)}
        className={className}
      >
        <Plus className="w-4 h-4 text-amber-300" />
        <span>{label}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          addToQuote(species, bagSize, qty);
          openModal(`Inquiry regarding ${species.name} (${species.botanicalName})`);
        }}
        className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs transition-colors cursor-pointer"
      >
        Instant RFQ Now
      </button>
    </div>
  );
}
