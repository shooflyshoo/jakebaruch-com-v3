'use client'

import { useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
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
  tier: number
  categories?: Array<{ _id: string; title: string; slug: { current: string } }>
}

interface Category {
  _id: string
  title: string
  slug: { current: string }
}

interface FilterableGridProps {
  projects: Project[]
  categories: Category[]
}

export default function FilterableGrid({ projects, categories }: FilterableGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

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

  const handleFilter = useCallback(
    (categoryId: string | null) => {
      if (!gridRef.current || prefersReducedMotion()) {
        setActiveFilter(categoryId)
        return
      }

      // Capture current state for Flip
      const state = Flip.getState(gridRef.current.querySelectorAll('.project-card'))

      setActiveFilter(categoryId)

      // After React re-renders, animate the layout change
      requestAnimationFrame(() => {
        if (!gridRef.current) return
        Flip.from(state, {
          duration: DURATION.normal,
          ease: EASE.smooth,
          stagger: 0.04,
          absolute: true,
          onEnter: (elements) =>
            gsap.fromTo(
              elements,
              { opacity: 0, scale: 0.9 },
              { opacity: 1, scale: 1, duration: DURATION.fast },
            ),
          onLeave: (elements) =>
            gsap.to(elements, { opacity: 0, scale: 0.9, duration: DURATION.fast }),
        })
        ScrollTrigger.refresh()
      })
    },
    [],
  )

  const filtered = activeFilter
    ? projects.filter((p) =>
        p.categories?.some((c) => c._id === activeFilter),
      )
    : projects

  return (
    <>
      {/* Filter pills */}
      <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Filter projects by category">
        <button
          onClick={() => handleFilter(null)}
          aria-pressed={activeFilter === null}
          className={`rounded-full border px-4 py-1.5 font-body text-[length:var(--text-xs)] transition-colors ${
            activeFilter === null
              ? 'border-accent bg-accent/10 text-accent'
              : 'border-border text-text-secondary hover:border-text-secondary hover:text-text-primary'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => handleFilter(cat._id)}
            aria-pressed={activeFilter === cat._id}
            className={`rounded-full border px-4 py-1.5 font-body text-[length:var(--text-xs)] transition-colors ${
              activeFilter === cat._id
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-text-secondary hover:border-text-secondary hover:text-text-primary'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="mt-12 grid grid-cols-1 gap-x-[clamp(16px,2vw,32px)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((project) => (
          <div
            key={project._id}
            className={`project-card ${project.tier === 1 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            data-flip-id={project._id}
          >
            <ProjectCard
              title={project.title}
              slug={project.slug.current}
              client={project.client}
              year={project.year}
              thumbnail={project.thumbnail}
              categories={project.categories}
              tier={project.tier}
              heroVideoFileUrl={project.heroVideoFileUrl}
            />
          </div>
        ))}
      </div>
    </>
  )
}
