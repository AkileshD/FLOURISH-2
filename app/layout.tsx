import type React from "react"
import { IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={ibmPlexMono.variable}>
      <body 
        className="bg-stone-50 text-stone-800 antialiased" 
        style={{ fontFamily: 'IBM Plex Mono, Space Grotesk, ui-monospace, ui-sans-serif' }}
      >
        {children}
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
