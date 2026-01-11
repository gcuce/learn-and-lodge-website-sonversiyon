import type React from "react"
import type { Metadata } from "next"
import { Lato, Poppins, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"
import { CookieConsent } from "@/components/cookie-consent"

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-accent",
})

export const metadata: Metadata = {
  title: "Learn & Lodge | Eğitim Danışmanlığı",
  description:
    "Dil okulları, lisans ve yüksek lisans programları, sertifika programları için eğitim danışmanlığı.",
  keywords: [
    "İngiltere eğitim",
    "UK education",
    "vize danışmanlığı",
    "visa consultancy",
    "dil okulu",
    "language school",
    "Londra",
    "London",
    "üniversite başvurusu",
    "university application",
  ],
  authors: [{ name: "Learn & Lodge" }],
  creator: "Learn & Lodge",
  publisher: "Learn & Lodge",
  metadataBase: new URL("https://learnlodge.com"),
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      "en-GB": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_GB"],
    url: "https://learnlodge.com",
    title: "Learn & Lodge | Educational Consultancy",
    description:
      "Education consultancy for language schools, undergraduate and postgraduate programmes, and certificate programmes.",
    siteName: "Learn & Lodge",
    images: [
      {
        url: "/images/ll-20logo.png",
        width: 1200,
        height: 630,
        alt: "Learn & Lodge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn & Lodge | İngiltere Eğitim & Vize Danışmanlığı",
    description: "Kişiye özel İngiltere eğitim ve vize danışmanlığı hizmeti.",
    images: ["/images/ll-20logo.png"],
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
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon.ico",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#566238" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${lato.variable} ${poppins.variable} ${playfair.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
          <CookieConsent />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
