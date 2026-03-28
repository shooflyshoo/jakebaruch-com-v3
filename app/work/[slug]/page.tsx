import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { projectBySlugQuery, workProjectsByTierQuery } from '@/sanity/lib/queries'
import ProjectHero from '@/components/work/ProjectHero'
import ProjectContent from '@/components/work/ProjectContent'
import ProjectGallery from '@/components/work/ProjectGallery'
import ProjectCredits from '@/components/work/ProjectCredits'
import ProjectNav from '@/components/work/ProjectNav'
import SubProjectSections from '@/components/work/SubProjectSections'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await client.fetch(projectBySlugQuery, { slug })
  if (!project) return { title: 'Project Not Found' }

  const description = project.tagline || `${project.title} by Jake Baruch`
  const ogImage = project.thumbnail?.asset
    ? urlFor(project.thumbnail).width(1200).height(630).auto('format').url()
    : undefined

  return {
    title: project.title,
    description,
    openGraph: {
      title: `${project.title} — Jake Baruch`,
      description,
      type: 'article',
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630 }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Jake Baruch`,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  }
}

export async function generateStaticParams() {
  const projects = await client.fetch(workProjectsByTierQuery)
  return projects.map((p: { slug: { current: string } }) => ({
    slug: p.slug.current,
  }))
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await client.fetch(projectBySlugQuery, { slug })

  if (!project) notFound()

  // Detect consolidated projects: description has h3 blocks AND gallery has sectioned items
  const descBlocks = Array.isArray(project.description) ? project.description : []
  const hasH3 = descBlocks.some((b: { style?: string }) => b.style === 'h3')
  const hasSections = project.gallery?.some((g: { section?: string }) => g.section)
  const isConsolidated = hasH3 && hasSections

  return (
    <article className="pt-0">
      <ProjectHero
        heroVideoUrl={project.heroVideoUrl}
        heroVideo={project.heroVideo}
        heroImage={project.heroImage}
        title={project.title}
      />
      <ProjectContent
        title={project.title}
        client={project.client}
        role={project.role}
        year={project.year}
        tagline={project.tagline}
        description={project.description}
        categories={project.categories}
        externalLinks={project.externalLinks}
        externalUrl={project.externalUrl}
        credits={project.credits}
        hideDescription={isConsolidated}
      />
      {isConsolidated ? (
        <SubProjectSections description={descBlocks} gallery={project.gallery || []} />
      ) : (
        <ProjectGallery items={project.gallery} />
      )}
      <ProjectCredits credits={project.credits} />
      <ProjectNav
        prevProject={project.prevProject}
        nextProject={project.nextProject}
      />
    </article>
  )
}
