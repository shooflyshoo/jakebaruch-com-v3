import { urlFor } from '@/sanity/lib/image'
import PortableText from '@/sanity/lib/portable-text'
import ScrollReveal from '@/components/shared/ScrollReveal'
import ParallaxImage from '@/components/shared/ParallaxImage'

interface BioProps {
  headline?: string
  bio?: unknown
  portrait?: { asset: { _ref: string } }
}

export default function Bio({ headline, bio, portrait }: BioProps) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-32 pb-[clamp(48px,6vh,96px)] md:px-10">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text side */}
        <ScrollReveal stagger={0.12}>
          <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            About
          </p>
          <h1 className="mt-4 font-display text-[length:var(--text-3xl)] leading-[1.1] text-text-primary">
            {headline || 'Creative Producer'}
          </h1>
          {bio ? (
            <div className="mt-8">
              <PortableText value={bio} />
            </div>
          ) : (
            <p className="mt-8 font-body text-[length:var(--text-base)] leading-relaxed text-text-secondary">
              Senior Creative Producer with ~15 years of experience spanning
              product launches, broadcast, immersive experiences, and brand
              systems for companies including OpenAI, Apple, Twitter, Chime,
              Yahoo, and Young&nbsp;&amp;&nbsp;Rubicam.
            </p>
          )}
        </ScrollReveal>

        {/* Portrait side */}
        <div>
          {portrait?.asset ? (
            <ParallaxImage
              src={urlFor(portrait).width(800).auto('format').url()}
              alt="Jake Baruch"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative aspect-[3/4] rounded-sm bg-bg-elevated"
              intensity={25}
            />
          ) : (
            <div className="aspect-[3/4] rounded-sm bg-bg-elevated" />
          )}
        </div>
      </div>
    </section>
  )
}
