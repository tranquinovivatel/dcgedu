import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import BackToTop from "@/components/back-to-top"
import RouteChangeHandler from "@/components/route-change-handler"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DCG Edu | Educação e Formação de Excelência",
description:
  "A DCG Edu oferece formação em línguas, educação profissional e soluções educacionais inovadoras. Metodologia moderna, certificações internacionais e ensino presencial e online.",
keywords: [
  "DCG Edu",
  "educação",
  "formação profissional",
  "cursos de línguas",
  "ensino de qualidade",
  "certificação internacional",
  "formação online",
  "formação presencial"
],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt" className="scroll-smooth">
      <body className={`font-sans antialiased overflow-x-hidden`}>
        <RouteChangeHandler />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  )
}
