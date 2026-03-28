import { urlFor } from '@/sanity/lib/image'
import PortableText from '@/sanity/lib/portable-text'
import ScrollReveal from '@/components/shared/ScrollReveal'
import ParallaxImage from '@/components/shared/ParallaxImage'
import SplitTextReveal from '@/components/shared/SplitTextReveal'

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
          <div className="mt-4">
            <SplitTextReveal
              as="h1"
              splitType="lines"
              className="font-display text-[length:var(--text-3xl)] leading-[1.1] text-text-primary"
            >
              {headline || 'Creative Producer'}
            </SplitTextReveal>
          </div>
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
        <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
          {portrait?.asset ? (
            <figure>
              <ParallaxImage
                src={urlFor(portrait).width(1200).auto('format').url()}
                alt="Jake Baruch"
                sizes="(max-width: 1024px) 80vw, 400px"
                className="relative aspect-[3/4] rounded-sm bg-bg-elevated"
                intensity={25}
              />
              <figcaption className="mt-3 font-body text-[length:var(--text-xs)] leading-relaxed text-text-tertiary italic">
                Adventuring in Iceland with my camera and a hopeful smile, trying to capture a glimpse of the Aurora Borealis (we didn&rsquo;t)
              </figcaption>
            </figure>
          ) : (
            <div className="aspect-[3/4] rounded-sm bg-bg-elevated" />
          )}
        </div>
      </div>
    </section>
  )
}
