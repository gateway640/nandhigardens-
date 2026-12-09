"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MessageCircle,
  FileSpreadsheet,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { useQuote } from "@/context/QuoteContext";

export function MobileActionBar() {
  const { items, openModal } = useQuote();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#102119]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${siteConfig.contact.phoneHref}`}
          className="h-10 rounded-lg bg-[#162b20] text-[#f2ede4] border border-white/12 text-[12px] font-medium flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-[#d9a02e]" strokeWidth={1.5} />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 rounded-lg bg-[#195e3d] text-[#f2ede4] text-[12px] font-medium flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openModal()}
          className="h-10 rounded-lg bg-[#d9a02e] text-[#102119] text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer tabular-nums"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Quote{items.length > 0 ? ` (${items.length})` : ""}</span>
        </button>
      </div>
    </div>
  );
}
