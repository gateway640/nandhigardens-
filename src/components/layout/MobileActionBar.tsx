"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#102119]/95 backdrop-blur-md border-t border-white/15 px-4 py-2.5">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${siteConfig.contact.phoneHref}`}
          className="h-11 rounded-lg bg-[#162b20] text-[#f2ede4] border border-white/15 text-[13px] font-medium flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4 text-[#d9a02e]" strokeWidth={1.5} />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 rounded-lg bg-[#195e3d] text-[#f2ede4] text-[13px] font-medium flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
