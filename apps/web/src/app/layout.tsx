import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RDS Group | Engineering Strength. Building Excellence.",
    template: "%s | RDS Group Sri Lanka",
  },
  description:
    "RDS Group of Companies delivers pre-engineered steel buildings, structural steel fabrication, roofing & cladding, civil turnkey construction, heavy lifting solutions, and Avelora Interior Solutions in Sri Lanka.",
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "RDS Group of Companies",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RDS Building Constructors (Pvt) Ltd",
  alternateName: "RDS Group of Companies",
  url: siteUrl,
  email: "rdsconstructionpvt@gmail.com",
  telephone: "+94772177729",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 494/1/D, 10th Mile Post Road, Werahera",
    addressLocality: "Boralesgamuwa",
    addressCountry: "LK",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${cormorantGaramond.variable}`}
    >
      <body className="bg-rds-platinum text-rds-carbon antialiased selection:bg-rds-gold/30 selection:text-rds-carbon">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-rds-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-rds-carbon"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <GoogleAnalytics />
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
