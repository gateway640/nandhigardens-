import React from "react";
import Link from "next/link";
import { Sprout, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
        <Sprout className="w-8 h-8 text-emerald-800" />
      </div>
      <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-stone-950">
        Plant Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-stone-600 max-w-lg mx-auto">
        The nursery page you looked for may have moved. Browse our complete
        botanical species catalog, category hubs, or contact our sourcing desk
        directly.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-[#0c1f17] text-white font-bold text-xs inline-flex items-center gap-1.5"
        >
          <span>Return Home</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/catalog"
          className="px-5 py-3 rounded-xl bg-amber-400 text-stone-950 font-bold text-xs"
        >
          Browse Plant Catalog
        </Link>
        <Link
          href="/sitemap"
          className="px-5 py-3 rounded-xl bg-white border border-stone-300 text-stone-800 font-bold text-xs"
        >
          View HTML Sitemap
        </Link>
      </div>
    </section>
  );
}
