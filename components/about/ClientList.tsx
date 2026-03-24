import ScrollReveal from '@/components/shared/ScrollReveal'

export default function ClientList({ clients }: { clients?: string[] }) {
  if (!clients || clients.length === 0) return null

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-[clamp(48px,6vh,96px)] md:px-10">
      <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
        Selected Clients
      </p>
      <ScrollReveal className="mt-8" stagger={0.04}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {clients.map((name) => (
            <p
              key={name}
              className="font-body text-[length:var(--text-sm)] text-text-secondary"
            >
              {name}
            </p>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
