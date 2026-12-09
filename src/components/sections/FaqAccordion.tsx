"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id || item.question}
            className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden transition-all shadow-2xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-stone-950 hover:text-emerald-900 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base font-display">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-emerald-800" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 bg-[#faf9f5]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
