import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import VideoPreviewCard from './VideoPreviewCard'

interface ProjectCardProps {
  title: string
  slug: string
  client?: string
  year?: string
  thumbnail?: { asset: { _ref: string } }
  categories?: Array<{ title: string }>
  /** Whether this card renders in the hero row (larger, wider aspect) */
  isHero?: boolean
  /** Sanity CDN video URL for hover preview */
  heroVideoFileUrl?: string
  previewStart?: number
  previewEnd?: number
}

export default function ProjectCard({
  title,
  slug,
  client: clientName,
  year,
  thumbnail,
  categories,
  isHero = false,
  heroVideoFileUrl,
  previewStart,
  previewEnd,
}: ProjectCardProps) {
  const aspect = isHero ? 'aspect-[16/10]' : 'aspect-[4/3]'

  return (
    <Link href={`/work/${slug}`} className="group block" data-cursor="project">
      <article>
        <VideoPreviewCard videoFileUrl={heroVideoFileUrl} previewStart={previewStart} previewEnd={previewEnd}>
          {thumbnail?.asset ? (
            <div className={`relative ${aspect} overflow-hidden rounded-sm bg-bg-elevated`}>
              <Image
                src={urlFor(thumbnail).width(isHero ? 1200 : 800).auto('format').url()}
                alt={title}
                fill
                sizes={isHero ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <div className={`${aspect} rounded-sm bg-bg-elevated`} />
          )}
        </VideoPreviewCard>
        <div className="mt-3">
          <h3 className="font-display text-[length:var(--text-base)] text-text-primary transition-colors group-hover:text-accent">
            {title}
          </h3>
          <p className="mt-1 font-body text-[length:var(--text-xs)] text-text-secondary">
            {[clientName, year].filter(Boolean).join(' · ')}
            {categories && categories.length > 0 && (
              <span className="text-text-tertiary">
                {' — '}
                {categories.map((c) => c.title).join(', ')}
              </span>
            )}
          </p>
        </div>
      </article>
    </Link>
  )
}
