import { createClient } from '@sanity/client'
import * as fs from 'fs'
import * as path from 'path'
import { config } from 'dotenv'
config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

const canonicalBase = path.resolve(
  'OLD TEMP/portfolio-canonical-GvN6UJ/projects'
)

// Convert plain text paragraphs to Portable Text blocks
function textToPortableText(
  text: string
): Array<{ _type: string; _key: string; style: string; children: any[] }> {
  const paragraphs = text
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0)

  return paragraphs.map((para, i) => ({
    _type: 'block',
    _key: `desc-${Date.now()}-${i}`,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `span-${Date.now()}-${i}`,
        text: para,
        marks: [],
      },
    ],
  }))
}

// Mapping for merged projects
const slugMap: Record<string, string> = {
  'sandisk-banners': 'sandisk',
  'sandisk-datacenter': 'sandisk',
  'citrix-html5-mobile': 'citrix',
  'citrix-synergy': 'citrix',
  'citrix-workspace': 'citrix',
}

async function main() {
  // Get projects with empty/short descriptions
  const projects = await client.fetch(
    `*[_type == 'project']{'slug': slug.current, description}`
  )

  const needsDesc = projects.filter(
    (p: any) => !p.description || p.description.length < 2
  )

  console.log(`\n=== Importing Descriptions ===`)
  console.log(`Projects needing descriptions: ${needsDesc.length}\n`)

  let imported = 0
  let skipped = 0

  for (const project of needsDesc) {
    const sanitySlug = project.slug

    // For merged projects, combine body texts
    const canonicalSlugs: string[] = []
    for (const [canonical, sanity] of Object.entries(slugMap)) {
      if (sanity === sanitySlug) canonicalSlugs.push(canonical)
    }
    const directPath = path.join(canonicalBase, sanitySlug, 'body.mdx')
    if (fs.existsSync(directPath)) {
      canonicalSlugs.unshift(sanitySlug)
    }

    if (canonicalSlugs.length === 0) {
      console.log(`  ⊘ ${sanitySlug} — no canonical data`)
      skipped++
      continue
    }

    // Collect body text
    let bodyText = ''
    for (const cSlug of canonicalSlugs) {
      const bodyPath = path.join(canonicalBase, cSlug, 'body.mdx')
      if (!fs.existsSync(bodyPath)) continue
      const text = fs.readFileSync(bodyPath, 'utf8').trim()
      if (text.length > 5) {
        if (bodyText.length > 0) bodyText += '\n\n'
        bodyText += text
      }
    }

    // Also check the project.json lede/summary for fallback
    if (bodyText.length < 10) {
      for (const cSlug of canonicalSlugs) {
        const projPath = path.join(canonicalBase, cSlug, 'project.json')
        if (!fs.existsSync(projPath)) continue
        const proj = JSON.parse(fs.readFileSync(projPath, 'utf8'))
        const lede = proj.lede || proj.summary || proj.excerpt || ''
        if (lede.length > bodyText.length) bodyText = lede
      }
    }

    if (bodyText.length < 10) {
      console.log(`  ⊘ ${sanitySlug} — body text too short (${bodyText.length} chars)`)
      skipped++
      continue
    }

    // Convert to Portable Text
    const portableText = textToPortableText(bodyText)

    // Find and patch
    const doc = await client.fetch(
      `*[_type == 'project' && slug.current == $slug][0]{_id}`,
      { slug: sanitySlug }
    )

    if (!doc) {
      console.log(`  ⚠ ${sanitySlug} — not found in Sanity`)
      skipped++
      continue
    }

    await client
      .patch(doc._id)
      .set({ description: portableText })
      .commit()

    console.log(
      `  ✓ ${sanitySlug} — imported ${bodyText.length} chars as ${portableText.length} block(s)`
    )
    imported++
  }

  console.log(`\n✅ Done! Imported: ${imported}, Skipped: ${skipped}`)
}

main().catch((e) => console.error(e))
