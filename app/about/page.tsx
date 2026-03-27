import type { Metadata } from 'next'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { aboutPageQuery, siteSettingsQuery } from '@/sanity/lib/queries'
import Bio from '@/components/about/Bio'
import Experience from '@/components/about/Experience'
import ClientList from '@/components/about/ClientList'

export const metadata: Metadata = {
  title: 'About',
  description: 'Senior Creative Producer with ~15 years of experience across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
  openGraph: {
    title: 'About — Jake Baruch',
    description: 'Senior Creative Producer with ~15 years of experience across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
  },
}

export default async function AboutPage() {
  const [about, settings] = await Promise.all([
    client.fetch(aboutPageQuery),
    client.fetch(siteSettingsQuery),
  ])

  const resumeUrl = settings?.resumeFile?.asset?.url

  return (
    <>
      <Bio
        headline={about?.headline}
        bio={about?.bio}
        portrait={about?.portrait}
      />
      <Experience entries={about?.experience} />
      <ClientList clients={about?.clients} />

      {/* Resume links */}
      <div className="mx-auto flex max-w-[1440px] flex-wrap gap-4 px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
        <Link
          href="/resume"
          className="inline-block rounded-full border border-accent px-8 py-3 font-body text-[length:var(--text-sm)] uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-bg-primary"
        >
          View Resume
        </Link>
        {resumeUrl && (
          <Link
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-border px-8 py-3 font-body text-[length:var(--text-sm)] uppercase tracking-widest text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary"
          >
            Download PDF
          </Link>
        )}
      </div>
    </>
  )
}
