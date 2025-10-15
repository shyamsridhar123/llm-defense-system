import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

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
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
