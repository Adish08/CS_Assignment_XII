import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://cs-assignment-xii.vercel.app"),
  title: "CS Assignment XII | Student Portal",
  description:
    "Assignment distribution portal for Class XII Computer Science (083): Sections A-G, Roll Numbers 01-80, and 10 practical sets.",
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
  openGraph: {
    title: "CS Assignment XII | Student Portal",
    description:
      "Download your assigned Class XII Computer Science practical set: Sections A-G, Roll Numbers 01-80, 10 sets.",
    url: "https://cs-assignment-xii.vercel.app",
    siteName: "CS Assignment Portal",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "CS Assignment XII Portal Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS Assignment XII | Student Portal",
    description:
      "Download your assigned Class XII Computer Science practical set: Sections A-G, Roll Numbers 01-80, 10 sets.",
    images: ["/opengraph-image.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} font-sans antialiased`}>
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
