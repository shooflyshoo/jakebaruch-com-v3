import type { Metadata } from 'next'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { aboutPageQuery, siteSettingsQuery } from '@/sanity/lib/queries'
import ScrollReveal from '@/components/shared/ScrollReveal'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume — Jake Baruch, Lead Creative Producer.',
}

const RESUME_PDF_URL =
  'https://www.dropbox.com/scl/fi/cefu4xst2p5pinjnk1fhi/JakeBaruch_Resume-7.2.25.pdf?rlkey=np5l44fgeb9q4grqzyrepiz0z&dl=1'

const SKILLS = [
  {
    title: 'Leadership & Strategy',
    details: 'Process Development, Budget Forecasting, Team Mentorship, Vendor Resourcing, Contract Negotiation',
  },
  {
    title: 'Integrated Creative Production',
    details: 'Campaigns, Immersive Content, Live-Action & Post, Web & Mobile, OOH & Experiential',
  },
  {
    title: 'AI & Creative Direction',
    details: 'Prompt Engineering, ComfyUI, Ollama, Bolt, ChatGPT, Claude, Gemini',
  },
  {
    title: 'Tech',
    details: 'WorkFront, Jira, Figma, Adobe Creative Suite, HTML, CSS, Python',
  },
]

const EDUCATION = [
  {
    institution: 'University of San Diego',
    detail: 'Juris Doctor, 2011',
    note: 'Admitted to the California Bar, 2012',
  },
  {
    institution: 'University of Michigan',
    detail: 'Bachelor of Arts, 2006',
    note: 'Dual majors in Philosophy & Film',
  },
]

// Supplemental highlights per company (not stored in Sanity — formal resume details)
const HIGHLIGHTS: Record<string, string[]> = {
  OpenAI: [
    'Produced launch videos for flagship product moments including DevDay 2025 and ChatGPT for Teachers, the company\u2019s first K-12 education product.',
    'Working across product launches, B2B marketing, and the next generation of AI-powered creative tooling.',
  ],
  Chime: [
    'Partnered with agencies (Johannes Leonardo, Mojo Supermarket) to launch broadcast TV commercials for the NBA Playoffs and an anthem film featuring Deion Sanders, key initiatives for Chime\u2019s IPO.',
    'As one of two producers, established foundational production processes with the operations team to track budgets and create scalable workflows.',
  ],
  Apple: [
    'Led production for immersive content for Apple\u2019s latest technologies, producing the first fully immersive environment for the WWDC 2024 Developer app on Vision Pro.',
    'Drove process improvement by leading project retrospectives with cross-functional partners to refine workflows for future product launches.',
  ],
  Twitter: [
    'Developed and implemented new production processes for the internal agency to streamline creative development for major product launches (Spaces, Communities).',
    'Oversaw and mentored junior producers, managing project assignments and fostering professional growth.',
  ],
  'Freelance Creative Producer': [
    'Produced multi-million-dollar campaigns for Yahoo! Sports across multiple platforms.',
    'Developed mobile apps for Transamerica, optimizing user experience for iOS & Android.',
    'Produced a brand launch documentary for the non-profit Cool Effect, which premiered at the Paris COP21 Climate Conference.',
  ],
  'Young & Rubicam': [
    'Produced digital and broadcast projects for clients including Chevron, Blue Diamond, and Crystal Cruises.',
  ],
}

interface ExperienceEntry {
  company: string
  role: string
  period: string
  description?: string
}

export default async function ResumePage() {
  const [about, settings] = await Promise.all([
    client.fetch(aboutPageQuery),
    client.fetch(siteSettingsQuery),
  ])

  const experience: ExperienceEntry[] = about?.experience || []
  const email = settings?.email || 'jakebaruch@gmail.com'

  return (
    <div className="pt-32 pb-[clamp(80px,10vh,160px)]">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        {/* Header */}
        <ScrollReveal stagger={0.1}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-[length:var(--text-3xl)] leading-[1.1] text-text-primary">
                Jake Baruch
              </h1>
              <p className="mt-2 font-body text-[length:var(--text-lg)] text-text-secondary">
                Lead Creative Producer
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <a
                href={`mailto:${email}`}
                className="font-body text-[length:var(--text-sm)] text-accent transition-colors hover:text-accent-hover"
              >
                {email}
              </a>
              <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">
                San Francisco / Remote
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Summary */}
        <ScrollReveal className="mt-10 border-t border-border pt-8">
          <p className="font-body text-[length:var(--text-base)] leading-relaxed text-text-secondary">
            A Lead Creative Producer passionate about bringing engaging stories,
            experiences, and products to life. I thrive on collaborating with
            cross-functional teams to deliver exceptional work, on time and on
            budget. As a law school graduate and active member of the California
            Bar, I bring analytical rigor and effective negotiation to the
            creative process. My background in film grounds my work in strong
            narrative, proving why the intersection of art and technology is so
            compelling.
          </p>
        </ScrollReveal>

        {/* Experience */}
        <section className="mt-12">
          <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            Experience
          </p>
          <ScrollReveal className="mt-6 divide-y divide-border" stagger={0.08}>
            {experience.map((entry) => {
              const highlights = HIGHLIGHTS[entry.company] || []
              return (
                <div key={entry.company + entry.period} className="py-8 first:pt-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <p className="font-display text-[length:var(--text-lg)] text-text-primary">
                        {entry.company}
                      </p>
                      <p className="font-body text-[length:var(--text-sm)] font-medium text-text-secondary">
                        {entry.role}
                      </p>
                    </div>
                    <p className="font-body text-[length:var(--text-xs)] text-text-tertiary sm:text-right">
                      {entry.period}
                    </p>
                  </div>
                  {highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {highlights.map((h, i) => (
                        <li
                          key={i}
                          className="relative pl-4 font-body text-[length:var(--text-sm)] leading-relaxed text-text-secondary before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-text-tertiary"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </ScrollReveal>
        </section>

        {/* Skills */}
        <section className="mt-12 border-t border-border pt-8">
          <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            Skills
          </p>
          <ScrollReveal className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.06}>
            {SKILLS.map((skill) => (
              <div key={skill.title}>
                <p className="font-body text-[length:var(--text-sm)] font-medium text-text-primary">
                  {skill.title}
                </p>
                <p className="mt-1 font-body text-[length:var(--text-xs)] leading-relaxed text-text-secondary">
                  {skill.details}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </section>

        {/* Education */}
        <section className="mt-12 border-t border-border pt-8">
          <p className="font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-tertiary">
            Education
          </p>
          <ScrollReveal className="mt-6 space-y-6" stagger={0.08}>
            {EDUCATION.map((ed) => (
              <div key={ed.institution}>
                <p className="font-display text-[length:var(--text-base)] text-text-primary">
                  {ed.institution}
                </p>
                <p className="mt-1 font-body text-[length:var(--text-sm)] text-text-secondary">
                  {ed.detail}
                </p>
                <p className="font-body text-[length:var(--text-xs)] text-text-tertiary">
                  {ed.note}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </section>

        {/* Download PDF */}
        <div className="mt-12 border-t border-border pt-8">
          <Link
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-accent px-8 py-3 font-body text-[length:var(--text-sm)] uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-bg-primary"
          >
            Download PDF Resume
          </Link>
        </div>
      </div>
    </div>
  )
}
