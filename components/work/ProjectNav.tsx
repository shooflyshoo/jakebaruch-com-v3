import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

interface NavProject {
  title: string
  slug: { current: string }
  thumbnail?: { asset: { _ref: string } }
}

interface ProjectNavProps {
  prevProject?: NavProject | null
  nextProject?: NavProject | null
}

export default function ProjectNav({ prevProject, nextProject }: ProjectNavProps) {
  if (!prevProject && !nextProject) return null

  return (
    <nav className="border-t border-border">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-border">
        {prevProject ? (
          <Link
            href={`/work/${prevProject.slug.current}`}
            className="group flex items-center gap-4 px-6 py-8 md:px-10"
          >
            <span className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
              &larr;
            </span>
            {prevProject.thumbnail?.asset && (
              <div className="relative hidden h-12 w-20 overflow-hidden rounded-sm bg-bg-elevated sm:block">
                <Image
                  src={urlFor(prevProject.thumbnail).width(160).auto('format').url()}
                  alt={prevProject.title}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
            )}
            <div className="min-w-0">
              <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">Previous</p>
              <p className="truncate font-display text-[length:var(--text-sm)] text-text-primary transition-colors group-hover:text-accent">
                {prevProject.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/work/${nextProject.slug.current}`}
            className="group flex items-center justify-end gap-4 px-6 py-8 md:px-10"
          >
            <div className="min-w-0 text-right">
              <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">Next</p>
              <p className="truncate font-display text-[length:var(--text-sm)] text-text-primary transition-colors group-hover:text-accent">
                {nextProject.title}
              </p>
            </div>
            {nextProject.thumbnail?.asset && (
              <div className="relative hidden h-12 w-20 overflow-hidden rounded-sm bg-bg-elevated sm:block">
                <Image
                  src={urlFor(nextProject.thumbnail).width(160).auto('format').url()}
                  alt={nextProject.title}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
            )}
            <span className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
              &rarr;
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  )
}
