import { config } from 'dotenv'
config({ path: '.env.local' })
import { createClient } from '@sanity/client'
import * as fs from 'fs'
import * as path from 'path'

// ── Client ─────────────────────────────────────────────────────────────────
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-07-11',
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

// ── Paths ──────────────────────────────────────────────────────────────────
const CONTENT_ROOT = path.resolve(
  __dirname,
  '../content/jakebaruch-portfolio-public-codex-canonical-public-bootstrap/content',
)

// ── Report ─────────────────────────────────────────────────────────────────
const report = { created: 0, skipped: 0, updated: 0, errors: 0, assetsUploaded: 0, assetsSkipped: 0 }

function log(action: string, type: string, title: string) {
  const icon =
    action === 'created' ? '✓' : action === 'skipped' ? '–' : action === 'error' ? '✗' : '↻'
  console.log(`  ${icon} [${action}] ${type}: ${title}`)
}

// ── Helpers ────────────────────────────────────────────────────────────────

function decodeUrl(url: string): string {
  return url.replace(/&amp;/g, '&')
}

function key(prefix: string, index: number): string {
  return `${prefix}${index.toString(36)}`
}

function toPortableText(paragraphs: string[], keyPrefix: string) {
  return paragraphs.map((text, i) => ({
    _type: 'block',
    _key: key(keyPrefix, i),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key(`${keyPrefix}s`, i), text, marks: [] }],
  }))
}

function readJson(filePath: string) {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

/** Upload an image URL to Sanity and return an image reference, or null on failure */
async function uploadImageUrl(
  url: string,
  filename: string,
): Promise<{ _type: 'image'; asset: { _type: 'reference'; _ref: string } } | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) {
      console.log(`    ⚠ Image fetch failed (${res.status}): ${url.slice(0, 80)}`)
      report.assetsSkipped++
      return null
    }
    const buffer = Buffer.from(await res.arrayBuffer())
    const asset = await client.assets.upload('image', buffer, { filename })
    report.assetsUploaded++
    return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
  } catch (err) {
    console.log(`    ⚠ Image upload failed: ${(err as Error).message?.slice(0, 80)}`)
    report.assetsSkipped++
    return null
  }
}

// ── Categories ─────────────────────────────────────────────────────────────

const CATEGORIES = [
  { title: 'Immersive & Emerging Tech', slug: 'immersive-emerging-tech' },
  { title: 'Experiential & Live', slug: 'experiential-live' },
  { title: 'Launches & Campaign Systems', slug: 'launches-campaign-systems' },
  { title: 'Web & Product Interactive', slug: 'web-product-interactive' },
  { title: 'Broadcast & Film Video', slug: 'broadcast-film-video' },
  { title: 'Social & Brand Platforms', slug: 'social-brand-platforms' },
  { title: 'OOH', slug: 'ooh' },
] as const

function categoryId(slug: string): string {
  return `category-${slug}`
}

const CATEGORY_SLUG_MAP = new Map<string, (typeof CATEGORIES)[number]>(CATEGORIES.map((c) => [c.slug, c]))

