import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/config/brand";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  title: {
    default: `${BRAND_CONFIG.name} | Financial Rigor, Turnaround & Climate Finance`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description:
    "International advisory group led by Rizwan Ahmad Malik (MBA-LUMS, FCMA, LL.B., APMG PPP, Frankfurt School Climate Finance), advising clients across Saudi Arabia (KSA), UAE, UK, and USA mandates.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND_CONFIG.name,
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: BRAND_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#121821] antialiased">
        <ThemeProvider>
          <LenisProvider>
            <ScrollProgressBar />
            <SiteHeader />
            <CommandPalette />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <CookieConsentBanner />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
