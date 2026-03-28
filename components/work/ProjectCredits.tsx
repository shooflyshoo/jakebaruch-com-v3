import ScrollReveal from '@/components/shared/ScrollReveal'

interface Credit {
  role: string
  name: string
}

export default function ProjectCredits({ credits }: { credits?: Credit[] }) {
  if (!credits || credits.length === 0) return null

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
      <ScrollReveal>
        <div className="border-t border-border pt-8">
          <h2 className="mb-4 font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            Credits
          </h2>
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
      </ScrollReveal>
    </section>
  )
}
