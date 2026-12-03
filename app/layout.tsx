import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { profile } from "@/lib/portfolio-data"
import { SpeedInsights } from "@vercel/speed-insights/next"
import Script from "next/script"

// Body / UI — clean technical grotesque.
const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-sans",
  weight: "300 700",
  display: "swap",
})

// Editorial contrast for the contact close.
const newsreader = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2", style: "normal" },
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2", style: "italic" },
  ],
  variable: "--font-hero",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
})

const jetbrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://vibhrav.com"),
  title: { default: "Vibhrav Jha — Software engineer", template: "%s · Vibhrav Jha" },
  description: "Vibhrav Jha is a software engineer studying Computer Sciences, Data Science and Economics at UW–Madison. Selected projects, experience and leadership across AI, web and systems.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: profile.name,
    description: "Engineering across AI, web and systems. Work, decisions and leadership.",
    type: "website",
    url: "https://vibhrav.com",
    siteName: profile.name,
  },
}

// Tells search engines this site is the person Vibhrav Jha and links the profiles that are also him.
const identity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://vibhrav.com/#person",
      name: profile.name,
      givenName: "Vibhrav",
      familyName: "Jha",
      url: "https://vibhrav.com",
      jobTitle: "Software Engineer",
      affiliation: { "@type": "CollegeOrUniversity", name: "University of Wisconsin–Madison" },
      sameAs: [profile.linkedin, profile.github],
    },
    {
      "@type": "WebSite",
      "@id": "https://vibhrav.com/#website",
      url: "https://vibhrav.com",
      name: profile.name,
      publisher: { "@id": "https://vibhrav.com/#person" },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${newsreader.variable} ${jetbrainsMono.variable} bg-paper text-ink antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(identity).replace(/</g, "\\u003c") }}
        />
        {children}
        <SpeedInsights />
        <Script src="/site-analytics.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
