import { urlFor } from '@/sanity/lib/image'
import ParallaxImage from '@/components/shared/ParallaxImage'
import VimeoEmbed from '@/components/shared/VimeoEmbed'
import HeroUploadedVideo from '@/components/work/HeroUploadedVideo'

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
  if (!u.searchParams.has('muted')) u.searchParams.set('muted', '1')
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
      <section>
        <HeroUploadedVideo src={heroVideo.asset.url} title={title} />
      </section>
    )
  }

  if (heroImage?.asset) {
    return (
      <section className="flex w-full items-center justify-center bg-bg-elevated py-8 md:py-12">
        <div className="relative mx-auto w-full max-w-3xl px-6 md:px-10">
          <ParallaxImage
            src={urlFor(heroImage).width(960).auto('format').url()}
            alt={title}
            width={960}
            height={540}
            fill={false}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            intensity={15}
          />
        </div>
      </section>
    )
  }

  return (
    <section className="h-48 bg-bg-elevated" />
  )
}
