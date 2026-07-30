import type { Metadata, Viewport } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import SiteNavbar from "@/components/site/site-navbar";
import SiteFooter from "@/components/site/site-footer";
import CookieBanner from "@/components/site/cookie-banner";
import MobileCallBar from "@/components/site/mobile-call-bar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0E2A47",
};

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ocean Glory Homes",
  description:
    "Family-owned custom home builder in Corpus Christi, Rockport, and Portland, Texas. New construction, lots, and full custom builds.",
  icons: {
    icon: [{ url: "/ogh-logo.png", type: "image/png" }],
    apple: [{ url: "/ogh-logo.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body className={`${manrope.className} antialiased`}>
        <TooltipProvider>
          <SiteNavbar />
          <main className="min-h-[60vh] min-w-0 overflow-x-clip pb-24 md:pb-0">
            {children}
          </main>
          <SiteFooter />
          <MobileCallBar />
          <CookieBanner />
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
