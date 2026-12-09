"use client";

import React from "react";
import { Plus, FileSpreadsheet } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import type { PlantSpecies } from "@/data/species";

export function OpenQuoteButton({
  label = "Submit quotation request",
  presetNote = "",
  className = "h-11 px-6 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer",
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
      <FileSpreadsheet className="w-4 h-4 shrink-0" strokeWidth={1.5} />
      <span>{label}</span>
    </button>
  );
}

export function AddSpeciesToQuoteButton({
  species,
  bagSize,
  qty,
  label = "Add to quote",
  className = "h-10 px-4 rounded-lg bg-[#102119] hover:bg-[#195e3d] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer",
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
        <Plus className="w-4 h-4" strokeWidth={1.5} />
        <span>{label}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          addToQuote(species, bagSize, qty);
          openModal(
            `Inquiry regarding ${species.name} (${species.botanicalName})`
          );
        }}
        className="h-10 px-4 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] transition-colors duration-150 cursor-pointer"
      >
        Request rate
      </button>
    </div>
  );
}
