import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildContactPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactBoqForm } from "@/components/sections/ContactBoqForm";

export const metadata = createPageMetadata({
  title: "Contact Sourcing Desk & Garden Center | Nandi Nursery & Gardens",
  description:
    "Contact Nandi Nursery & Gardens (Nandhi Nursery) for wholesale bulk plant quotations, villa garden landscaping consultations, and pan-India truck dispatch.",
  path: "/contact",
  keywords: [
    "contact nandi nursery",
    "nandhi nursery phone number",
    "wholesale plants quotation rfq",
  ],
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildContactPageSchema()} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            Commercial BOQ &amp; garden desk
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Contact {siteConfig.brandName}
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Reach our agronomy and dispatch desk directly for live nursery
            walkthroughs, itemized tender quotes, or residential landscaping
            visits.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-5">
            <h2 className="text-[20px] font-display font-medium text-[#1a1d19] border-b border-[#1f1b16]/10 pb-3">
              Nursery yard &amp; direct desk
            </h2>

            <div className="space-y-4 text-[13px]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#195e3d] shrink-0 mt-1" strokeWidth={1.5} />
                <div className="space-y-1.5">
                  <strong className="text-[#1a1d19] font-medium block">
                    Nursery &amp; loading yard
                  </strong>
                  <span className="text-[#4c534a] block">
                    {siteConfig.location.streetAddress},{" "}
                    {siteConfig.location.locality}, {siteConfig.location.region}{" "}
                    – {siteConfig.location.postalCode},{" "}
                    {siteConfig.location.countryName}
                  </span>
                  <a
                    href={siteConfig.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#195e3d] hover:underline"
                  >
                    <span>Open exact location in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#195e3d] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <strong className="text-[#1a1d19] font-medium block">
                    Direct phone &amp; WhatsApp
                  </strong>
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="font-mono text-[#195e3d] hover:underline block tabular-nums"
                  >
                    {siteConfig.contact.phoneDisplay} (Mogalapu Hari Chandra Prasad)
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.secondaryPhoneHref}`}
                    className="font-mono text-[#195e3d] hover:underline block tabular-nums mt-0.5"
                  >
                    {siteConfig.contact.secondaryPhoneDisplay} (Mogalapu Tharun Teja)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#195e3d] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <strong className="text-[#1a1d19] font-medium block">
                    Email &amp; RFQ desk
                  </strong>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-mono text-[#4c534a] hover:underline block"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.rfqEmail}`}
                    className="font-mono text-[#6c7469] hover:underline block text-[12px]"
                  >
                    {siteConfig.contact.rfqEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#195e3d] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <strong className="text-[#1a1d19] font-medium block">
                    Operating hours
                  </strong>
                  <span className="text-[#4c534a]">
                    {siteConfig.contact.operatingHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 rounded-lg bg-[#195e3d] hover:bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>Start WhatsApp chat</span>
              </a>
              <a
                href={siteConfig.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 rounded-lg bg-[#f7f4ee] hover:bg-[#efe9df] text-[#102119] font-medium text-[13px] border border-[#1f1b16]/15 inline-flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <MapPin className="w-4 h-4 text-[#195e3d]" strokeWidth={1.5} />
                <span>Google Maps Pin</span>
              </a>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#1f1b16]/10">
              <Image
                src={siteConfig.images.entranceBoard}
                alt="Nandi Nursery and Gardens entrance gate on Veeravaram - Dulla Rd Kadiam"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactBoqForm />
          </div>
        </Container>
      </section>
    </div>
  );
}
