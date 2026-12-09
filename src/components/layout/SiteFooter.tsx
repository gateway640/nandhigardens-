import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Truck, Clock } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { cityCorridors } from "@/data/cities";
import { pillarPages } from "@/data/pillars";

export function SiteFooter() {
  return (
    <footer className="bg-[#091812] text-stone-300 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-700/70 bg-white shrink-0">
                <Image
                  src={siteConfig.images.logo}
                  alt="Nandi Nursery and Gardens Seal Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="block font-display text-lg font-extrabold text-white tracking-tight">
                  Nandi Nursery &amp; Gardens
                </span>
                <span className="block text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                  Nandhi Nursery • Est. {siteConfig.foundedYear}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              India&apos;s trusted direct-grower wholesale nursery and curated
              garden center. Supplying avenue trees, architectural palms,
              grafted fruit saplings, flowering shrubs, fresh turf carpets,
              indoor biophilic plants &amp; turnkey villa garden landscaping
              nationwide.
            </p>

            <div className="space-y-2 text-xs font-mono">
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="flex items-center gap-2 text-emerald-300 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 text-stone-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2 text-stone-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {siteConfig.location.streetAddress},{" "}
                  {siteConfig.location.locality}, {siteConfig.location.region} –{" "}
                  {siteConfig.location.postalCode}
                </span>
              </div>
              <div className="flex items-center gap-2 text-stone-400">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{siteConfig.contact.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Procurement & Garden Pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-white text-xs font-bold tracking-widest uppercase border-b border-stone-800 pb-2 font-mono">
              Nursery &amp; Garden Hubs
            </h3>
            <ul className="space-y-2 text-xs">
              {pillarPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="text-stone-400 hover:text-emerald-300 transition-colors block"
                  >
                    {p.h1} {p.h1Accent}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/landscaping-services"
                  className="text-stone-400 hover:text-emerald-300 transition-colors block"
                >
                  Villa &amp; Terrace Garden Design
                </Link>
              </li>
              <li>
                <Link
                  href="/wholesale-price-list"
                  className="text-stone-400 hover:text-emerald-300 transition-colors block"
                >
                  Wholesale &amp; Retail Price List
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-quote-calculator"
                  className="text-stone-400 hover:text-emerald-300 transition-colors block"
                >
                  Freight &amp; Truckload Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="text-stone-400 hover:text-emerald-300 transition-colors block"
                >
                  Horticultural &amp; Care Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 8 Botanical Production Divisions */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-white text-xs font-bold tracking-widest uppercase border-b border-stone-800 pb-2 font-mono">
              Botanical Divisions
            </h3>
            <ul className="space-y-2 text-xs">
              {plantCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-stone-400 hover:text-emerald-300 transition-colors block"
                  >
                    {cat.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/catalog"
                  className="text-amber-300 hover:text-amber-200 font-semibold transition-colors block pt-1"
                >
                  Browse Full 24+ Species Index →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Regional Delivery Corridors */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-white text-xs font-bold tracking-widest uppercase border-b border-stone-800 pb-2 font-mono">
              Supply Corridors
            </h3>
            <ul className="space-y-2 text-xs">
              {cityCorridors.slice(0, 8).map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/city/${city.slug}`}
                    className="text-stone-400 hover:text-emerald-300 transition-colors block"
                  >
                    {city.cityName} Delivery
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/sitemap"
                  className="text-stone-300 hover:text-white font-semibold transition-colors block pt-1"
                >
                  Complete HTML Sitemap →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Compliance & Copyright Strip */}
        <div className="mt-12 pt-6 border-t border-stone-800/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] text-stone-400">
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <span className="flex items-center gap-1.5 text-stone-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              GST Invoiced &amp; Phytosanitary Certified
            </span>
            <span className="flex items-center gap-1.5 text-stone-300">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              Pan-India Racked Containers &amp; Local Delivery
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 font-semibold"
            >
              WhatsApp Sourcing Desk
            </a>
            <Link href="/sitemap.xml" className="hover:text-white">
              XML Sitemap
            </Link>
            <Link href="/llms.txt" className="hover:text-white">
              AI Index (llms.txt)
            </Link>
            <span>
              © {new Date().getFullYear()} {siteConfig.brandName}.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
