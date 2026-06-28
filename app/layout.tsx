import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"

import "./globals.css"
import { BUSINESS_CONFIG } from "@/lib/constants"
import { PageTransition } from "@/components/luxury-motion"
import { ScrollToTop } from "@/components/scroll-to-top"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://atlasnoirparfum.ma"),
  title: {
    default: `${BUSINESS_CONFIG.BRAND_NAME} | Parfums 10k au Maroc`,
    template: `%s | ${BUSINESS_CONFIG.BRAND_NAME}`,
  },
  applicationName: BUSINESS_CONFIG.BRAND_NAME,
  description:
    "Atlas Noir Parfum propose des parfums 10k et des senteurs premium au meilleur rapport qualité-prix, avec livraison partout au Maroc et commande simple via WhatsApp.",
  keywords: [
    "Atlas Noir Parfum",
    "parfums 10k Maroc",
    "senteurs premium",
    "parfum homme",
    "parfum femme",
    "parfum prix DH",
    "boutique parfum Maroc",
  ],
  authors: [{ name: BUSINESS_CONFIG.BRAND_NAME }],
  creator: BUSINESS_CONFIG.BRAND_NAME,
  publisher: BUSINESS_CONFIG.BRAND_NAME,
  category: "beauty",
  icons: {
    icon: "/atlasnoirlogo.jpeg",
    shortcut: "/atlasnoirlogo.jpeg",
    apple: "/atlasnoirlogo.jpeg",
  },
  alternates: {
    canonical: "/",
    languages: {
      "fr-MA": "/",
    },
  },
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://atlasnoirparfum.ma",
    siteName: BUSINESS_CONFIG.BRAND_NAME,
    title: `${BUSINESS_CONFIG.BRAND_NAME} | Parfums 10k au Maroc`,
    description:
      "Parfums 10k et senteurs premium pour homme, femme et unisexe, avec livraison partout au Maroc et commande simple via WhatsApp.",
    images: [
      {
        url: "/luxury-perfume-brand-luxury-aesthetic.jpg",
        width: 1200,
        height: 630,
        alt: `${BUSINESS_CONFIG.BRAND_NAME} - parfums 10k et senteurs premium`,
      },
      {
        url: "/atlasnoirlogo.jpeg",
        width: 1125,
        height: 1125,
        alt: `Logo ${BUSINESS_CONFIG.BRAND_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_CONFIG.BRAND_NAME} | Parfums 10k au Maroc`,
    description:
      "Parfums 10k, senteurs premium, excellent rapport qualité-prix et livraison partout au Maroc.",
    images: ["/luxury-perfume-brand-luxury-aesthetic.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: BUSINESS_CONFIG.BRAND_NAME,
  description:
    "Boutique de parfums 10k et senteurs premium, avec livraison partout au Maroc et commande simple via WhatsApp.",
  url: "https://atlasnoirparfum.ma",
  image: "https://atlasnoirparfum.ma/atlasnoirlogo.jpeg",
  telephone: BUSINESS_CONFIG.WHATSAPP_DISPLAY,
  address: {
    "@type": "PostalAddress",
    addressCountry: "MA",
    addressLocality: "Maroc",
  },
  sameAs: [BUSINESS_CONFIG.INSTAGRAM_URL],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#f7f1e4",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://atlasnoirparfum.ma" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground font-sans`}>
        <PageTransition>{children}</PageTransition>
        <ScrollToTop />
      </body>
    </html>
  )
}
