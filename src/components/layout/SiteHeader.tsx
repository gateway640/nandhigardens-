"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  Calculator,
  FileSpreadsheet,
  Menu,
  X,
  Sprout,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { useQuote } from "@/context/QuoteContext";

export function SiteHeader() {
  const pathname = usePathname();
  const { items, openModal } = useQuote();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = (href: string) =>
    `px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
      pathname === href
        ? "text-emerald-950 bg-emerald-100/80 font-bold"
        : "text-stone-700 hover:text-stone-950 hover:bg-stone-100"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full shadow-xs">
      {/* Top Announcement & Sourcing Bar */}
      <div className="bg-[#0b1f16] text-stone-200 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px]">
          <p className="truncate text-stone-300 flex items-center gap-2">
            <Sprout className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-semibold text-white">
              {siteConfig.metrics.acreage} Acres Wholesale &amp; Garden Center
            </span>
            <span className="hidden md:inline text-stone-400">
              — Direct Farm-Gate Bulk Plants, Turf &amp; Custom Home Gardens Pan-India
            </span>
          </p>

          <div className="flex items-center gap-3.5 shrink-0 whitespace-nowrap">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hidden lg:flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono">{siteConfig.contact.email}</span>
            </a>
            <span className="text-emerald-900 hidden lg:inline">|</span>
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="flex items-center gap-1.5 text-emerald-300 hover:text-white font-bold transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <span className="text-emerald-900 hidden sm:inline">|</span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-emerald-900/20 shadow-xs bg-white shrink-0">
              <Image
                src={siteConfig.images.logo}
                alt="Nandi Nursery and Gardens Official Seal Logo"
                fill
                sizes="56px"
                priority
                className="object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-extrabold text-emerald-950 tracking-tight group-hover:text-emerald-800 transition-colors">
                Nandi Nursery &amp; Gardens
              </span>
              <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-semibold">
                Wholesale Supply &amp; Garden Center
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-1 text-xs font-semibold"
          >
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/catalog" className={navLinkClass("/catalog")}>
              Plant Catalog
            </Link>

            {/* Production Lines Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  pathname.startsWith("/category")
                    ? "text-emerald-950 bg-emerald-100/80 font-bold"
                    : "text-stone-700 hover:text-stone-950 hover:bg-stone-100"
                }`}
              >
                <span>Plant Divisions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-150 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-1.5 w-84 z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 p-2.5">
                    <div className="text-[10px] font-extrabold text-stone-400 px-3 py-1.5 uppercase tracking-wider border-b border-stone-100 font-mono">
                      8 Wholesale &amp; Garden Divisions
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {plantCategories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/category/${cat.slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className="w-full px-3 py-2 rounded-xl text-xs text-stone-700 hover:text-emerald-950 hover:bg-emerald-50/80 flex items-center justify-between transition-colors"
                        >
                          <span className="font-semibold">{cat.shortTitle}</span>
                          <span className="text-[10px] text-stone-400 font-mono truncate max-w-[125px]">
                            {cat.typicalMoq.split("(")[0]}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/landscaping-services"
              className={navLinkClass("/landscaping-services")}
            >
              Garden &amp; Landscaping
            </Link>
            <Link
              href="/wholesale-price-list"
              className={navLinkClass("/wholesale-price-list")}
            >
              Price Matrix
            </Link>
            <Link href="/logistics" className={navLinkClass("/logistics")}>
              Logistics
            </Link>
            <Link href="/guides" className={navLinkClass("/guides")}>
              Guides
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/bulk-quote-calculator"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-stone-700 hover:text-stone-950 bg-stone-100 hover:bg-stone-200/80 transition-colors border border-stone-200"
              title="Estimate Container Payload & Freight"
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-800" />
              <span>Freight Calc</span>
            </Link>

            <button
              type="button"
              onClick={() => openModal()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0c1f17] hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition-all active:scale-95 border border-emerald-900 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" />
              <span>
                Request Quote
                {items.length > 0 ? ` (${items.length})` : ""}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 border border-stone-200"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto shadow-xl">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                { label: "Home", href: "/" },
                { label: "Plant Catalog", href: "/catalog" },
                { label: "Garden & Landscaping", href: "/landscaping-services" },
                { label: "Price Matrix", href: "/wholesale-price-list" },
                { label: "Freight Calculator", href: "/bulk-quote-calculator" },
                { label: "Pan-India Logistics", href: "/logistics" },
                { label: "Plant Care Guides", href: "/guides" },
                { label: "About & Video Tour", href: "/about" },
                { label: "Contact Sourcing Desk", href: "/contact" },
                { label: "Full Sitemap", href: "/sitemap" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-stone-50 hover:bg-emerald-50 text-stone-800 border border-stone-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-2 border-t border-stone-100">
              <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold mb-2">
                Plant Categories
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {plantCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-2.5 py-2 rounded-lg text-emerald-950 bg-emerald-50/70 hover:bg-emerald-100 font-medium truncate"
                  >
                    {cat.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
