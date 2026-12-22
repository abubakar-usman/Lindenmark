import type { OperatingLocation } from "@/config/brand";
import { cn } from "@/lib/utils";

function CountryFlagSvg({ isoCode }: { isoCode: OperatingLocation["isoCode"] }) {
  switch (isoCode) {
    case "SA":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" fill="#006C35" />
          <path
            d="M6 10.2c1.4-.6 2.9-.5 4.2.1 1.2.5 2.5.4 3.8-.2 1.1-.5 2.4-.5 4 .1"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M7 13.5h10M16.5 12.2v2.6"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect x="6" y="0" width="18" height="8" fill="#00732F" />
          <rect x="6" y="8" width="18" height="8" fill="#FFFFFF" />
          <rect x="6" y="16" width="18" height="8" fill="#000000" />
          <rect x="0" y="0" width="6.5" height="24" fill="#FF0000" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2.1" />
          <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.4" />
          <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.8" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.6" fill="#B22234" />
          <rect y="5.2" width="24" height="2.6" fill="#B22234" />
          <rect y="10.4" width="24" height="2.6" fill="#B22234" />
          <rect y="15.6" width="24" height="2.6" fill="#B22234" />
          <rect y="20.8" width="24" height="3.2" fill="#B22234" />
          <rect width="12" height="13" fill="#3C3B6E" />
          <circle cx="3.2" cy="3.2" r="0.8" fill="#FFFFFF" />
          <circle cx="6.4" cy="3.2" r="0.8" fill="#FFFFFF" />
          <circle cx="9.2" cy="3.2" r="0.8" fill="#FFFFFF" />
          <circle cx="4.8" cy="6.2" r="0.8" fill="#FFFFFF" />
          <circle cx="8.0" cy="6.2" r="0.8" fill="#FFFFFF" />
          <circle cx="3.2" cy="9.2" r="0.8" fill="#FFFFFF" />
          <circle cx="6.4" cy="9.2" r="0.8" fill="#FFFFFF" />
          <circle cx="9.2" cy="9.2" r="0.8" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function LocationBadge({
  location,
  size = "sm",
  dark = false,
}: {
  location: Pick<OperatingLocation, "isoCode" | "name">;
  size?: "sm" | "md";
  dark?: boolean;
}) {
  const dims = size === "md" ? "h-8 w-8" : "h-6 w-6";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-xs",
        dims,
        dark ? "border-[#A9844F]/60" : "border-[#0D1B2A]/20"
      )}
      title={location.name}
      aria-hidden="true"
    >
      <CountryFlagSvg isoCode={location.isoCode} />
    </span>
  );
}
