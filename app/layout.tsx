import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Parivahan Sewa - Premium Digital Transport Services | Government of India",
  description:
    "Fast, secure, and transparent digital services for driving licenses, vehicle registration, and traffic services. Apply online, upload documents, and track status in real-time.",
  keywords: "driving license, vehicle registration, RTO, transport services, India, online application",
  authors: [{ name: "Ministry of Road Transport & Highways" }],
  openGraph: {
    title: "Parivahan Sewa - Digital Transport Services",
    description: "Official government portal for transport services",
    type: "website",
    locale: "en_IN",
  },
  metadataBase: new URL("https://parivahan.gov.in"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <meta name="theme-color" content="#1C6BAD" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${geist.className} antialiased`}>
        {children}
        <Analytics />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js" />
      </body>
    </html>
  )
}
