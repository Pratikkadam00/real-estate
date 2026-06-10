import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CardSpotlight } from "@/components/motion/card-spotlight";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/data";

import "./globals.css";

const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif"
});
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Veloriq | Real Estate Revenue Operations",
    template: `%s | ${site.name}`
  },
  description: site.description,
  keywords: [
    "real estate revenue operations",
    "luxury real estate operations",
    "real estate lead response",
    "real estate appointment booking",
    "WhatsApp follow-up for real estate",
    "CRM workflow optimisation",
    "real estate client experience",
    "deal-flow acceleration"
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" }
  ]
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  areaServed: "Global",
  serviceType: [
    "Real estate revenue operations",
    "Lead response improvement",
    "WhatsApp follow-up workflows",
    "CRM workflow optimisation",
    "Appointment booking operations"
  ]
};

const schemaJson = JSON.stringify(schema).replace(/</g, "\\u003c");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="dark min-h-screen bg-background text-foreground" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaJson }}
        />
        <SmoothScroll>
          <ScrollProgress />
          <CardSpotlight />
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          {/* Floating WhatsApp and concierge preview intentionally disabled for a quieter premium experience. */}
        </SmoothScroll>
        <Toaster />
      </body>
    </html>
  );
}
