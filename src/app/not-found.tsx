import React from "react";
import Link from "next/link";
import { Sprout, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFoundPage() {
  return (
    <section className="py-24 bg-[#f7f4ee]">
      <Container narrow className="text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#efe9df] flex items-center justify-center">
          <Sprout className="w-7 h-7 text-[#195e3d]" strokeWidth={1.5} />
        </div>
        <h1 className="text-[32px] sm:text-[42px] font-display font-medium text-[#1a1d19]">
          Page not found
        </h1>
        <p className="text-[15px] text-[#4c534a] max-w-md mx-auto">
          The nursery page you requested may have moved. Browse our botanical
          catalog, rate card, or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="h-10 px-5 rounded-lg bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-1.5"
          >
            <span>Return home</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/catalog"
            className="h-10 px-5 rounded-lg bg-[#d9a02e] text-[#102119] font-semibold text-[13px] inline-flex items-center"
          >
            Browse catalog
          </Link>
          <Link
            href="/sitemap"
            className="h-10 px-5 rounded-lg bg-[#fdfbf7] border border-[#1f1b16]/12 text-[#1a1d19] font-medium text-[13px] inline-flex items-center"
          >
            HTML sitemap
          </Link>
        </div>
      </Container>
    </section>
  );
}
