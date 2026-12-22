import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
      <Link href="/" className="text-[#A9844F] hover:underline">
        Home
      </Link>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
          {item.href ? (
            <Link href={item.href} className="text-[#A9844F] hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="opacity-80">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
