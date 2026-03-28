import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import VimeoEmbed from '@/components/shared/VimeoEmbed'
import GalleryVideo from '@/components/work/GalleryVideo'
import ScrollReveal from '@/components/shared/ScrollReveal'

interface GalleryItem {
  mediaType?: string
  image?: { asset: { _ref: string } }
  video?: { asset?: { url?: string } }
  audio?: { asset?: { url?: string } }
  videoUrl?: string
  alt?: string
  caption?: string
  section?: string
}

interface SectionGroup {
  section: string | null
  items: GalleryItem[]
}

function groupBySection(items: GalleryItem[]): SectionGroup[] {
  const groups: SectionGroup[] = []
  let current: SectionGroup | null = null

  for (const item of items) {
    const sec = item.section || null
    if (!current || current.section !== sec) {
      current = { section: sec, items: [item] }
      groups.push(current)
    } else {
      current.items.push(item)
    }
  }

  return groups
}

function getGridClass(items: GalleryItem[]): string {
  const allVimeo = items.every((item) => item.mediaType === 'video' && item.videoUrl)
  const allUploadedVideo = items.every((item) => item.mediaType === 'video' && item.video?.asset?.url)

  if (allVimeo) {
    return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)]'
  } else if (allUploadedVideo) {
    return items.length >= 3
      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto'
  }
  // Image-heavy sections get 3 columns
  const imageCount = items.filter((item) => item.mediaType === 'image' || (!item.mediaType && item.image?.asset)).length
  if (imageCount >= 4) {
    return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2 lg:grid-cols-3'
  }
  return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2'
}

function renderItem(item: GalleryItem, i: number) {
  // Vimeo embeds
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

  // Uploaded video files
  if (item.mediaType === 'video' && item.video?.asset?.url) {
    const posterUrl = item.image?.asset
      ? urlFor(item.image).width(900).auto('format').url()
      : undefined
    return (
      <GalleryVideo
        key={i}
        src={item.video.asset.url}
        caption={item.caption}
        poster={posterUrl}
      />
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

  // Audio files
  if (item.mediaType === 'audio' && item.audio?.asset?.url) {
    return (
      <figure key={i} className="col-span-full">
        <div className="mx-auto max-w-lg rounded-sm bg-bg-elevated p-6">
          <audio
            src={item.audio.asset.url}
            controls
            preload="metadata"
            className="w-full"
          >
            {item.alt || 'Audio'}
          </audio>
        </div>
        {item.caption && (
          <figcaption className="mt-2 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">
            {item.caption}
          </figcaption>
        )}
      </figure>
    )
  }

  return null
}

export default function ProjectGallery({ items }: { items?: GalleryItem[] }) {
  if (!items || items.length === 0) return null

  const groups = groupBySection(items)
  const hasSections = groups.some((g) => g.section)

  // No sections — render flat grid as before
  if (!hasSections) {
    return (
      <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
        <ScrollReveal stagger={0.06}>
          <div className={getGridClass(items)}>
            {items.map((item, i) => renderItem(item, i))}
          </div>
        </ScrollReveal>
      </section>
    )
  }

  // Sectioned layout — each group gets its own header and grid
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
      <div className="space-y-[clamp(32px,4vh,64px)]">
        {groups.map((group, gi) => (
          <ScrollReveal key={gi} stagger={0.06}>
            <div>
              {group.section && (
                <h3 className="mb-6 font-display text-[length:var(--text-base)] uppercase tracking-widest text-text-tertiary">
                  {group.section}
                </h3>
              )}
              <div className={getGridClass(group.items)}>
                {group.items.map((item, i) => renderItem(item, gi * 100 + i))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
