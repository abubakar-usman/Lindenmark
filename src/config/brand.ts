export interface OperatingLocation {
  id: "ksa" | "uae" | "uk" | "usa";
  name: string;
  shortCode: "KSA" | "UAE" | "UK" | "USA";
  isoCode: "SA" | "AE" | "GB" | "US";
  formValue: string;
  role: string;
  summary: string;
  lat: number;
  lng: number;
}

export const OPERATING_LOCATIONS: readonly OperatingLocation[] = [
  {
    id: "ksa",
    name: "Saudi Arabia",
    shortCode: "KSA",
    isoCode: "SA",
    formValue: "Saudi Arabia (KSA)",
    role: "KSA Advisory Coverage",
    summary:
      "Infrastructure PPP structuring, industrial turnaround, corporate governance, and IFRS S1/S2 transition advisory across the Kingdom.",
    lat: 24.7136,
    lng: 46.6753,
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    shortCode: "UAE",
    isoCode: "AE",
    formValue: "United Arab Emirates (UAE)",
    role: "UAE Advisory Coverage",
    summary:
      "Cross-border CFO advisory, family conglomerate restructuring, M&A due diligence, and blended green capital mandates.",
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    id: "uk",
    name: "United Kingdom",
    shortCode: "UK",
    isoCode: "GB",
    formValue: "United Kingdom (UK)",
    role: "UK Advisory Coverage",
    summary:
      "Board governance, financial restructuring, ISSB climate disclosures, and institutional sponsor due diligence.",
    lat: 51.5072,
    lng: -0.1276,
  },
  {
    id: "usa",
    name: "United States",
    shortCode: "USA",
    isoCode: "US",
    formValue: "United States (USA)",
    role: "USA Advisory Coverage",
    summary:
      "Cross-border deal diligence, operational margin recovery, and institutional capital governance for North American sponsors.",
    lat: 40.7128,
    lng: -74.006,
  },
] as const;

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw).toString().replace(/\/$/, "");
    } catch {
      // Fallback when placeholder URL (e.g., brackets) is present
    }
  }
  return "https://lindenmarkgroup.com";
}

export const BRAND_CONFIG = {
  name: "Lindenmark Advisory Group",
  shortName: "Lindenmark",
  tagline: "Financial Rigor. Operational Turnaround. Sustainable Capital.",
  domain: "lindenmarkgroup.com",
  siteUrl: resolveSiteUrl(),
  referencePrefix: "LMG",
  operatingLocations: OPERATING_LOCATIONS,
  founder: {
    name: "Rizwan Ahmad Malik",
    slug: "rizwan-ahmad-malik",
    title: "Founding Managing Partner & Principal Advisor",
    credentialsShort:
      "MBA-LUMS | FCMA | LL.B. | Certified PPP (APMG) | Climate Finance (Frankfurt School)",
    headline:
      "MBA-LUMS | Fellow Member (FCMA) | Professional Accountant | C-Level Executive | Board Member | Business Strategist | CFO | COO | Big 4 Ernst & Young | FMCG | Manufacturing | Public Sector | Climate Finance Expert (Germany)",
    email: "malik.rizwan.ehmad@gmail.com",
    phone: "+923334332004",
    whatsappUrl: "https://wa.me/923334332004",
    linkedinUrl: "https://www.linkedin.com/in/rizwanahmadcfo",
    baseLocation: "Lahore, Punjab, Pakistan",
    certifiedDirectorIssuingBody:
      "Certified Director (Credential verification pending publisher mark)",
  },
  contact: {
    inquiriesEmail: "malik.rizwan.ehmad@gmail.com",
    rfpEmail: "malik.rizwan.ehmad@gmail.com",
    privacyEmail: "malik.rizwan.ehmad@gmail.com",
    phoneDisplay: "+92 333 4332004",
    phoneHref: "tel:+923334332004",
  },
  legal: {
    entityName: "Lindenmark Advisory Group",
    governingJurisdiction: "[GOVERNING JURISDICTION — CONFIRM BEFORE LAUNCH]",
    legalReviewNotice:
      "Pending final external legal counsel sign-off for multi-jurisdictional deployment.",
    effectiveDate: "December 2026",
  },
  theme: {
    bgDark: "#0D1B2A",
    bgDark2: "#16263A",
    accentPrimary: "#1B4D4E",
    accentGold: "#A9844F",
    bgPrimary: "#F8F7F4",
    bgMuted: "#EFECE6",
    bgSurface: "#FFFFFF",
    textPrimary: "#121821",
  },
  kpis: [
    { label: "Years Institutional & C-Suite Experience", value: 20, suffix: "+" },
    { label: "Core Advisory Practice Pillars", value: 6, suffix: "" },
    { label: "Priority Industry Verticals", value: 9, suffix: "" },
    { label: "Executive & Academic Programs", value: 15, suffix: "" },
    { label: "Financial Reporting Endorsements", value: 99, suffix: "+" },
  ],
} as const;

export type BrandConfig = typeof BRAND_CONFIG;
