import ScrollReveal from '@/components/shared/ScrollReveal'

interface ExperienceEntry {
  company: string
  role: string
  period: string
  description?: string
}

export default function Experience({ entries }: { entries?: ExperienceEntry[] }) {
  if (!entries || entries.length === 0) return null

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-[clamp(48px,6vh,96px)] md:px-10">
      <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
        Experience
      </p>
      <ScrollReveal className="mt-8 divide-y divide-border" stagger={0.1}>
        {entries.map((entry) => (
          <div
            key={entry.company + entry.period}
            className="grid grid-cols-1 gap-4 py-8 first:pt-0 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="font-display text-[length:var(--text-lg)] text-text-primary">
                {entry.company}
              </p>
              <p className="mt-1 font-body text-[length:var(--text-xs)] text-text-tertiary">
                {entry.period}
              </p>
            </div>
            <div className="md:col-span-9">
              <p className="font-body text-[length:var(--text-sm)] font-medium text-text-primary">
                {entry.role}
              </p>
              {entry.description && (
                <p className="mt-3 font-body text-[length:var(--text-sm)] leading-relaxed text-text-secondary">
                  {entry.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </ScrollReveal>
    </section>
  )
}
