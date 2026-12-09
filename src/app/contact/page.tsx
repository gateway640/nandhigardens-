import React from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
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
    { name: "Contact Desk", path: "/contact" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold block mb-2">
            COMMERCIAL BOQ &amp; GARDEN CONSULTATION
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            Contact {siteConfig.brandName}
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Connect directly with our agronomy and dispatch desk for live
            nursery video tours, itemized tender quotes, or home garden site
            consultations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs space-y-5">
            <h2 className="text-xl font-bold font-display text-stone-950 border-b border-stone-100 pb-3">
              Nursery Yard &amp; Direct Desk
            </h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-950 block">
                    Nursery &amp; Loading Yard:
                  </strong>
                  <span className="text-stone-600">
                    {siteConfig.location.streetAddress},{" "}
                    {siteConfig.location.locality}, {siteConfig.location.region}{" "}
                    – {siteConfig.location.postalCode},{" "}
                    {siteConfig.location.countryName}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-950 block">
                    Direct Phone / WhatsApp Desk:
                  </strong>
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="font-mono font-bold text-emerald-900 hover:underline block"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-950 block">
                    Email &amp; Tender BOQ Desk:
                  </strong>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-mono text-stone-700 hover:underline block"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.rfqEmail}`}
                    className="font-mono text-stone-500 hover:underline block text-xs"
                  >
                    {siteConfig.contact.rfqEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-950 block">
                    Operating Schedule:
                  </strong>
                  <span className="text-stone-600">
                    {siteConfig.contact.operatingHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Start WhatsApp Chat Now</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactBoqForm />
        </div>
      </section>
    </div>
  );
}
