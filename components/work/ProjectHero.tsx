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
    return (
      <section className="relative aspect-[16/9] w-full bg-bg-elevated">
        <ParallaxImage
          src={urlFor(heroImage).width(1920).auto('format').url()}
          alt={title}
          sizes="100vw"
          priority
          className="absolute inset-0"
          intensity={40}
        />
      </section>
    )
  }

  return (
    <section className="h-48 bg-bg-elevated" />
  )
}
