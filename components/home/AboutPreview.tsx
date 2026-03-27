import Link from 'next/link'
import ScrollReveal from '@/components/shared/ScrollReveal'

interface AboutPreviewProps {
  headline?: string
}

export default function AboutPreview({ headline }: AboutPreviewProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-[clamp(80px,10vh,160px)] md:px-10">
      <ScrollReveal className="mx-auto max-w-3xl text-center" stagger={0.12}>
        <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
          About
        </p>
        <h2 className="mt-4 font-display text-[length:var(--text-2xl)] leading-[1.1] text-text-primary">
          {headline || 'Launches, Films, Brand Systems'}
        </h2>
        <p className="mt-6 font-body text-[length:var(--text-base)] leading-relaxed text-text-secondary">
          ~15 years producing flagship campaigns and high-visibility brand moments
          for OpenAI, Apple, Twitter, Chime, Yahoo, and Young&nbsp;&amp;&nbsp;Rubicam.
        </p>
        <div className="mt-8">
          <Link
            href="/about"
            className="inline-block font-body text-[length:var(--text-sm)] uppercase tracking-widest text-accent transition-colors hover:text-accent-hover"
          >
            Learn More &rarr;
          </Link>
        </div>
      </ScrollReveal>
    </section>
  )
}
