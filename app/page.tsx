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
      <FeaturedProjects projects={projects} />
      <Marquee items={settings?.marqueeItems ?? []} />
      <AboutPreview headline={about?.headline} />
    </>
  )
}
