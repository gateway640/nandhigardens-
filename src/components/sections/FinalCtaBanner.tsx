import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { OpenQuoteButton } from "./OpenQuoteButton";

export function FinalCtaBanner({
  eyebrow = "Direct Farm-Gate Procurement & Garden Design Desk",
  heading = "Ready to Source Wholesale Nursery Stock or Build Your Garden?",
  subheading = "Share your Bill of Quantities (BOQ), villa lawn dimensions, or home garden wishlist. Our agronomy team delivers an itemized quote with live yard photos within 2–4 working hours.",
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
}) {
  return (
    <section className="bg-[#0c1f17] text-white py-16 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-700/60 font-mono">
          {eyebrow}
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto font-display leading-tight">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
          {subheading}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <OpenQuoteButton label="Submit Commercial / Garden RFQ" />
          <a
            href={buildWhatsAppUrl(
              "Hello Nandi Nursery & Gardens, I have an urgent plant procurement / garden landscaping inquiry."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95 border border-emerald-700"
          >
            <MessageCircle className="w-4 h-4 text-emerald-300" />
            <span>WhatsApp Desk ({siteConfig.contact.phoneDisplay})</span>
          </a>
          <a
            href={`tel:${siteConfig.contact.phoneHref}`}
            className="px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 font-bold text-sm flex items-center gap-2 border border-stone-700 font-mono"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
