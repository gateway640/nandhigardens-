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
            className="bg-[#fdfbf7] rounded-xl border border-[#1f1b16]/10 overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium text-[#1a1d19] hover:text-[#195e3d] transition-colors duration-150 cursor-pointer"
            >
              <span className="text-[15px]">{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#6c7469] shrink-0 transition-transform duration-150 ${
                  isOpen ? "rotate-180 text-[#195e3d]" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-3 text-[14px] text-[#4c534a] leading-relaxed border-t border-[#1f1b16]/8 bg-[#f7f4ee]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
