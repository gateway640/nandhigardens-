import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Sprout, Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  createPageMetadata,
  buildBreadcrumbSchema,
  buildVideoObjectSchema,
  buildNurseryGallerySchema,
  buildAboutPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { VideoTourShowcase } from "@/components/sections/VideoTourShowcase";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";

export const metadata = createPageMetadata({
  title:
    "About Nandi Nursery & Gardens (Nandhi Nursery) | 500+ Acres Horticulture Legacy",
  description:
    "Discover Nandi Nursery & Gardens: our heritage emblem, 500+ acres of alluvial cultivation, shade-house acclimatization, grafted mother orchards & pan-India logistics.",
  path: "/about",
  keywords: [
    "about nandi nursery and gardens",
    "nandhi nursery heritage",
    "horticulture farm india",
  ],
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <div>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildVideoObjectSchema()} />
      <JsonLd data={buildNurseryGallerySchema()} />
      <JsonLd data={buildAboutPageSchema()} />

      <section className="bg-[#102119] text-[#f2ede4] py-16 border-b border-white/10">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Breadcrumbs items={breadcrumbs} dark />
            <p className="text-[13px] font-medium text-[#d9a02e] tabular-nums">
              Established {siteConfig.foundedYear} • Nursery &amp; gardens
            </p>
            <h1 className="text-[32px] sm:text-[44px] font-display font-medium text-[#f2ede4] leading-[1.1]">
              Rooted in botanical tradition, built for India&apos;s landscapes
            </h1>
            <p className="text-[#b8b4aa] text-[15px] leading-relaxed">
              {siteConfig.brandName} (also searched as Nandhi Nursery &amp;
              Gardens) combines open-field alluvial agronomy with structured
              horticultural grading for highway contractors, landscape
              architects, and homeowners.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-52 h-52 rounded-full overflow-hidden border border-white/15 bg-white">
              <Image
                src={siteConfig.images.logo}
                alt="Nandi Nursery and Gardens Official Seal"
                fill
                priority
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <VideoTourShowcase />

      {/* Leadership & Heritage */}
      <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium text-[#195e3d]">
                Nursery leadership
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-display font-medium text-[#1a1d19]">
                Meet our founders in Kadiam
              </h2>
            </div>
            <a
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#195e3d] hover:underline inline-flex items-center gap-1.5"
            >
              <MapPin className="w-4 h-4" strokeWidth={1.5} />
              <span>Visit us on Google Maps</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.founders.map((founder) => (
              <div
                key={founder.name}
                className="bg-[#f7f4ee] rounded-2xl overflow-hidden border border-[#1f1b16]/10 flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-[#efe9df]">
                  <Image
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role} at Nandi Nursery and Gardens`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[12px] font-medium text-[#195e3d] block">
                    {founder.role}
                  </span>
                  <h3 className="text-[20px] font-display font-medium text-[#1a1d19]">
                    {founder.name}
                  </h3>
                  <div className="pt-1 space-y-1 text-[13px] tabular-nums">
                    <a
                      href={`tel:${founder.phoneHref}`}
                      className="inline-flex items-center gap-2 text-[#195e3d] font-mono hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{founder.phone}</span>
                    </a>
                    {"email" in founder && founder.email ? (
                      <a
                        href={`mailto:${founder.email}`}
                        className="flex items-center gap-2 text-[#4c534a] font-mono text-[12px] hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>{founder.email}</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-[#f7f4ee] rounded-2xl overflow-hidden border border-[#1f1b16]/10 flex flex-col">
              <div className="relative aspect-[4/5] bg-[#efe9df]">
                <Image
                  src={siteConfig.images.templeShrine}
                  alt="Sacred shrine near NandinaBabu Temple at Nandi Nursery Kadiam"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[12px] font-medium text-[#195e3d] block">
                  Kadiam landmark
                </span>
                <h3 className="text-[20px] font-display font-medium text-[#1a1d19]">
                  Veeravaram - Dulla Rd
                </h3>
                <p className="text-[13px] text-[#4c534a] leading-relaxed">
                  {siteConfig.location.streetAddress},{" "}
                  {siteConfig.location.locality},{" "}
                  {siteConfig.location.region} –{" "}
                  {siteConfig.location.postalCode}
                </p>
                <Link
                  href="/contact"
                  className="inline-block text-[13px] font-medium text-[#195e3d] hover:underline pt-1"
                >
                  Directions &amp; inquiry desk
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-[#fdfbf7] border-t border-[#1f1b16]/10">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mother-orchard grafting",
                body: "Every mango, guava, citrus, and coconut sapling comes from indexed high-yield mother blocks for true fruit quality and early fruiting.",
              },
              {
                title: "Alluvial root integrity",
                body: "Cultivated in balanced pH 6.5–7.2 alluvial loam rather than loose dust—producing cohesive root balls that establish swiftly.",
              },
              {
                title: "Wholesale & retail parity",
                body: "Whether loading 32-foot highway containers or curating 15 balcony pots, every client receives botanical labeling and clear aftercare.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#f7f4ee] rounded-2xl p-6 border border-[#1f1b16]/10 space-y-3"
              >
                <Sprout className="w-5 h-5 text-[#195e3d]" strokeWidth={1.5} />
                <h2 className="text-[19px] font-display font-medium text-[#1a1d19]">
                  {pillar.title}
                </h2>
                <p className="text-[13px] text-[#4c534a] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                src: "/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg",
                alt: "Sculpted spiral Ficus bonsai trees in Nandi Nursery field beds",
                label: "Spiral Ficus Bonsai",
              },
              {
                src: "/images/real/kadiam-ficus-cloud-bonsai-specimens.jpg",
                alt: "Multi-cloud burlap root-balled Ficus topiary trees",
                label: "Cloud Topiary Stock",
              },
              {
                src: "/images/real/kadiam-licuala-grandis-fan-palm.jpg",
                alt: "Ruffled Licuala fan palms arranged in grow bags",
                label: "Licuala & Fan Palms",
              },
              {
                src: "/images/real/kadiam-grafted-mango-fruiting-saplings.jpg",
                alt: "Fruiting grafted mango plants in black nursery polybags",
                label: "Fruiting Mango Grafts",
              },
            ].map((photo) => (
              <div
                key={photo.label}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#1f1b16]/10 bg-[#f7f4ee]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1812]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 text-[14px] font-display font-medium text-[#f2ede4]">
                  {photo.label}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[#f7f4ee] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
                Operational quality standards
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#4c534a]">
                {[
                  "Botanical species tagging and trunk caliper grading before dispatch",
                  "Organic neem cake, seaweed extract, and hydrogel root conditioning",
                  "GST invoicing, portal E-Way bills, and phytosanitary permits",
                  "Dedicated villa lawn, terrace setup, and corporate greenery teams",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#195e3d] shrink-0 mt-1"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#1f1b16]/10">
              <Image
                src="/images/real/nandi-nursery-kadiam-entrance-board.jpg"
                alt="Nandi Nursery and Gardens official entrance gate with Telugu board in Kadiam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