function resolveCategoryRefs(
  primary: string | undefined,
  secondary: string[] | undefined,
  rawTags: string[] | undefined,
  slug: string,
  title: string,
): Array<{ _type: 'reference'; _ref: string; _key: string }> {
  const slugs = new Set<string>()
  if (primary && CATEGORY_SLUG_MAP.has(primary)) slugs.add(primary)
  if (secondary) secondary.forEach((s) => { if (CATEGORY_SLUG_MAP.has(s)) slugs.add(s) })

  // OOH detection
  const tags = (rawTags || []).map((t) => t.toLowerCase())
  const allText = [...tags, slug, title.toLowerCase()].join(' ')
  if (
    tags.includes('ooh') ||
    tags.includes('dooh') ||
    allText.includes('dooh') ||
    allText.includes('times-square') ||
    allText.includes('times square') ||
    allText.includes('subway') ||
    allText.includes('billboard') ||
    allText.includes('out-of-home')
  ) {
    slugs.add('ooh')
  }

  return Array.from(slugs).map((s) => ({
    _type: 'reference' as const,
    _ref: categoryId(s),
    _key: s,
  }))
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

// ── Tier Assignments ───────────────────────────────────────────────────────

const TIER_MAP: Record<string, { tier: number; sortOrder?: number }> = {
  // Tier 1 — Hero/Featured
  'openai-apps-in-chatgpt-devday-2025': { tier: 1, sortOrder: 1 },
  'openai-chatgpt-for-teachers-k12-launch': { tier: 1, sortOrder: 2 },
  'apple-vision-pro-immersive-environment-wwdc24': { tier: 1, sortOrder: 3 },
  'twitter-rebrand-launch-video': { tier: 1, sortOrder: 4 },
  'nba-playoffs-tv-commercials': { tier: 1, sortOrder: 5 },
  'spaces-launch-video': { tier: 1, sortOrder: 6 },
  // Tier 2 — Standard
  'you-re-making-it-anthem-film': { tier: 2 },
  'condo-tv-commercial': { tier: 2 },
  'mama-i-made-it-ongoing-social-series': { tier: 2 },
  'yahoo-nfl-livestream-launch': { tier: 2 },
  'yahoo-fantasy-baseball-spring-training-activation': { tier: 2 },
  'twitter-is': { tier: 2 },
  'hack-week-2022': { tier: 2 },
  '19-crimes-website': { tier: 2 },
  'yahoo-world-cup-russia-coverage': { tier: 2 },
  'me-on-twitter': { tier: 2 },
  'pride-nyc-dooh': { tier: 2 },
  'thegameawards': { tier: 2 },
  // Tier 3 — everything else defaults
}

function getTier(slug: string): number {
  return TIER_MAP[slug]?.tier ?? 3
}

function getSortOrder(slug: string, featuredWeight: number | undefined): number {
  if (TIER_MAP[slug]?.sortOrder) return TIER_MAP[slug].sortOrder!
  return featuredWeight ?? 0
}

// ── Site Settings Singleton ────────────────────────────────────────────────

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
      { _key: 'linkedin', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/jakebaruch/' },
      { _key: 'vimeo', platform: 'Vimeo', url: 'https://vimeo.com/jakebaruch' },
      { _key: 'instagram', platform: 'Instagram', url: 'https://www.instagram.com/jakebaruch/' },
    ],
    marqueeItems: [
      'Apple', 'OpenAI', 'Twitter', 'Chime', 'Yahoo', 'Young & Rubicam',
      'Product Launches', 'Broadcast', 'Immersive', 'Experiential',
      'Brand Systems', 'Creative Production', 'Vision Pro', 'WWDC',
      'NBA Playoffs', 'DevDay', 'Times Square',
    ],
  })
  log('created', 'siteSettings', 'Site Settings')
  report.created++
}

// ── About Singleton ────────────────────────────────────────────────────────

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
      { _key: 'chime', company: 'Chime', role: 'Senior Producer (Contract)', period: 'January 2025 – May 2025', description: '' },
      { _key: 'apple', company: 'Apple', role: 'Interactive Producer, Special Projects Group (Contract)', period: 'January 2024 – December 2024', description: '' },
      { _key: 'twitter', company: 'Twitter', role: 'Lead Producer (FTE) & Senior Creative Producer (Freelance)', period: 'June 2019 – January 2023', description: '' },
      { _key: 'freelance', company: 'Freelance Creative Producer', role: 'Key Engagements & Clients', period: 'May 2015 – June 2019', description: '' },
      { _key: 'yr', company: 'Young & Rubicam', role: 'Producer', period: 'May 2013 – May 2015', description: '' },
    ],
    clients: [
      'OpenAI', 'Apple', 'Chime', 'Twitter', 'Yahoo', '19 Crimes', 'Cool Effect',
      'BMC Software', 'Chevron', 'Texaco', 'Citrix', 'Blue Diamond', 'SanDisk',
      'Crystal Cruises', 'Transamerica', 'Young & Rubicam',
    ],
  })
  log('created', 'about', 'About')
  report.created++
}

// ── OpenAI Fixture Projects ────────────────────────────────────────────────

interface FixtureProject {
  title: string; slug: string; client: string; role: string; year: string
  tier: number; sortOrder: number; featured: boolean
  categoryTitles: string[]; tagline: string; heroVideoUrl: string
  externalLinks: Array<{ label: string; url: string }>
  descriptionParagraphs: string[]
}

