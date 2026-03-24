import { config } from 'dotenv'
config({ path: '.env.local' })
import { createClient } from '@sanity/client'

// ── Client ─────────────────────────────────────────────────────────────────
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-07-11',
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

// ── Report counters ────────────────────────────────────────────────────────
const report = { created: 0, skipped: 0, updated: 0, errors: 0 }

function log(action: string, type: string, title: string) {
  const icon = action === 'created' ? '✓' : action === 'skipped' ? '–' : '↻'
  console.log(`  ${icon} [${action}] ${type}: ${title}`)
}

// ── Helpers ────────────────────────────────────────────────────────────────

/** Decode HTML-encoded ampersands in URLs */
function decodeUrl(url: string): string {
  return url.replace(/&amp;/g, '&')
}

/** Generate a deterministic _key for Portable Text blocks */
function key(prefix: string, index: number): string {
  return `${prefix}${index.toString(36)}`
}

/** Convert plain paragraphs into Portable Text blocks */
function toPortableText(
  paragraphs: string[],
  keyPrefix: string,
): Array<Record<string, unknown>> {
  return paragraphs.map((text, i) => ({
    _type: 'block',
    _key: key(keyPrefix, i),
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: key(`${keyPrefix}s`, i),
        text,
        marks: [],
      },
    ],
  }))
}

// ── Seed: Categories ───────────────────────────────────────────────────────

const CATEGORIES = [
  { title: 'Immersive & Emerging Tech', slug: 'immersive-emerging-tech' },
  { title: 'Experiential & Live', slug: 'experiential-live' },
  { title: 'Launches & Campaign Systems', slug: 'launches-campaign-systems' },
  { title: 'Web & Product Interactive', slug: 'web-product-interactive' },
  { title: 'Broadcast & Film Video', slug: 'broadcast-film-video' },
  { title: 'Social & Brand Platforms', slug: 'social-brand-platforms' },
  { title: 'OOH', slug: 'ooh' },
] as const

/** Map from category title to deterministic Sanity _id */
function categoryId(slug: string): string {
  return `category-${slug}`
}

async function seedCategories() {
  console.log('\n📁 Seeding categories...')
  for (const cat of CATEGORIES) {
    const id = categoryId(cat.slug)
    const existing = await client.getDocument(id)
    if (existing) {
      log('skipped', 'category', cat.title)
      report.skipped++
      continue
    }
    await client.createOrReplace({
      _id: id,
      _type: 'category',
      title: cat.title,
      slug: { _type: 'slug', current: cat.slug },
    })
    log('created', 'category', cat.title)
    report.created++
  }
}

// ── Seed: Site Settings Singleton ──────────────────────────────────────────

const SITE_SETTINGS_ID = 'siteSettings'

async function seedSiteSettings() {
  console.log('\n⚙️  Seeding site settings...')
  const existing = await client.getDocument(SITE_SETTINGS_ID)
  if (existing) {
    log('skipped', 'siteSettings', 'Site Settings')
    report.skipped++
    return
  }
  await client.createOrReplace({
    _id: SITE_SETTINGS_ID,
    _type: 'siteSettings',
    siteTitle: 'Jake Baruch',
    siteDescription:
      'Senior Creative Producer — work across OpenAI, Apple, Twitter, Chime, Yahoo, and more.',
    email: 'jakebaruch@gmail.com',
    socials: [
      {
        _key: 'linkedin',
        platform: 'LinkedIn',
        url: 'https://www.linkedin.com/in/jakebaruch/',
      },
      {
        _key: 'vimeo',
        platform: 'Vimeo',
        url: 'https://vimeo.com/jakebaruch',
      },
      {
        _key: 'instagram',
        platform: 'Instagram',
        url: 'https://www.instagram.com/jakebaruch/',
      },
    ],
    marqueeItems: [
      'Apple',
      'OpenAI',
      'Twitter',
      'Chime',
      'Yahoo',
      'Young & Rubicam',
      'Product Launches',
      'Broadcast',
      'Immersive',
      'Experiential',
      'Brand Systems',
      'Creative Production',
      'Vision Pro',
      'WWDC',
      'NBA Playoffs',
      'DevDay',
      'Times Square',
    ],
  })
  log('created', 'siteSettings', 'Site Settings')
  report.created++
}

// ── Seed: About Singleton ──────────────────────────────────────────────────

const ABOUT_ID = 'about'

