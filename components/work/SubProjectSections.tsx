import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import PortableText from '@/sanity/lib/portable-text'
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

interface DescriptionBlock {
  _key: string
  _type: string
  style?: string
  children?: Array<{ text: string }>
  [key: string]: unknown
}

interface SubProjectGroup {
  title: string
  descriptionBlocks: DescriptionBlock[]
  galleryItems: GalleryItem[]
}

function getGridClass(items: GalleryItem[]): string {
  const allVimeo = items.every((item) => item.mediaType === 'video' && item.videoUrl)
  const allUploadedVideo = items.every((item) => item.mediaType === 'video' && item.video?.asset?.url)

  if (allVimeo) return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)]'
  if (allUploadedVideo) {
    return items.length >= 3
      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto'
  }
  const imageCount = items.filter((item) => item.mediaType === 'image' || (!item.mediaType && item.image?.asset)).length
  if (imageCount >= 4) return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2 lg:grid-cols-3'
  return 'grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2'
}

function renderGalleryItem(item: GalleryItem, i: number) {
  if (item.mediaType === 'video' && item.videoUrl) {
    return (
      <figure key={i}>
        <div className="relative aspect-video overflow-hidden rounded-sm bg-bg-elevated">
          <VimeoEmbed src={item.videoUrl} title={item.alt || `Video ${i + 1}`} />
        </div>
        {item.caption && (
          <figcaption className="mt-2 font-body text-[length:var(--text-xs)] text-text-tertiary">{item.caption}</figcaption>
        )}
      </figure>
    )
  }
  if (item.mediaType === 'video' && item.video?.asset?.url) {
    const posterUrl = item.image?.asset ? urlFor(item.image).width(900).auto('format').url() : undefined
    return <GalleryVideo key={i} src={item.video.asset.url} caption={item.caption} poster={posterUrl} />
  }
  if (item.image?.asset) {
    return (
      <figure key={i}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-bg-elevated">
          <Image
            src={urlFor(item.image).width(900).auto('format').url()}
            alt={item.alt || `Image ${i + 1}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        {item.caption && (
          <figcaption className="mt-2 font-body text-[length:var(--text-xs)] text-text-tertiary">{item.caption}</figcaption>
        )}
      </figure>
    )
  }
  if (item.mediaType === 'audio' && item.audio?.asset?.url) {
    return (
      <figure key={i} className="col-span-full">
        <div className="mx-auto max-w-lg rounded-sm bg-bg-elevated p-6">
          <audio src={item.audio.asset.url} controls preload="metadata" className="w-full">
            {item.alt || 'Audio'}
          </audio>
        </div>
        {item.caption && (
          <figcaption className="mt-2 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">{item.caption}</figcaption>
        )}
      </figure>
    )
  }
  return null
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function groupSubProjects(description: DescriptionBlock[], gallery: GalleryItem[]): SubProjectGroup[] {
  const groups: SubProjectGroup[] = []
  let current: SubProjectGroup | null = null

  // Split description by h3 headers
  for (const block of description) {
    if (block.style === 'h3') {
      const title = block.children?.map((c) => c.text).join('') || ''
      current = { title, descriptionBlocks: [], galleryItems: [] }
      groups.push(current)
    } else if (current) {
      current.descriptionBlocks.push(block)
    }
    // Blocks before the first h3 are ignored (they're the intro, already in tagline)
  }

  // Match gallery items to groups by section name
  const sectionMap = new Map<string, GalleryItem[]>()
  for (const item of gallery) {
    const section = item.section || '__unsectioned__'
    if (!sectionMap.has(section)) sectionMap.set(section, [])
    sectionMap.get(section)!.push(item)
  }

  for (const group of groups) {
    const normTitle = normalize(group.title)
    // Find matching section (fuzzy: normalized title contains or is contained by section name)
    for (const [section, items] of sectionMap) {
      const normSection = normalize(section)
      if (normTitle.includes(normSection) || normSection.includes(normTitle)) {
        group.galleryItems = items
        sectionMap.delete(section)
        break
      }
    }
  }

  // Any remaining unsectioned gallery items go into a fallback group
  for (const [section, items] of sectionMap) {
    if (section === '__unsectioned__') continue
    // Unmatched sections — append as their own group
    groups.push({ title: section, descriptionBlocks: [], galleryItems: items })
  }

  return groups
}

interface SubProjectSectionsProps {
  description: DescriptionBlock[]
  gallery: GalleryItem[]
}

export default function SubProjectSections({ description, gallery }: SubProjectSectionsProps) {
  const groups = groupSubProjects(description, gallery)
  if (groups.length === 0) return null

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-[clamp(48px,6vh,96px)] md:px-10">
      <div className="space-y-[clamp(48px,6vh,96px)]">
        {groups.map((group, gi) => (
          <ScrollReveal key={gi} stagger={0.08}>
            <div className={gi > 0 ? 'border-t border-border pt-[clamp(32px,4vh,64px)]' : ''}>
              <h3 className="font-display text-[length:var(--text-lg)] text-text-primary">
                {group.title}
              </h3>
              {group.descriptionBlocks.length > 0 && (
                <div className="mt-4 max-w-3xl">
                  <PortableText value={group.descriptionBlocks} />
                </div>
              )}
              {group.galleryItems.length > 0 && (
                <div className={`mt-8 ${getGridClass(group.galleryItems)}`}>
                  {group.galleryItems.map((item, i) => renderGalleryItem(item, gi * 100 + i))}
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
