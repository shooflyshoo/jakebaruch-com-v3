import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { siteSettingsQuery } from '@/sanity/lib/queries'

interface SiteSettings {
  email?: string
  socials?: Array<{ platform: string; url: string }>
}

export default async function Footer() {
  const settings: SiteSettings | null = await client.fetch(siteSettingsQuery)

  return (
    <footer className="sticky bottom-0 z-0 bg-bg-secondary">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* CTA */}
        <div className="border-b border-border py-[clamp(60px,8vh,120px)]">
          <p className="font-display text-[length:var(--text-3xl)] leading-[1.1] text-text-primary">
            Let&rsquo;s Talk
          </p>
          {settings?.email && (
            <a
              href={`mailto:${settings.email}`}
              className="mt-4 inline-block font-body text-[length:var(--text-lg)] text-accent transition-colors hover:text-accent-hover"
            >
              {settings.email}
            </a>
          )}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">
            &copy; {new Date().getFullYear()} Jake Baruch
          </p>
          {settings?.socials && settings.socials.length > 0 && (
            <ul className="flex gap-6" role="list" aria-label="Social links">
              {settings.socials.map((social) => (
                <li key={social.platform}>
                  <Link
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[length:var(--text-xs)] text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {social.platform}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}
