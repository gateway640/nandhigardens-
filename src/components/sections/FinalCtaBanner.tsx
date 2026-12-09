import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { OpenQuoteButton } from "./OpenQuoteButton";
import { Container } from "@/components/ui/Container";

export function FinalCtaBanner({
  heading = "Get farm-gate pricing or book a garden consultation",
  subheading = "Send your plant list or lawn area — quote returned within 2–4 hours.",
}: {
  heading?: string;
  subheading?: string;
}) {
  return (
    <section className="bg-[#102119] text-[#f2ede4] py-16 border-t border-white/10">
      <Container narrow className="text-center space-y-5">
        <h2 className="text-[28px] sm:text-[38px] font-display font-medium text-[#f2ede4] leading-[1.12]">
          {heading}
        </h2>
        <p className="text-[14px] text-[#b8b4aa] max-w-lg mx-auto">
          {subheading}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <OpenQuoteButton
            label="Request quotation"
            className="h-11 px-6 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
          />
          <a
            href={buildWhatsAppUrl(
              "Hello Nandi Nursery & Gardens, I have a plant procurement or garden landscaping inquiry."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-lg bg-[#162b20] hover:bg-[#1e372a] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2 border border-white/12 transition-colors duration-150"
          >
            <MessageCircle className="w-4 h-4 text-[#b8b4aa]" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>
          <a
            href={`tel:${siteConfig.contact.phoneHref}`}
            className="h-11 px-5 rounded-lg bg-[#0c1812] hover:bg-[#162b20] text-[#b8b4aa] hover:text-[#f2ede4] font-mono text-[13px] inline-flex items-center gap-2 border border-white/10 transition-colors duration-150 tabular-nums"
          >
            <Phone className="w-4 h-4" strokeWidth={1.5} />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
