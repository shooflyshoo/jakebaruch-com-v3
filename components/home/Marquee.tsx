interface MarqueeProps {
  items: string[]
}

export default function Marquee({ items }: MarqueeProps) {
  if (!items || items.length === 0) return null

  const separator = ' \u2022 '
  const text = items.join(separator) + separator

  return (
    <section className="group overflow-hidden border-y border-border py-6">
      {/* Row 1 — display font, left-to-right */}
      <div className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="mx-0 font-display text-[length:var(--text-2xl)] text-text-tertiary"
            aria-hidden={i > 0}
          >
            {text}
          </span>
        ))}
      </div>
      {/* Row 2 — body font, right-to-left */}
      <div className="mt-4 flex animate-marquee-reverse whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="mx-0 font-body text-[length:var(--text-lg)] uppercase tracking-widest text-text-tertiary"
            aria-hidden={i > 0}
          >
            {text}
          </span>
        ))}
      </div>
    </section>
  )
}
