import React from "react";
import Image from "next/image";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { cityCorridors } from "@/data/cities";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildLogisticsServiceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
    name: "17-foot Eicher / Tata 1109 racked",
    payload: "350 – 500 avenue trees • ~2,000 shrubs • 7,500 sq. ft. turf",
    bestFor:
      "Regional villa drops, compact tech park entrances, and city garden centers",
  },
  {
    name: "22-foot multi-axle covered container",
    payload: "650 – 900 trees • ~4,000 shrubs • 12,000+ sq. ft. turf",
    bestFor: "Township masterplans, resorts, and state highway green corridors",
  },
  {
    name: "32-foot heavy multi-axle trailer",
    payload: "1,100+ mixed trees & shrubs • Tall 22ft Royal Palms",
    bestFor:
      "NHAI expressway tenders, multi-city orchard contracts, and long-haul North/West routes",
  },
];

export default function LogisticsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Logistics", path: "/logistics" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildLogisticsServiceSchema(cityCorridors)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-4">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e]">
            Pan-India agricultural freight network
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            Nationwide plant transport &amp; transit protocols
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-2xl leading-relaxed">
            Horizontal bamboo and steel racking, hydrogel root conditioning,
            and complete interstate permits protect live foliage across all 28
            states at a 98.4% survival index.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-[26px] font-display font-medium text-[#1a1d19]">
              Container fleet &amp; payload capacities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fleetSpecs.map((fleet) => (
                <div
                  key={fleet.name}
                  className="bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3"
                >
                  <h3 className="text-[18px] font-display font-medium text-[#1a1d19]">
                    {fleet.name}
                  </h3>
                  <p className="text-[12px] font-mono tabular-nums text-[#195e3d] bg-[#f7f4ee] p-3 rounded-lg border border-[#1f1b16]/8">
                    {fleet.payload}
                  </p>
                  <p className="text-[13px] text-[#4c534a] leading-relaxed">
                    {fleet.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h2 className="text-[20px] font-display font-medium text-[#1a1d19] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#195e3d]" strokeWidth={1.5} />
                Included transit compliance
              </h2>
              <ul className="space-y-2 text-[14px] text-[#4c534a]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>100% GST B2B commercial tax invoices</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>Portal-verified interstate E-Way bills</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <span>Agricultural transit phytosanitary clearance</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
                Pre-dispatch cargo preservation
              </h2>
              <p className="text-[14px] text-[#4c534a] leading-relaxed">
                Root balls absorb organic seaweed and hydrogel moisture 12 hours
                prior to loading, while palm crowns travel inside breathable
                shade-cloth sleeves inside ventilated covered containers.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-[26px] font-display font-medium text-[#1a1d19]">
              Live loading &amp; dispatch from Kadiam yard
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  src: "/images/real/kadiam-palm-truck-loading-crew.jpg",
                  title: "Tall palm crane & crew loading",
                  alt: "Nursery workers carefully loading tall palms onto a commercial carrier in Kadiam",
                },
                {
                  src: "/images/real/kadiam-all-india-truck-stacking.jpg",
                  title: "Multi-layer root-bag interlocking",
                  alt: "Stacked nursery grow bags packed inside an open transport truck",
                },
                {
                  src: "/images/real/kadiam-all-india-permit-carrier.jpg",
                  title: "All-India Permit goods fleet",
                  alt: "All-India Permit commercial truck loaded with live nursery plants in Kadiam",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#102119]"
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/80 via-transparent to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 text-[16px] font-display font-medium text-[#f2ede4]">
                    {card.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <CityCorridorExplorer />
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
