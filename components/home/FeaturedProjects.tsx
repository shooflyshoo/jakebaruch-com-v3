'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { urlFor } from '@/sanity/lib/image'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'
import VideoPreviewCard from '@/components/work/VideoPreviewCard'

interface Project {
  _id: string
  title: string
  slug: { current: string }
  client?: string
  tagline?: string
  thumbnail?: { asset: { _ref: string } }
  heroImage?: { asset: { _ref: string } }
  heroVideoFileUrl?: string
  previewStart?: number
  previewEnd?: number
  categories?: Array<{ _id: string; title: string }>
}

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !gridRef.current) return

      const cards = gridRef.current.querySelectorAll('.project-card')
      gsap.from(cards, {
        opacity: 0,
        y: 80,
        duration: DURATION.normal,
        stagger: 0.15,
        ease: EASE.smooth,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { scope: gridRef, dependencies: [] },
  )

  if (!projects || projects.length === 0) return null

  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-[clamp(40px,5vh,80px)] pb-[clamp(80px,10vh,160px)] md:px-10">
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2"
      >
        {projects.map((project) => {
          const image = project.thumbnail || project.heroImage

          return (
            <Link
              key={project._id}
              href={`/work/${project.slug.current}`}
              className="project-card group"
              data-cursor="project"
            >
              <article>
                <VideoPreviewCard
                  videoFileUrl={project.heroVideoFileUrl}
                  previewStart={project.previewStart}
                  previewEnd={project.previewEnd}
                >
                  {image?.asset && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-bg-elevated">
                      <Image
                        src={urlFor(image).width(1200).auto('format').url()}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  {!image?.asset && (
                    <div className="aspect-[16/10] rounded-sm bg-bg-elevated" />
                  )}
                </VideoPreviewCard>
                <div className="mt-4">
                  <h3 className="font-display text-[length:var(--text-lg)] text-text-primary transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-body text-[length:var(--text-sm)] text-text-secondary">
                    {project.client}
                  </p>
                  {project.tagline && (
                    <p className="mt-1 font-body text-[length:var(--text-xs)] leading-relaxed text-text-tertiary line-clamp-2">
                      {project.tagline}
                    </p>
                  )}
                </div>
              </article>
            </Link>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/work"
          className="inline-block font-body text-[length:var(--text-sm)] uppercase tracking-widest text-accent transition-colors hover:text-accent-hover"
        >
          View All Work &rarr;
        </Link>
      </div>
    </section>
  )
}