const OPENAI_PROJECTS: FixtureProject[] = [
  {
    title: 'Apps in ChatGPT | DevDay 2025',
    slug: 'openai-apps-in-chatgpt-devday-2025',
    client: 'OpenAI', role: 'Creative Producer', year: '2025',
    tier: 1, sortOrder: 1, featured: true,
    categoryTitles: ['Launches & Campaign Systems', 'Broadcast & Film Video'],
    tagline: "Launch video for the introduction of third-party apps inside ChatGPT, unveiled at OpenAI's annual developer conference.",
    heroVideoUrl: 'https://player.vimeo.com/video/1124696991?h=48198ca371&badge=0&autopause=0&player_id=0&app_id=58479&controls=0',
    externalLinks: [
      { label: 'OpenAI Blog', url: 'https://openai.com/index/introducing-apps-in-chatgpt/' },
      { label: 'TechCrunch', url: 'https://techcrunch.com/2025/10/06/openai-launches-apps-inside-of-chatgpt/' },
      { label: 'CNBC', url: 'https://www.cnbc.com/2025/10/06/open-ai-devday-live-updates-altman-jony-ive.html' },
      { label: 'VentureBeat', url: 'https://venturebeat.com/ai/openai-dev-day-2025-chatgpt-becomes-the-new-app-store-and-hardware-is-coming' },
    ],
    descriptionParagraphs: [
      'Produced the launch video for Apps in ChatGPT, OpenAI\u2019s transformation of its flagship product into an interactive platform where third-party applications run directly within conversations. The video premiered at DevDay 2025 \u2014 OpenAI\u2019s annual developer conference in San Francisco \u2014 as part of the keynote presentation by CEO Sam Altman to an audience of 1,500+ developers, with tens of thousands streaming live.',
      'The launch introduced apps from Booking.com, Canva, Coursera, Figma, Expedia, Spotify, and Zillow as the first partners, with the new Apps SDK built on the Model Context Protocol (MCP). The announcement was covered extensively by TechCrunch, CNBC, VentureBeat, InfoQ, and others, and represented a fundamental shift in ChatGPT\u2019s product identity \u2014 from conversational AI to interactive platform.',
    ],
  },
  {
    title: 'ChatGPT for Teachers | K-12 Education Launch',
    slug: 'openai-chatgpt-for-teachers-k12-launch',
    client: 'OpenAI', role: 'Creative Producer', year: '2025',
    tier: 1, sortOrder: 2, featured: true,
    categoryTitles: ['Launches & Campaign Systems', 'Broadcast & Film Video'],
    tagline: "Launch video and campaign assets for OpenAI's first dedicated K-12 education product, made free to every U.S. teacher and school district.",
    heroVideoUrl: 'https://player.vimeo.com/video/1138268390?h=fd3600ec69&badge=0&autopause=0&player_id=0&app_id=58479&controls=0&muted=0',
    externalLinks: [
      { label: 'Product Page', url: 'https://chatgpt.com/plans/k12-teachers/' },
      { label: 'OpenAI Blog', url: 'https://openai.com/index/chatgpt-for-teachers/' },
      { label: 'CNBC', url: 'https://www.cnbc.com/2025/11/19/openai-chatgpt-for-teachers-k-12-educators.html' },
      { label: 'Education Week', url: 'https://www.edweek.org/technology/chatgpt-for-teachers-a-boon-a-bust-or-just-meh/2025/11' },
    ],
    descriptionParagraphs: [
      'Produced the launch video and campaign assets for ChatGPT for Teachers \u2014 OpenAI\u2019s first purpose-built product for K-12 education. The product provides a free, secure AI workspace for verified U.S. educators through June 2027, with education-grade privacy protections, collaboration tools, and district-level admin controls.',
      'The launch rolled out to an initial cohort of districts representing approximately 150,000 educators nationwide, with coverage from CNBC, Education Week, EdTech Digest, and others. The campaign positioned ChatGPT not as a student tool but as a professional resource for teachers \u2014 helping them adapt materials, personalize instruction, and reclaim planning time.',
    ],
  },
]

async function seedFixtureProjects() {
  console.log('\n🎬 Seeding OpenAI fixture projects...')
  for (const proj of OPENAI_PROJECTS) {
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
        client: proj.client, role: proj.role, year: proj.year,
        tier: proj.tier, sortOrder: proj.sortOrder, featured: proj.featured,
        tagline: proj.tagline,
        heroVideoUrl: decodeUrl(proj.heroVideoUrl),
        categories: proj.categoryTitles.map((title) => {
          const cat = CATEGORIES.find((c) => c.title === title)!
          return { _type: 'reference' as const, _ref: categoryId(cat.slug), _key: cat.slug }
        }),
        externalLinks: proj.externalLinks.map((link, i) => ({
          _key: key('el', i), label: link.label, url: decodeUrl(link.url),
        })),
        description: toPortableText(proj.descriptionParagraphs, `desc${proj.sortOrder}`),
      })
      log('created', 'project', proj.title)
      report.created++
    } catch (err) {
      console.error(`  ✗ Error seeding fixture "${proj.title}":`, err)
      report.errors++
    }
  }
}

// ── Canonical Projects ─────────────────────────────────────────────────────