async function seedAbout() {
  console.log('\n👤 Seeding about page...')
  const existing = await client.getDocument(ABOUT_ID)
  if (existing) {
    log('skipped', 'about', 'About')
    report.skipped++
    return
  }
  await client.createOrReplace({
    _id: ABOUT_ID,
    _type: 'about',
    headline: 'Creative Producer',
    experience: [
      {
        _key: 'openai',
        company: 'OpenAI',
        role: 'Creative Producer (Contract)',
        period: 'September 2025 – Present',
        description:
          'Creative Producer working across product launches, B2B marketing, and AI-powered creative tooling. Producing launch campaigns for flagship product moments — from keynote video content to product landing pages — while helping build the next generation of marketing tools that use AI to enhance how the creative team works.',
      },
      {
        _key: 'chime',
        company: 'Chime',
        role: 'Senior Producer (Contract)',
        period: 'January 2025 – May 2025',
        description: '',
      },
      {
        _key: 'apple',
        company: 'Apple',
        role: 'Interactive Producer, Special Projects Group (Contract)',
        period: 'January 2024 – December 2024',
        description: '',
      },
      {
        _key: 'twitter',
        company: 'Twitter',
        role: 'Lead Producer (FTE) & Senior Creative Producer (Freelance)',
        period: 'June 2019 – January 2023',
        description: '',
      },
      {
        _key: 'freelance',
        company: 'Freelance Creative Producer',
        role: 'Key Engagements & Clients',
        period: 'May 2015 – June 2019',
        description: '',
      },
      {
        _key: 'yr',
        company: 'Young & Rubicam',
        role: 'Producer',
        period: 'May 2013 – May 2015',
        description: '',
      },
    ],
    clients: [
      'OpenAI',
      'Apple',
      'Chime',
      'Twitter',
      'Yahoo',
      '19 Crimes',
      'BMC Software',
      'Chevron',
      'Citrix',
      'Blue Diamond',
      'SanDisk',
      'Transamerica',
      'Young & Rubicam',
    ],
  })
  log('created', 'about', 'About')
  report.created++
}

// ── Seed: OpenAI Projects ──────────────────────────────────────────────────

interface ProjectSeed {
  title: string
  slug: string
  client: string
  role: string
  year: string
  tier: number
  sortOrder: number
  featured: boolean
  categoryTitles: string[]
  tagline: string
  heroVideoUrl: string
  externalLinks: Array<{ label: string; url: string }>
  descriptionParagraphs: string[]
}

