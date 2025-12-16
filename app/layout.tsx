import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "TD Bank - LLM Security Command Center",
  description: "Multi-layer LLM defense system with prompt injection monitoring and human-in-the-loop review",
  icons: {
    icon: "/td-logo.png",
    apple: "/td-logo.png",
  },
  openGraph: {
    title: "TD Bank - LLM Security Command Center",
    description: "Multi-layer LLM defense system with prompt injection monitoring and human-in-the-loop review",
    images: ["/td-logo.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