async function seedCanonicalProjects() {
  console.log('\n🎬 Seeding canonical projects...')
  const projectsDir = path.join(CONTENT_ROOT, 'projects')
  const dirs = fs.readdirSync(projectsDir).sort()

  for (const dir of dirs) {
    const jsonPath = path.join(projectsDir, dir, 'project.json')
    if (!fs.existsSync(jsonPath)) continue

    const p = readJson(jsonPath)
    const slug: string = p.slug

    // Skip if already exists
    const existing = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug },
    )
    if (existing) {
      log('skipped', 'project', p.title)
      report.skipped++
      continue
    }

    try {
      const tier = getTier(slug)
      const sortOrder = getSortOrder(slug, p.featuredWeight)
      const featured = tier === 1

      // Year: canonical has integer or null
      let year = p.year ? String(p.year) : undefined
      if (!year && p.dateLabel) {
        const match = p.dateLabel.match(/\d{4}/)
        if (match) year = match[0]
      }

      // Tagline: lede > summary > excerpt
      const tagline = p.lede || p.summary || p.excerpt || undefined

      // Categories
      const categories = resolveCategoryRefs(
        p.capabilities?.primary,
        p.capabilities?.secondary,
        p.rawTags,
        slug,
        p.title,
      )

      // Hero media
      let heroImage: ReturnType<typeof uploadImageUrl> extends Promise<infer T> ? T : never = null
      let heroVideoUrl: string | undefined

      if (p.heroMedia) {
        const hm = p.heroMedia
        if (hm.kind === 'embed' && hm.provider === 'vimeo-embed') {
          heroVideoUrl = decodeUrl(hm.src?.remote || hm.src?.local || '')
          // Also try to get a poster from cardMedia
          if (p.cardMedia?.src?.remote) {
            heroImage = await uploadImageUrl(p.cardMedia.src.remote, `${slug}-hero.jpg`)
          }
        } else if (hm.kind === 'image' && hm.src?.remote) {
          heroImage = await uploadImageUrl(hm.src.remote, `${slug}-hero.jpg`)
        } else if (hm.kind === 'video' && p.cardMedia?.src?.remote) {
          // Native video — use cardMedia as hero fallback
          heroImage = await uploadImageUrl(p.cardMedia.src.remote, `${slug}-hero.jpg`)
        } else if (p.cardMedia?.src?.remote) {
          // Artifact or unknown — use cardMedia
          heroImage = await uploadImageUrl(p.cardMedia.src.remote, `${slug}-hero.jpg`)
        }
      }

      // Thumbnail
      let thumbnail: typeof heroImage = null
      if (p.cardMedia?.src?.remote) {
        thumbnail = await uploadImageUrl(p.cardMedia.src.remote, `${slug}-thumb.jpg`)
      }

      // External links / URL
      let externalUrl: string | undefined
      let externalLinks: Array<{ _key: string; label: string; url: string }> | undefined
      if (p.pressLinks && p.pressLinks.length > 1) {
        externalLinks = p.pressLinks.map((link: { title: string; url: string }, i: number) => ({
          _key: key('pl', i),
          label: link.title,
          url: decodeUrl(link.url),
        }))
      } else if (p.pressLinks && p.pressLinks.length === 1) {
        externalUrl = decodeUrl(p.pressLinks[0].url)
      }

      // Build the document
      const doc: Record<string, unknown> = {
        _type: 'project',
        title: p.title,
        slug: { _type: 'slug', current: slug },
        client: p.client || undefined,
        role: p.role || undefined,
        year,
        tagline,
        tier,
        sortOrder,
        featured,
        categories: categories.length > 0 ? categories : undefined,
      }

      if (heroImage) doc.heroImage = heroImage
      if (heroVideoUrl) doc.heroVideoUrl = heroVideoUrl
      if (thumbnail) doc.thumbnail = thumbnail
      if (externalUrl) doc.externalUrl = externalUrl
      if (externalLinks) doc.externalLinks = externalLinks

      await client.create(doc as Parameters<typeof client.create>[0])
      log('created', 'project', p.title)
      report.created++
    } catch (err) {
      console.error(`  ✗ Error seeding "${p.title}":`, (err as Error).message?.slice(0, 120))
      report.errors++
    }
  }
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Sanity Seed Script (Full Canonical Import)')
  console.log(`   Project: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}`)
  console.log(`   Dataset: ${process.env.NEXT_PUBLIC_SANITY_DATASET}`)
  console.log(`   Content: ${CONTENT_ROOT}`)

  if (!fs.existsSync(CONTENT_ROOT)) {
    console.error('❌ Canonical content directory not found:', CONTENT_ROOT)
    process.exit(1)
  }

  await seedCategories()
  await seedSiteSettings()
  await seedAbout()
  await seedFixtureProjects()
  await seedCanonicalProjects()

  console.log('\n📊 Seed Report')
  console.log(`   Created:  ${report.created}`)
  console.log(`   Skipped:  ${report.skipped}`)
  console.log(`   Updated:  ${report.updated}`)
  console.log(`   Errors:   ${report.errors}`)
  console.log(`   Assets uploaded: ${report.assetsUploaded}`)
  console.log(`   Assets skipped:  ${report.assetsSkipped}`)
  console.log('')
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
