import React from "react"
import type { Metadata } from 'next'
import { Comic_Neue, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'

// April Fools only (see globals.css html[data-season="april_fools"]); not preloaded, so other days never download it.
const comicNeue = Comic_Neue({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-fools', preload: false, display: 'swap' })
import { Analytics } from '@vercel/analytics/next'
import { SHARE_IMAGE, SHARE_IMAGE_ALT, SHARE_IMAGE_URL } from '@/lib/site'
import { PageTransitionProvider } from '@/components/page-transition-provider'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

const shareTitle = 'Acosta AI'
const shareDescription = 'Education-first AI for students — think, study, and explore.'

export const metadata: Metadata = {
  openGraph: {
    type: 'website',
    siteName: shareTitle,
    title: shareTitle,
    description: shareDescription,
    url: 'https://acosta-ai.com',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareDescription,
    images: [{ url: SHARE_IMAGE_URL, alt: SHARE_IMAGE_ALT }],
  },
  metadataBase: new URL('https://www.acosta-ai.com'),
  title: 'Acosta AI - Learn Smarter',
  description: 'Acosta AI is a private, student-first learning platform with tutoring, exam prep, and teacher tools.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: "/branding/favicon-on-light-bg.png" },
      {
        url: "/branding/favicon-on-light-bg.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/branding/favicon-on-dark-bg.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: [
      { url: "/branding/favicon-on-light-bg.png" },
      {
        url: "/branding/favicon-on-light-bg.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/branding/favicon-on-dark-bg.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/branding/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${comicNeue.variable} font-sans antialiased`}>
        <PageTransitionProvider>{children}</PageTransitionProvider>
        <Analytics />
      </body>
    </html>
  )
}
