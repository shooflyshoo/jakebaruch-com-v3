import { urlFor } from '@/sanity/lib/image'
import ParallaxImage from '@/components/shared/ParallaxImage'

interface ProjectHeroProps {
  heroVideoUrl?: string
  heroVideo?: { asset?: { url?: string } }
  heroImage?: { asset: { _ref: string } }
  title: string
}

export default function ProjectHero({
  heroVideoUrl,
  heroVideo,
  heroImage,
  title,
}: ProjectHeroProps) {
  // Priority: heroVideoUrl > heroVideo > heroImage
  if (heroVideoUrl) {
    return (
      <section className="relative aspect-video w-full bg-bg-elevated">
        <iframe
          src={heroVideoUrl}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          frameBorder="0"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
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

  // No hero media — render a minimal header
  return (
    <section className="h-48 bg-bg-elevated" />
  )
}
