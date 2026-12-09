import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbLink {
  name: string;
  path: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbLink[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${
                    dark ? "text-emerald-700" : "text-stone-400"
                  }`}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-semibold ${
                    dark ? "text-amber-300" : "text-emerald-900"
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`hover:underline ${
                    dark
                      ? "text-stone-300 hover:text-white"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
