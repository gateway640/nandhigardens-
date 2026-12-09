import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildRootGraphSchema, absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuoteProvider } from "@/context/QuoteContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { RfqModal } from "@/components/sections/RfqModal";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102119",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.primaryKeywords],
  authors: [{ name: siteConfig.brandName, url: siteConfig.url }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  alternates: {
    canonical: `${siteConfig.url}/`,
    languages: {
      "en-IN": `${siteConfig.url}/`,
      en: `${siteConfig.url}/`,
      "x-default": `${siteConfig.url}/`,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  other: {
    "geo.region": "IN-AP",
    "geo.placename": "Kadiam, Rajamahendravaram, Andhra Pradesh",
    "geo.position": `${siteConfig.location.geo.latitude};${siteConfig.location.geo.longitude}`,
    ICBM: `${siteConfig.location.geo.latitude}, ${siteConfig.location.geo.longitude}`,
  },
  icons: {
    icon: [{ url: siteConfig.images.logo, type: "image/jpeg" }],
    apple: [{ url: siteConfig.images.logo, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${siteConfig.url}/`,
    siteName: siteConfig.brandName,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: absoluteUrl(siteConfig.images.ogDefault),
        width: 1200,
        height: 675,
        alt: `${siteConfig.brandName} Panoramic Wholesale Nursery & Gardens`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [absoluteUrl(siteConfig.images.ogDefault)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    ...(siteConfig.verification.google
      ? { google: siteConfig.verification.google }
      : {}),
    ...(siteConfig.verification.bing
      ? { other: { "msvalidate.01": siteConfig.verification.bing } }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootSchema = buildRootGraphSchema();

  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f7f4ee] text-[#1a1d19] font-sans">
        <JsonLd data={rootSchema} />
        <QuoteProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <MobileActionBar />
          <RfqModal />
        </QuoteProvider>
      </body>
    </html>
  );
}
