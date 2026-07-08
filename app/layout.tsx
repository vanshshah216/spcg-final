import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/header"
import { ScrollProgressBar } from "@/components/scroll-progress-bar"
import { ScrollRestoreProvider } from "@/components/scroll-restore-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SPCG Portfolio Website",
  description: "Premium digital experiences through innovative design and strategic solutions",
  generator: "v0.app",
  icons: {
    icon: "/icon.jpeg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ScrollRestoreProvider>
          <Header />
          <ScrollProgressBar />
          <div className="pt-20">{children}</div>
          <Analytics />
        </ScrollRestoreProvider>
      </body>
    </html>
  )
}
