import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { cityCorridors, getCityBySlug } from "@/data/cities";
import { plantCategories } from "@/data/categories";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildCityServiceSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OpenQuoteButton } from "@/components/sections/OpenQuoteButton";
import { BulkQuoteCalculator } from "@/components/sections/BulkQuoteCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export async function generateStaticParams() {
  return cityCorridors.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  return createPageMetadata({
    title: city.metaTitle,
    description: city.metaDesc,
    path: `/city/${city.slug}`,
    keywords: [
      ...city.keywords,
      ...city.cityAliases.map((a) => `plant nursery in ${a}`),
      ...city.cityAliases.map((a) => `best gardens in ${a}`),
    ],
    image:
      city.region === "Coastal AP"
        ? "/images/real/kadiam-all-india-truck-stacking.jpg"
        : "/images/nandi-nursery-panoramic-grounds.jpg",
    imageAlt: `Live plant nursery dispatch and gardens service for ${city.cityName}`,
  });
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const nearbyCities = cityCorridors
    .filter((c) => c.slug !== city.slug)
    .slice(0, 8);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: city.cityName, path: `/city/${city.slug}` },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildCityServiceSchema(city)} />
      <JsonLd data={buildFaqSchema(city.faqs)} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-[13px] font-medium text-[#d9a02e] tabular-nums">
            {city.region} India corridor • {city.distanceKm} km dispatch
          </p>
          <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] max-w-4xl leading-[1.1]">
            {city.headline}
          </h1>
          <p className="text-[#b8b4aa] text-[15px] max-w-3xl leading-relaxed">
            {city.narrative}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-[13px] max-w-4xl tabular-nums">
            <div className="bg-[#162b20] p-4 rounded-xl border border-white/10">
              <span className="text-[#8b887e] block text-[12px]">
                Transit window
              </span>
              <span className="text-[#f2ede4] font-medium flex items-center gap-2 mt-1">
                <Clock className="w-4 h-4 text-[#d9a02e]" strokeWidth={1.5} />
                {city.transitHours}
              </span>
            </div>
            <div className="bg-[#162b20] p-4 rounded-xl border border-white/10 sm:col-span-2">
              <span className="text-[#8b887e] block text-[12px]">
                Primary freight route
              </span>
              <span className="text-[#f2ede4] font-medium flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-[#d9a02e]" strokeWidth={1.5} />
                {city.highwayCorridor}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <OpenQuoteButton
              label={`Request ${city.cityName} quote`}
              presetNote={`Delivery Corridor: ${city.cityName}, ${city.state}`}
            />
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#f7f4ee]">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-5">
            <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
              Climate, soil &amp; areas served in {city.cityName}
            </h2>
            <p className="text-[14px] text-[#4c534a] leading-relaxed">
              <strong>Local soil:</strong> {city.localSoilType}.{" "}
              {city.localClimateNote}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {city.localitiesServed.map((loc) => (
                <span
                  key={loc}
                  className="px-2.5 py-1 rounded-md bg-[#f7f4ee] border border-[#1f1b16]/10 text-[12px] text-[#1a1d19]"
                >
                  {loc}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h3 className="text-[13px] font-medium text-[#195e3d] mb-2">
                  Most ordered stock
                </h3>
                <ul className="space-y-2 text-[13px] text-[#1a1d19]">
                  {city.topDemandCategories.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#195e3d] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[13px] font-medium text-[#195e3d] mb-2">
                  Project deployments
                </h3>
                <ul className="space-y-2 text-[13px] text-[#1a1d19]">
                  {city.popularProjects.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <MapPin
                        className="w-4 h-4 text-[#6c7469] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fdfbf7] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-4">
            <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
              Browse divisions for {city.cityName}
            </h2>
            <div className="space-y-2">
              {plantCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#f7f4ee] hover:bg-[#efe9df] border border-[#1f1b16]/8 text-[13px] font-medium text-[#1a1d19] transition-colors duration-150"
                >
                  <span>{cat.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 text-[#6c7469]" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 bg-[#f7f4ee]">
        <Container className="space-y-10">
          <BulkQuoteCalculator />

          <div className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[20px] font-display font-medium text-[#1a1d19]">
                Nearby &amp; pan-India delivery hubs
              </h2>
              <Link
                href="/locations"
                className="text-[13px] font-medium text-[#195e3d] hover:underline"
              >
                View all {cityCorridors.length} city corridors
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {nearbyCities.map((other) => (
                <Link
                  key={other.slug}
                  href={`/city/${other.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-[#f7f4ee] hover:bg-[#efe9df] border border-[#1f1b16]/10 text-[13px] text-[#1a1d19] transition-colors duration-150"
                >
                  {other.cityName}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {city.faqs.length > 0 && (
        <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
          <Container narrow>
            <h2 className="text-[26px] font-display font-medium text-[#1a1d19] mb-6 text-center">
              {city.cityName} dispatch FAQs
            </h2>
            <FaqAccordion items={city.faqs} />
          </Container>
        </section>
      )}

      <FinalCtaBanner />
    </div>
  );
}
