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
  Menu,
  X,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { plantCategories } from "@/data/categories";
import { useQuote } from "@/context/QuoteContext";
import { Container } from "@/components/ui/Container";

export function SiteHeader() {
  const pathname = usePathname();
  const { items, openModal } = useQuote();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = (href: string) =>
    `px-3 py-2 rounded-lg text-[14px] font-medium transition-colors duration-150 whitespace-nowrap ${
      pathname === href
        ? "text-[#102119] bg-[#efe9df]"
        : "text-[#4c534a] hover:text-[#1a1d19] hover:bg-[#efe9df]/60"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Sourcing Bar */}
      <div className="bg-[#0c1812] text-[#b8b4aa] border-b border-white/10">
        <Container className="h-9 flex items-center justify-between gap-3 text-[12px]">
          <p className="truncate min-w-0">
            <span className="text-[#f2ede4] font-medium">
              {siteConfig.metrics.acreage} acres nursery
            </span>
            <span className="hidden md:inline text-[#8b887e]">
              {" "}
              — Direct wholesale supply &amp; curated home gardens pan-India
            </span>
          </p>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 whitespace-nowrap tabular-nums">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hidden lg:inline-flex items-center gap-2 hover:text-[#f2ede4] transition-colors duration-150"
            >
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="inline-flex items-center gap-1.5 text-[#f2ede4] font-medium hover:text-[#d9a02e] transition-colors duration-150"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden xs:inline sm:inline">
                {siteConfig.contact.phoneDisplay}
              </span>
              <span className="sm:hidden">Call</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#d9a02e] hover:text-[#e5ae3e] font-medium transition-colors duration-150"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>WhatsApp</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#1f1b16]/10">
        <Container className="h-16 flex items-center justify-between gap-3">
          {/* Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#1f1b16]/15 bg-white shrink-0">
              <Image
                src={siteConfig.images.logo}
                alt="Nandi Nursery and Gardens Seal"
                fill
                sizes="44px"
                priority
                className="object-cover"
              />
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-display text-[15px] sm:text-[17px] font-medium text-[#102119] tracking-[-0.015em] truncate">
                Nandi Nursery &amp; Gardens
              </span>
              <span className="block text-[11px] sm:text-[12px] text-[#6c7469] truncate">
                Wholesale &amp; Garden Center
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <Link href="/catalog" className={navLinkClass("/catalog")}>
              Catalog
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[14px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  pathname.startsWith("/category")
                    ? "text-[#102119] bg-[#efe9df]"
                    : "text-[#4c534a] hover:text-[#1a1d19] hover:bg-[#efe9df]/60"
                }`}
              >
                <span>Divisions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-[#fdfbf7] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-[#1f1b16]/10 p-2">
                    <div className="px-3 py-2 text-[12px] font-medium text-[#6c7469] border-b border-[#1f1b16]/8">
                      8 botanical divisions
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {plantCategories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/category/${cat.slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className="w-full px-3 py-2 rounded-lg text-[13px] text-[#1a1d19] hover:bg-[#efe9df] flex items-center justify-between transition-colors duration-150"
                        >
                          <span className="font-medium">{cat.shortTitle}</span>
                          <span className="text-[12px] text-[#6c7469] font-mono tabular-nums">
                            {cat.typicalMoq.split("(")[0].trim()}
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
              Garden design
            </Link>
            <Link href="/locations" className={navLinkClass("/locations")}>
              Locations
            </Link>
            <Link
              href="/wholesale-price-list"
              className={navLinkClass("/wholesale-price-list")}
            >
              Price card
            </Link>
            <Link href="/guides" className={navLinkClass("/guides")}>
              Guides
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex px-3 py-2 rounded-lg text-[14px] font-medium text-[#4c534a] hover:text-[#1a1d19] transition-colors duration-150"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => openModal()}
              className="hidden sm:inline-flex items-center h-9 px-4 rounded-lg bg-[#102119] hover:bg-[#195e3d] text-[#f2ede4] font-medium text-[13px] transition-colors duration-150 cursor-pointer tabular-nums"
            >
              Request quote{items.length > 0 ? ` (${items.length})` : ""}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[#1f1b16]/15 text-[#1a1d19] bg-[#f7f4ee]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#fdfbf7] border-t border-[#1f1b16]/10 py-4 max-h-[75vh] overflow-y-auto shadow-lg">
            <Container className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-[13px] font-medium">
                {[
                  { label: "Home", href: "/" },
                  { label: "Plant catalog", href: "/catalog" },
                  { label: "Cities & locations", href: "/locations" },
                  { label: "Garden design", href: "/landscaping-services" },
                  { label: "Price card", href: "/wholesale-price-list" },
                  { label: "Freight calculator", href: "/bulk-quote-calculator" },
                  { label: "Logistics", href: "/logistics" },
                  { label: "Guides", href: "/guides" },
                  { label: "About & tour", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-lg bg-[#f7f4ee] border border-[#1f1b16]/8 text-[#1a1d19]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-[#1f1b16]/10">
                <p className="text-[12px] text-[#6c7469] mb-2">
                  Botanical divisions
                </p>
                <div className="grid grid-cols-2 gap-2 text-[13px]">
                  {plantCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-lg bg-[#efe9df] text-[#102119] font-medium truncate"
                    >
                      {cat.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal();
                }}
                className="w-full h-11 rounded-lg bg-[#102119] text-[#f2ede4] font-medium text-[13px] cursor-pointer tabular-nums"
              >
                Request quote{items.length > 0 ? ` (${items.length})` : ""}
              </button>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
