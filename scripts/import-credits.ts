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

const canonicalBase = path.resolve('OLD TEMP/portfolio-canonical-GvN6UJ/projects')

// Mapping from canonical slugs to Sanity slugs (for merged projects)
const slugMap: Record<string, string> = {
  'sandisk-banners': 'sandisk',
  'sandisk-datacenter': 'sandisk',
  'citrix-html5-mobile': 'citrix',
  'citrix-synergy': 'citrix',
  'citrix-workspace': 'citrix',
}

async function main() {
  // Get all projects that are missing credits in Sanity
  const projects = await client.fetch(
    `*[_type == 'project']{'slug': slug.current, 'creditCount': count(credits), credits}`
  )

  const missingCredits = projects.filter(
    (p: any) => !p.credits || p.credits.length === 0
  )

  console.log(`\n=== Importing Credits ===`)
  console.log(`Projects missing credits in Sanity: ${missingCredits.length}\n`)

  let imported = 0
  let skipped = 0

  for (const project of missingCredits) {
    const sanitySlug = project.slug

    // Find canonical slug(s) that map to this Sanity slug
    const canonicalSlugs: string[] = []

    // Check if any merged slugs point to this project
    for (const [canonical, sanity] of Object.entries(slugMap)) {
      if (sanity === sanitySlug) canonicalSlugs.push(canonical)
    }

    // Also check the direct slug
    const directPath = path.join(canonicalBase, sanitySlug, 'credits.json')
    if (fs.existsSync(directPath)) {
      canonicalSlugs.unshift(sanitySlug)
    }

    if (canonicalSlugs.length === 0) {
      console.log(`  ⊘ ${sanitySlug} — no canonical data found`)
      skipped++
      continue
    }

    // Collect all credits from canonical sources (deduplicated)
    const allCredits: Array<{ role: string; name: string }> = []
    const seen = new Set<string>()

    for (const cSlug of canonicalSlugs) {
      const creditsPath = path.join(canonicalBase, cSlug, 'credits.json')
      if (!fs.existsSync(creditsPath)) continue

      const credits = JSON.parse(fs.readFileSync(creditsPath, 'utf8'))
      for (const c of credits) {
        const key = `${c.label || c.role}:${c.value || c.name}`
        if (!seen.has(key)) {
          seen.add(key)
          allCredits.push({
            role: c.label || c.role || '',
            name: c.value || c.name || '',
          })
        }
      }
    }

    if (allCredits.length === 0) {
      console.log(`  ⊘ ${sanitySlug} — canonical credits empty`)
      skipped++
      continue
    }

    // Format for Sanity (credits field is array of objects with _key)
    const sanityCredits = allCredits.map((c, i) => ({
      _type: 'credit',
      _key: `cr-${Date.now()}-${i}`,
      role: c.role,
      name: c.name,
    }))

    // Find and patch the Sanity document
    const doc = await client.fetch(
      `*[_type == 'project' && slug.current == $slug][0]{_id}`,
      { slug: sanitySlug }
    )

    if (!doc) {
      console.log(`  ⚠ ${sanitySlug} — not found in Sanity`)
      skipped++
      continue
    }

    await client.patch(doc._id).set({ credits: sanityCredits }).commit()

    console.log(
      `  ✓ ${sanitySlug} — imported ${allCredits.length} credits` +
        (canonicalSlugs.length > 1
          ? ` (merged from: ${canonicalSlugs.join(', ')})`
          : '')
    )
    imported++
  }

  console.log(`\n✅ Done! Imported: ${imported}, Skipped: ${skipped}`)
}

main().catch((e) => console.error(e))
