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
      <ol className="flex flex-wrap items-center gap-1.5 text-[12px]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${
                    dark ? "text-[#8b887e]" : "text-[#6c7469]"
                  }`}
                  strokeWidth={1.5}
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-medium ${
                    dark ? "text-[#d9a02e]" : "text-[#195e3d]"
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`hover:underline ${
                    dark
                      ? "text-[#b8b4aa] hover:text-[#f2ede4]"
                      : "text-[#6c7469] hover:text-[#1a1d19]"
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
