'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ProjectCard from '@/components/work/ProjectCard'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'

interface Project {
  _id: string
  title: string
  slug: { current: string }
  client?: string
  year?: string
  thumbnail?: { asset: { _ref: string } }
  heroVideoFileUrl?: string
  previewStart?: number
  previewEnd?: number
  tier: number
  categories?: Array<{ _id: string; title: string; slug: { current: string } }>
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLDivElement>(null)

  // Staggered entrance on first load
  useGSAP(
    () => {
      if (prefersReducedMotion() || !gridRef.current) return

      const cards = gridRef.current.querySelectorAll('.project-card')
      gsap.from(cards, {
        opacity: 0,
        y: 60,
        duration: DURATION.normal,
        stagger: 0.08,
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

  // Split into hero row (first 2 tier-1) and standard grid (everything else)
  const heroes: Project[] = []
  const gridItems: Project[] = []
  for (const p of projects) {
    if (p.tier === 1 && heroes.length < 2) {
      heroes.push(p)
    } else {
      gridItems.push(p)
    }
  }

  return (
    <div ref={gridRef} className="mt-12 space-y-12">
      {/* Hero row — first 2 tier-1 projects, side by side */}
      {heroes.length > 0 && (
        <div className="grid grid-cols-1 gap-[clamp(16px,2vw,32px)] sm:grid-cols-2">
          {heroes.map((project) => (
            <div key={project._id} className="project-card">
              <ProjectCard
                title={project.title}
                slug={project.slug.current}
                client={project.client}
                year={project.year}
                thumbnail={project.thumbnail}
                categories={project.categories}
                isHero
                heroVideoFileUrl={project.heroVideoFileUrl}
                previewStart={project.previewStart}
                previewEnd={project.previewEnd}
              />
            </div>
          ))}
        </div>
      )}

      {/* Standard grid — symmetrical, equal-width cards */}
      {gridItems.length > 0 && (
        <div className="grid grid-cols-1 gap-x-[clamp(16px,2vw,32px)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {gridItems.map((project) => (
            <div key={project._id} className="project-card">
              <ProjectCard
                title={project.title}
                slug={project.slug.current}
                client={project.client}
                year={project.year}
                thumbnail={project.thumbnail}
                categories={project.categories}
                heroVideoFileUrl={project.heroVideoFileUrl}
                previewStart={project.previewStart}
                previewEnd={project.previewEnd}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
