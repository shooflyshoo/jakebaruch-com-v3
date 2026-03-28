import Link from 'next/link'
import ScrollReveal from '@/components/shared/ScrollReveal'
import ParallaxImage from '@/components/shared/ParallaxImage'
import MagneticButton from '@/components/shared/MagneticButton'
import { urlFor } from '@/sanity/lib/image'

interface AboutPreviewProps {
  headline?: string
  portrait?: { asset: { _ref: string } }
}

export default function AboutPreview({ headline, portrait }: AboutPreviewProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-[clamp(80px,10vh,160px)] md:px-10">
      <ScrollReveal stagger={0.12}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div>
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
              <MagneticButton as="div" className="inline-block" strength={0.3}>
                <Link
                  href="/about"
                  className="inline-block font-body text-[length:var(--text-sm)] uppercase tracking-widest text-accent transition-colors hover:text-accent-hover"
                >
                  Learn More &rarr;
                </Link>
              </MagneticButton>
            </div>
          </div>

          {/* Portrait */}
          {portrait?.asset && (
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm lg:mx-0">
              <ParallaxImage
                src={urlFor(portrait).width(800).auto('format').url()}
                alt="Jake Baruch"
                fill
                sizes="(max-width: 1024px) 80vw, 400px"
                intensity={20}
              />
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  )
}
