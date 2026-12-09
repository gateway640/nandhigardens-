import React from "react";
import { Truck, ShieldCheck, CheckCircle2 } from "lucide-react";
import { createPageMetadata, buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CityCorridorExplorer } from "@/components/sections/CityCorridorExplorer";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title: "Pan-India Live Plant Transport & Racked Container Logistics",
  description:
    "How Nandi Nursery & Gardens transports bulk avenue trees, specimen palms, grafted fruit saplings & turf sod across all 28 Indian states with 98.4% survival using multi-tier racked trucks.",
  path: "/logistics",
  keywords: [
    "live plant transportation india",
    "racked container plant shipping",
    "phytosanitary clearance nursery india",
  ],
});

const fleetSpecs = [
  {
    name: "17-Foot Eicher / Tata 1109 Racked",
    payload: "350 – 500 Avenue Trees | ~2,000 Shrubs | 7,500 Sq. Ft. Turf",
    bestFor:
      "Regional villa drops, compact tech park entrances & city garden centers",
  },
  {
    name: "22-Foot Multi-Axle Covered Container",
    payload: "650 – 900 Trees | ~4,000 Shrubs | 12,000+ Sq. Ft. Turf",
    bestFor: "Township masterplans, resorts & state highway green corridors",
  },
  {
    name: "32-Foot Heavy Multi-Axle Trailer",
    payload: "1,100+ Mixed Trees & Shrubs | Tall 22ft Royal Palms",
    bestFor:
      "NHAI expressway tenders, multi-city orchard contracts & long-haul North/West routes",
  },
];

export default function LogisticsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Pan-India Logistics", path: "/logistics" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#0c1f17] text-white py-12 sm:py-16 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
            <Truck className="w-4 h-4" />
            <span>PAN-INDIA AGRICULTURAL FREIGHT NETWORK</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white max-w-4xl leading-tight">
            Nationwide Plant Transport &amp; Transit Survival Protocols
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Live plants fail in transit only when stacked carelessly. Our
            horizontal bamboo/steel decking, hydrogel root encapsulation, and
            full interstate permits achieve a 98.4% arrival survival rate across
            all 28 states.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-stone-950 mb-6">
            Container Fleet &amp; Payload Capacities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fleetSpecs.map((fleet) => (
              <div
                key={fleet.name}
                className="bg-white rounded-2xl p-6 border border-stone-200 shadow-2xs space-y-3"
              >
                <h3 className="text-lg font-bold font-display text-stone-950">
                  {fleet.name}
                </h3>
                <p className="text-xs font-mono text-emerald-900 font-bold bg-emerald-50 p-3 rounded-xl border border-emerald-200/70">
                  {fleet.payload}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  <strong>Ideal Deployment:</strong> {fleet.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h2 className="text-xl font-bold font-display text-stone-950 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-800" />
              Mandatory Compliance Paperwork Included
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>100% GST B2B Commercial Tax Invoices</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Portal-Verified Interstate E-Way Bills</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Agricultural Transit Phytosanitary Inspection Clearances
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-display text-stone-950">
              4-Step Live Cargo Preservation
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every root ball receives organic hydrogel moisture dipping 12 hours
              prior to dispatch, while delicate palm fronds are wrapped in
              breathable shade sleeves inside ventilated covered containers.
            </p>
          </div>
        </div>

        <CityCorridorExplorer />
      </section>

      <FinalCtaBanner />
    </div>
  );
}
