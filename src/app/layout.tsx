import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { site } from "@/lib/data";

import "./globals.css";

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
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Luxury modern real estate residence with cinematic lighting"
      }
    ],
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
    <html lang="en" suppressHydrationWarning>
      <body className="dark min-h-screen bg-background text-foreground" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaJson }}
        />
        <SmoothScroll>
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          {/* Floating WhatsApp and concierge preview intentionally disabled for a quieter premium experience. */}
        </SmoothScroll>
      </body>
    </html>
  );
}
