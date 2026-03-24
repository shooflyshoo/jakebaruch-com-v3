import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import ParallaxImage from '@/components/shared/ParallaxImage'
import VimeoEmbed from '@/components/shared/VimeoEmbed'

interface ProjectHeroProps {
  heroVideoUrl?: string
  heroVideo?: { asset?: { url?: string } }
  heroImage?: { asset: { _ref: string } }
  title: string
}

/**
 * Prepare Vimeo embed URLs for inline playback.
 */
function prepareVimeoUrl(url: string): string {
  if (!url.includes('player.vimeo.com')) return url
  const u = new URL(url)
  if (!u.searchParams.has('autoplay')) u.searchParams.set('autoplay', '1')
  if (!u.searchParams.has('autopause')) u.searchParams.set('autopause', '0')
  if (!u.searchParams.has('muted')) u.searchParams.set('muted', '0')
  return u.toString()
}

export default function ProjectHero({
  heroVideoUrl,
  heroVideo,
  heroImage,
  title,
}: ProjectHeroProps) {
  // Priority: heroVideoUrl > heroVideo > heroImage
  if (heroVideoUrl) {
    const src = prepareVimeoUrl(heroVideoUrl)
    return (
      <section className="relative aspect-video w-full bg-bg-elevated">
        <VimeoEmbed src={src} title={title} />
      </section>
    )
  }

  if (heroVideo?.asset?.url) {
    return (
      <section className="relative aspect-video w-full bg-bg-elevated">
        <video
          src={heroVideo.asset.url}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      </section>
    )
  }

  if (heroImage?.asset) {
    // Render image contained within a padded section — no aggressive cropping.
    // Uses object-contain so banners, logos, and non-cinematic images
    // display at their natural proportions with the dark bg visible around them.
    return (
      <section className="flex w-full items-center justify-center bg-bg-elevated py-12 md:py-20">
        <div className="relative mx-auto w-full max-w-5xl px-6 md:px-10">
          <Image
            src={urlFor(heroImage).width(1600).auto('format').url()}
            alt={title}
            width={1600}
            height={900}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="h-auto w-full rounded-sm object-contain"
          />
        </div>
      </section>
    )
  }

  return (
    <section className="h-48 bg-bg-elevated" />
  )
}
