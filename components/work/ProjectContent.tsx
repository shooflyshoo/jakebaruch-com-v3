import PortableText from '@/sanity/lib/portable-text'
import ScrollReveal from '@/components/shared/ScrollReveal'

interface ProjectContentProps {
  title: string
  client?: string
  role?: string
  year?: string
  tagline?: string
  description?: unknown
  categories?: Array<{ title: string }>
  externalLinks?: Array<{ label: string; url: string }>
  externalUrl?: string
  credits?: Array<{ role: string; name: string }>
}

export default function ProjectContent({
  title,
  client: clientName,
  role,
  year,
  tagline,
  description,
  categories,
  externalLinks,
  externalUrl,
  credits,
}: ProjectContentProps) {
  const links = externalLinks && externalLinks.length > 0
    ? externalLinks
    : externalUrl
      ? [{ label: 'View Project', url: externalUrl }]
      : []

  return (
    <ScrollReveal className="mx-auto max-w-[1440px] px-6 py-[clamp(48px,6vh,96px)] md:px-10" stagger={0.12}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Main content */}
        <div className="lg:col-span-8">
          <h1 className="font-display text-[length:var(--text-2xl)] leading-[1.1] text-text-primary">
            {title}
          </h1>
          {tagline && (
            <p className="mt-4 font-body text-[length:var(--text-lg)] leading-relaxed text-text-secondary">
              {tagline}
            </p>
          )}
          {description ? (
            <div className="mt-10">
              <PortableText value={description} />
            </div>
          ) : null}
        </div>

        {/* Metadata rail */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {clientName && (
              <div>
                <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
                  Client
                </p>
                <p className="mt-1 font-body text-[length:var(--text-sm)] text-text-primary">
                  {clientName}
                </p>
              </div>
            )}
            {role && (
              <div>
                <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
                  Role
                </p>
                <p className="mt-1 font-body text-[length:var(--text-sm)] text-text-primary">
                  {role}
                </p>
              </div>
            )}
            {year && (
              <div>
                <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
                  Year
                </p>
                <p className="mt-1 font-body text-[length:var(--text-sm)] text-text-primary">
                  {year}
                </p>
              </div>
            )}
            {categories && categories.length > 0 && (
              <div>
                <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
                  Category
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <span
                      key={cat.title}
                      className="rounded-full border border-border px-3 py-1 font-body text-[length:var(--text-xs)] text-text-secondary"
                    >
                      {cat.title}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {links.length > 0 && (
              <div>
                <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
                  Links
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  {links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-[length:var(--text-sm)] text-accent transition-colors hover:text-accent-hover"
                    >
                      {link.label} &rarr;
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Credits */}
      {credits && credits.length > 0 && (
        <div className="mt-16 border-t border-border pt-8">
          <p className="mb-4 font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            Credits
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {credits.map((credit, i) => (
              <div key={i}>
                <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">
                  {credit.role}
                </p>
                <p className="font-body text-[length:var(--text-sm)] text-text-primary">
                  {credit.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </ScrollReveal>
  )
}