const OPENAI_PROJECTS: ProjectSeed[] = [
  {
    title: 'Apps in ChatGPT | DevDay 2025',
    slug: 'openai-apps-in-chatgpt-devday-2025',
    client: 'OpenAI',
    role: 'Creative Producer',
    year: '2025',
    tier: 1,
    sortOrder: 1,
    featured: true,
    categoryTitles: ['Launches & Campaign Systems', 'Broadcast & Film Video'],
    tagline:
      'Launch video for the introduction of third-party apps inside ChatGPT, unveiled at OpenAI\'s annual developer conference.',
    heroVideoUrl:
      'https://player.vimeo.com/video/1124696991?h=48198ca371&badge=0&autopause=0&player_id=0&app_id=58479&controls=0',
    externalLinks: [
      {
        label: 'OpenAI Blog',
        url: 'https://openai.com/index/introducing-apps-in-chatgpt/',
      },
      {
        label: 'TechCrunch',
        url: 'https://techcrunch.com/2025/10/06/openai-launches-apps-inside-of-chatgpt/',
      },
      {
        label: 'CNBC',
        url: 'https://www.cnbc.com/2025/10/06/open-ai-devday-live-updates-altman-jony-ive.html',
      },
      {
        label: 'VentureBeat',
        url: 'https://venturebeat.com/ai/openai-dev-day-2025-chatgpt-becomes-the-new-app-store-and-hardware-is-coming',
      },
    ],
    descriptionParagraphs: [
      'Produced the launch video for Apps in ChatGPT, OpenAI\u2019s transformation of its flagship product into an interactive platform where third-party applications run directly within conversations. The video premiered at DevDay 2025 \u2014 OpenAI\u2019s annual developer conference in San Francisco \u2014 as part of the keynote presentation by CEO Sam Altman to an audience of 1,500+ developers, with tens of thousands streaming live.',
      'The launch introduced apps from Booking.com, Canva, Coursera, Figma, Expedia, Spotify, and Zillow as the first partners, with the new Apps SDK built on the Model Context Protocol (MCP). The announcement was covered extensively by TechCrunch, CNBC, VentureBeat, InfoQ, and others, and represented a fundamental shift in ChatGPT\u2019s product identity \u2014 from conversational AI to interactive platform.',
    ],
  },
  {
    title: 'ChatGPT for Teachers | K-12 Education Launch',
    slug: 'openai-chatgpt-for-teachers-k12-launch',
    client: 'OpenAI',
    role: 'Creative Producer',
    year: '2025',
    tier: 1,
    sortOrder: 2,
    featured: true,
    categoryTitles: ['Launches & Campaign Systems', 'Broadcast & Film Video'],
    tagline:
      'Launch video and campaign assets for OpenAI\'s first dedicated K-12 education product, made free to every U.S. teacher and school district.',
    heroVideoUrl:
      'https://player.vimeo.com/video/1138268390?h=fd3600ec69&badge=0&autopause=0&player_id=0&app_id=58479&controls=0&muted=0',
    externalLinks: [
      {
        label: 'Product Page',
        url: 'https://chatgpt.com/plans/k12-teachers/',
      },
      {
        label: 'OpenAI Blog',
        url: 'https://openai.com/index/chatgpt-for-teachers/',
      },
      {
        label: 'CNBC',
        url: 'https://www.cnbc.com/2025/11/19/openai-chatgpt-for-teachers-k-12-educators.html',
      },
      {
        label: 'Education Week',
        url: 'https://www.edweek.org/technology/chatgpt-for-teachers-a-boon-a-bust-or-just-meh/2025/11',
      },
    ],
    descriptionParagraphs: [
      'Produced the launch video and campaign assets for ChatGPT for Teachers \u2014 OpenAI\u2019s first purpose-built product for K-12 education. The product provides a free, secure AI workspace for verified U.S. educators through June 2027, with education-grade privacy protections, collaboration tools, and district-level admin controls.',
      'The launch rolled out to an initial cohort of districts representing approximately 150,000 educators nationwide, with coverage from CNBC, Education Week, EdTech Digest, and others. The campaign positioned ChatGPT not as a student tool but as a professional resource for teachers \u2014 helping them adapt materials, personalize instruction, and reclaim planning time.',
    ],
  },
]

/** Resolve category titles to Sanity references */
function categoryRefs(
  titles: string[],
): Array<{ _type: 'reference'; _ref: string; _key: string }> {
  return titles.map((title) => {
    const cat = CATEGORIES.find((c) => c.title === title)
    if (!cat) throw new Error(`Unknown category: ${title}`)
    return {
      _type: 'reference' as const,
      _ref: categoryId(cat.slug),
      _key: cat.slug,
    }
  })
}

async function seedProjects() {
  console.log('\n🎬 Seeding OpenAI projects...')
  for (const proj of OPENAI_PROJECTS) {
    // Check by slug for idempotency
    const existing = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug: proj.slug },
    )
    if (existing) {
      log('skipped', 'project', proj.title)
      report.skipped++
      continue
    }

    try {
      await client.create({
        _type: 'project',
        title: proj.title,
        slug: { _type: 'slug', current: proj.slug },
        client: proj.client,
        role: proj.role,
        year: proj.year,
        tier: proj.tier,
        sortOrder: proj.sortOrder,
        featured: proj.featured,
        tagline: proj.tagline,
        heroVideoUrl: decodeUrl(proj.heroVideoUrl),
        categories: categoryRefs(proj.categoryTitles),
        externalLinks: proj.externalLinks.map((link, i) => ({
          _key: key('el', i),
          label: link.label,
          url: decodeUrl(link.url),
        })),
        description: toPortableText(proj.descriptionParagraphs, `desc${proj.sortOrder}`),
      })
      log('created', 'project', proj.title)
      report.created++
    } catch (err) {
      console.error(`  ✗ Error seeding project "${proj.title}":`, err)
      report.errors++
    }
  }
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Sanity Seed Script')
  console.log(`   Project: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}`)
  console.log(`   Dataset: ${process.env.NEXT_PUBLIC_SANITY_DATASET}`)

  await seedCategories()
  await seedSiteSettings()
  await seedAbout()
  await seedProjects()

  console.log('\n📊 Seed Report')
  console.log(`   Created: ${report.created}`)
  console.log(`   Skipped: ${report.skipped}`)
  console.log(`   Updated: ${report.updated}`)
  console.log(`   Errors:  ${report.errors}`)
  console.log('')
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
