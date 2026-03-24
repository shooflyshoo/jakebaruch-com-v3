import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import VimeoEmbed from '@/components/shared/VimeoEmbed'

interface GalleryItem {
  mediaType?: string
  image?: { asset: { _ref: string } }
  video?: { asset?: { url?: string } }
  videoUrl?: string
  alt?: string
  caption?: string
}

export default function ProjectGallery({ items }: { items?: GalleryItem[] }) {
  if (!items || items.length === 0) return null

  // Classify items
  const hasVimeo = items.some((item) => item.mediaType === 'video' && item.videoUrl)
  const allUploadedVideo = items.every((item) => item.mediaType === 'video' && item.video?.asset?.url)
  const allVimeo = items.every((item) => item.mediaType === 'video' && item.videoUrl)

  // Layout logic:
  // - All Vimeo embeds: single column, full width (high-quality video)
  // - All uploaded videos (SWF conversions): contained grid, smaller scale
  // - Mixed or images: responsive 2-column grid
  let gridClass: string
  if (allVimeo) {
    gridClass = 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)]'
  } else if (allUploadedVideo) {
    // Multiple small banner animations — show in a neat grid
    gridClass = items.length >= 3
      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto'
  } else {
    gridClass = 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2'
  }

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
      <div className={gridClass}>
        {items.map((item, i) => {
          // Vimeo embeds — full width, professional video
          if (item.mediaType === 'video' && item.videoUrl) {
            return (
              <figure key={i}>
                <div className="relative aspect-video overflow-hidden rounded-sm bg-bg-elevated">
                  <VimeoEmbed
                    src={item.videoUrl}
                    title={item.alt || `Gallery video ${i + 1}`}
                  />
                </div>
                {item.caption && (
                  <figcaption className="mt-2 font-body text-[length:var(--text-xs)] text-text-tertiary">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            )
          }

          // Uploaded video files — contained, tasteful scale
          if (item.mediaType === 'video' && item.video?.asset?.url) {
            return (
              <figure key={i}>
                <div className="relative overflow-hidden rounded-sm bg-bg-elevated shadow-md shadow-black/20">
                  <video
                    src={item.video.asset.url}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-auto"
                  />
                </div>
                {item.caption && (
                  <figcaption className="mt-2 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            )
          }

          // Images
          if (item.image?.asset) {
            return (
              <figure key={i}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-bg-elevated">
                  <Image
                    src={urlFor(item.image).width(900).auto('format').url()}
                    alt={item.alt || `Gallery image ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {item.caption && (
                  <figcaption className="mt-2 font-body text-[length:var(--text-xs)] text-text-tertiary">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            )
          }

          return null
        })}
      </div>
    </section>
  )
}
