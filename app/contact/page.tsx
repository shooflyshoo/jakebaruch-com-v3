import type { Metadata } from 'next'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { siteSettingsQuery } from '@/sanity/lib/queries'
import CopyButton from '@/components/shared/CopyButton'
import ScrollReveal from '@/components/shared/ScrollReveal'
import MagneticButton from '@/components/shared/MagneticButton'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Jake Baruch — Senior Creative Producer based in San Francisco.',
  openGraph: {
    title: 'Contact — Jake Baruch',
    description: 'Get in touch with Jake Baruch — Senior Creative Producer based in San Francisco.',
  },
}

export default async function ContactPage() {
  const settings = await client.fetch(siteSettingsQuery)
  const email = settings?.email || 'jakebaruch@gmail.com'
  const socials = settings?.socials || []

  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 py-32">
      <ScrollReveal className="mx-auto max-w-4xl text-center" stagger={0.1} y={40}>
        <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
          Get in Touch
        </p>

        {/* Email at hero scale */}
        <a
          href={`mailto:${email}`}
          className="mt-8 block font-display text-[length:var(--text-2xl)] leading-tight text-text-primary transition-colors hover:text-accent break-words"
        >
          {email}
        </a>

        <div className="mt-6">
          <CopyButton text={email} />
        </div>

        {/* Location */}
        <p className="mt-12 font-body text-[length:var(--text-base)] text-text-secondary">
          San Francisco / Remote
        </p>

        <p className="mt-4 font-body text-[length:var(--text-sm)] leading-relaxed text-text-tertiary max-w-md mx-auto">
          Looking for a producer for your next launch, film, or brand moment? Let&rsquo;s talk.
        </p>

        {/* Social links */}
        {socials.length > 0 && (
          <div className="mt-12 flex items-center justify-center gap-8">
            {socials.map((social: { platform: string; url: string }) => (
              <MagneticButton key={social.platform} as="div" className="inline-block" strength={0.3}>
                <Link
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[length:var(--text-sm)] uppercase tracking-widest text-text-secondary transition-colors hover:text-accent"
                >
                  {social.platform}
                </Link>
              </MagneticButton>
            ))}
          </div>
        )}
      </ScrollReveal>
    </div>
  )
}
