import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { workProjectsByTierQuery, categoriesQuery } from '@/sanity/lib/queries'
import FilterableGrid from '@/components/work/FilterableGrid'
import ProjectCard from '@/components/work/ProjectCard'
import ArchiveToggle from '@/components/work/ArchiveToggle'
import ScrollReveal from '@/components/shared/ScrollReveal'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects across product launches, broadcast, immersive experiences, and more.',
  openGraph: {
    title: 'Work — Jake Baruch',
    description: 'Selected projects across product launches, broadcast, immersive experiences, and more.',
  },
}

interface Project {
  _id: string
  title: string
  slug: { current: string }
  client?: string
  year?: string
  tagline?: string
  thumbnail?: { asset: { _ref: string } }
  heroVideoFileUrl?: string
  tier: number
  sortOrder?: number
  categories?: Array<{ _id: string; title: string; slug: { current: string } }>
}

interface Category {
  _id: string
  title: string
  slug: { current: string }
}

export default async function WorkPage() {
  const [projects, categories]: [Project[], Category[]] = await Promise.all([
    client.fetch(workProjectsByTierQuery),
    client.fetch(categoriesQuery),
  ])

  const mainProjects = projects.filter((p) => p.tier === 1 || p.tier === 2)
  const archiveProjects = projects.filter((p) => p.tier === 3)

  return (
    <div className="pt-32 pb-[clamp(80px,10vh,160px)]">
      {/* Header */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <h1 className="font-display text-[length:var(--text-3xl)] text-text-primary">
          Work
        </h1>

        <FilterableGrid projects={mainProjects} categories={categories} />
      </div>

      {/* Archive: Tier 3 */}
      {archiveProjects.length > 0 && (
        <div className="mx-auto mt-20 max-w-[1440px] px-6 md:px-10">
          <div className="border-t border-border pt-8">
            <p className="mb-4 font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
              Archive
            </p>
            <ArchiveToggle>
              <ScrollReveal stagger={0.06}>
                <div className="grid grid-cols-1 gap-x-[clamp(16px,2vw,32px)] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                  {archiveProjects.map((project) => (
                    <ProjectCard
                      key={project._id}
                      title={project.title}
                      slug={project.slug.current}
                      client={project.client}
                      year={project.year}
                      thumbnail={project.thumbnail}
                      categories={project.categories}
                      tier={project.tier}
                      heroVideoFileUrl={project.heroVideoFileUrl}
                    />
                  ))}
                </div>
              </ScrollReveal>
            </ArchiveToggle>
          </div>
        </div>
      )}
    </div>
  )
}
