import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "dark" | "light";
}

export default function Breadcrumbs({
  items,
  variant = "dark",
}: BreadcrumbsProps) {
  const textColor =
    variant === "dark" ? "text-slate-300" : "text-slate-600";
  const activeColor =
    variant === "dark" ? "text-amber-400" : "text-primary font-semibold";
  const hoverColor =
    variant === "dark" ? "hover:text-amber-300" : "hover:text-copper-dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-mono ${textColor}`}>
        <li className="inline-flex items-center">
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${hoverColor}`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${hoverColor}`}>
                  {item.label}
                </Link>
              ) : (
                <span className={activeColor} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
