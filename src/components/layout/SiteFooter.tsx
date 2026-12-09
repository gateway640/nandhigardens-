import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Truck, Clock } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { cityCorridors } from "@/data/cities";
import { pillarPages } from "@/data/pillars";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="bg-[#0c1812] text-[#b8b4aa] border-t border-white/10">
      <Container className="pt-14 pb-24 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/15 bg-white shrink-0">
                <Image
                  src={siteConfig.images.logo}
                  alt="Nandi Nursery and Gardens Seal"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="block font-display text-[17px] font-medium text-[#f2ede4]">
                  Nandi Nursery &amp; Gardens
                </span>
                <span className="block text-[12px] text-[#8b887e]">
                  Nandhi Nursery • Est. {siteConfig.foundedYear}
                </span>
              </div>
            </Link>

            <p className="text-[13px] text-[#b8b4aa] leading-relaxed max-w-sm">
              Direct-grower wholesale plant nursery and curated garden center
              supplying avenue trees, architectural palms, grafted fruits,
              flowering shrubs, lawn turf carpets, and turnkey landscapes across
              India.
            </p>

            <div className="space-y-2.5 text-[13px] tabular-nums">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="inline-flex items-center gap-2 text-[#f2ede4] hover:text-[#d9a02e] transition-colors duration-150"
                >
                  <Phone className="w-4 h-4 text-[#8b887e] shrink-0" strokeWidth={1.5} />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.secondaryPhoneHref}`}
                  className="inline-flex items-center gap-2 text-[#b8b4aa] hover:text-[#d9a02e] transition-colors duration-150"
                >
                  <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
                </a>
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 hover:text-[#f2ede4] transition-colors duration-150"
              >
                <Mail className="w-4 h-4 text-[#8b887e] shrink-0" strokeWidth={1.5} />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-[#8b887e] hover:text-[#f2ede4] transition-colors duration-150"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  {siteConfig.location.streetAddress},{" "}
                  {siteConfig.location.locality}, {siteConfig.location.region} –{" "}
                  {siteConfig.location.postalCode}
                </span>
              </a>
              <div className="flex items-center gap-2.5 text-[#8b887e]">
                <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>{siteConfig.contact.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[#f2ede4] text-[13px] font-medium border-b border-white/10 pb-2">
              Procurement &amp; garden hubs
            </h3>
            <ul className="space-y-2 text-[13px]">
              {pillarPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="hover:text-[#f2ede4] transition-colors duration-150 block"
                  >
                    {p.h1} {p.h1Accent}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/landscaping-services"
                  className="hover:text-[#f2ede4] transition-colors duration-150 block"
                >
                  Villa &amp; terrace garden design
                </Link>
              </li>
              <li>
                <Link
                  href="/wholesale-price-list"
                  className="hover:text-[#f2ede4] transition-colors duration-150 block"
                >
                  Wholesale &amp; retail rate card
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-quote-calculator"
                  className="hover:text-[#f2ede4] transition-colors duration-150 block"
                >
                  Freight &amp; truckload calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="hover:text-[#f2ede4] transition-colors duration-150 block"
                >
                  Horticultural &amp; care guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[#f2ede4] text-[13px] font-medium border-b border-white/10 pb-2">
              Botanical divisions
            </h3>
            <ul className="space-y-2 text-[13px]">
              {plantCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-[#f2ede4] transition-colors duration-150 block"
                  >
                    {cat.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/catalog"
                  className="text-[#d9a02e] hover:text-[#e5ae3e] font-medium transition-colors duration-150 block"
                >
                  View complete species catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[#f2ede4] text-[13px] font-medium border-b border-white/10 pb-2">
              Cities &amp; gardens
            </h3>
            <ul className="space-y-2 text-[13px]">
              {cityCorridors.slice(0, 10).map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/city/${city.slug}`}
                    className="hover:text-[#f2ede4] transition-colors duration-150 block"
                  >
                    {city.cityName}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/locations"
                  className="text-[#d9a02e] hover:underline font-medium transition-colors duration-150 block"
                >
                  All {cityCorridors.length} city hubs
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap"
                  className="text-[#f2ede4] hover:underline font-medium transition-colors duration-150 block"
                >
                  HTML index
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-[#8b887e]">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2 text-[#b8b4aa]">
              <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
              GST invoiced &amp; phytosanitary certified
            </span>
            <span className="inline-flex items-center gap-2 text-[#b8b4aa]">
              <Truck className="w-4 h-4" strokeWidth={1.5} />
              Multi-tier container fleet across 28 states
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d9a02e] hover:underline font-medium"
            >
              WhatsApp desk
            </a>
            <Link href="/sitemap.xml" className="hover:text-[#f2ede4]">
              XML sitemap
            </Link>
            <Link href="/llms.txt" className="hover:text-[#f2ede4]">
              llms.txt
            </Link>
            <Link href="/llms-full.txt" className="hover:text-[#f2ede4]">
              llms-full.txt
            </Link>
            <span>© {new Date().getFullYear()} {siteConfig.brandName}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
