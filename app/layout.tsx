import type { Metadata } from 'next'
import { DM_Serif_Display, Manrope } from 'next/font/google'
import { client } from '@/sanity/lib/client'
import { siteSettingsQuery } from '@/sanity/lib/queries'
import LenisProvider from '@/components/layout/LenisProvider'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/layout/CustomCursor'
import PageTransition from '@/components/layout/PageTransition'
import Preloader from '@/components/layout/Preloader'
import NoiseOverlay from '@/components/layout/NoiseOverlay'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif-display',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(siteSettingsQuery)
  const title = settings?.siteTitle
    ? `${settings.siteTitle} — Creative Producer`
    : 'Jake Baruch — Creative Producer'
  const description =
    settings?.siteDescription ||
    'Senior Creative Producer — work across OpenAI, Apple, Twitter, Chime, Yahoo, and more.'

  return {
    title: {
      default: title,
      template: '%s — Jake Baruch',
    },
    description,
    metadataBase: new URL('https://jakebaruch.com'),
    openGraph: {
      title,
      description,
      siteName: 'Jake Baruch',
      locale: 'en_US',
      type: 'website',
      ...(settings?.ogImageUrl && {
        images: [{ url: settings.ogImageUrl, width: 1200, height: 630 }],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(settings?.ogImageUrl && { images: [settings.ogImageUrl] }),
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <LenisProvider>
          <Preloader />
          <PageTransition />
          <CustomCursor />
          <NoiseOverlay />
          {/* Skip to content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-body focus:text-sm focus:text-bg-primary"
          >
            Skip to main content
          </a>
          <Navigation />
          {/* Main content sits above footer for reveal effect */}
          <main id="main-content" className="relative z-10 flex-1 bg-bg-primary">
            {children}
          </main>
          {/* Footer is behind main — revealed as content scrolls away */}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
