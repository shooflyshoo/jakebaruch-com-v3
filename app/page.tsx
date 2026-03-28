import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import {
  homeFeaturedProjectsQuery,
  siteSettingsQuery,
  aboutPageQuery,
} from '@/sanity/lib/queries'
import Hero from '@/components/home/Hero'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import Marquee from '@/components/home/Marquee'
import AboutPreview from '@/components/home/AboutPreview'

export const metadata: Metadata = {
  title: 'Jake Baruch — Creative Producer',
  description: 'Senior Creative Producer for launches, films, and brand systems. Work across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
  openGraph: {
    title: 'Jake Baruch — Creative Producer',
    description: 'Senior Creative Producer for launches, films, and brand systems. Work across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jake Baruch — Creative Producer',
    description: 'Senior Creative Producer for launches, films, and brand systems. Work across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
  },
}

export default async function HomePage() {
  const [projects, settings, about] = await Promise.all([
    client.fetch(homeFeaturedProjectsQuery),
    client.fetch(siteSettingsQuery),
    client.fetch(aboutPageQuery),
  ])

  return (
    <>
      <Hero />
      <Marquee items={settings?.marqueeItems ?? []} />
      <FeaturedProjects projects={projects} />
      <AboutPreview headline={about?.headline} portrait={about?.portrait} />
    </>
  )
}
