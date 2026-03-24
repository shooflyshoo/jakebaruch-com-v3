import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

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

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
      <div className="grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2">
        {items.map((item, i) => {
          if (item.mediaType === 'video' && item.videoUrl) {
            return (
              <div key={i} className="relative aspect-video overflow-hidden rounded-sm bg-bg-elevated">
                <iframe
                  src={item.videoUrl}
                  title={item.alt || `Gallery video ${i + 1}`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            )
          }

          if (item.mediaType === 'video' && item.video?.asset?.url) {
            return (
              <div key={i} className="relative aspect-video overflow-hidden rounded-sm bg-bg-elevated">
                <video
                  src={item.video.asset.url}
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
            )
          }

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
