import type { Metadata } from "next"
import { Poppins } from "next/font/google"

// @ts-ignore -- Next.js handles global CSS imports at runtime
import "../styles/globals.css"

import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  // The site uses font-bold, font-black, etc., so load the heavier weights too.
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_BASE_URL to your real site address (for example in Vercel's
  // environment variables), or replace the fallback below with your domain.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://your-domain.com",
  ),

  title: {
    default: "Aisya Fatimatuz Zahra | Data Analyst Portfolio",
    template: "%s | Aisya Fatimatuz Zahra",
  },

  description:
    "Portfolio of Aisya Fatimatuz Zahra, a Mathematics graduate with experience in data validation, Excel reporting, and SQL analysis.",

  keywords: [
    "Aisya Fatimatuz Zahra",
    "Aisya Zahra",
    "Portfolio",
    "Mathematics Graduate",
    "Data Analyst",
    "Business Analyst",
    "Excel Reporting",
    "SQL",
    "Data Visualization",
  ],

  authors: [{ name: "Aisya Fatimatuz Zahra" }],
  creator: "Aisya Fatimatuz Zahra",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Aisya Fatimatuz Zahra | Data Analyst Portfolio",
    description:
      "Mathematics graduate with experience in data validation, Excel reporting, and SQL analysis. See my projects and dashboards.",
    siteName: "Aisya Fatimatuz Zahra Portfolio",
    images: [
      {
        url: "/images/sha.jpg",
        // Match the real size of the image (a square profile photo).
        width: 400,
        height: 400,
        alt: "Aisya Fatimatuz Zahra",
      },
    ],
  },

  twitter: {
    // "summary" suits a square image. Switch back to "summary_large_image"
    // if you add a 1200x630 preview image.
    card: "summary",
    title: "Aisya Fatimatuz Zahra | Data Analyst Portfolio",
    description:
      "Mathematics graduate with experience in data validation, Excel reporting, and SQL analysis.",
    images: ["/images/sha.jpg"],
  },

  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}