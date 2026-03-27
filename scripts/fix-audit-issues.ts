/**
 * fix-audit-issues.ts
 * Fixes identified from live Cargo site audit (2026-03-27):
 * 1. NBA Playoffs: remove duplicate externalUrl (already in externalLinks)
 * 2. AlwaysProud: remove wrong Twitter hashtag/pic links (not real press)
 * 3. Transamerica: fix tagline placeholder "Habbit App"
 * 4. Texaco Brand Banners: fix tagline placeholder "Previous"
 * 5. Communities Launch Video: add missing year (2021)
 * 6. Twitter Rebrand: remove dead blog.twitter.com externalUrl
 */
import { createClient } from '@sanity/client'
import { config } from 'dotenv'
config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

async function getDocId(slug: string): Promise<string | null> {
  const doc = await client.fetch(
    `*[_type == 'project' && slug.current == $slug][0]{_id}`,
    { slug }
  )
  return doc?._id ?? null
}

async function main() {
  console.log('\n=== Applying Audit Fixes ===\n')

  // ── 1. NBA Playoffs: remove duplicate externalUrl ──────────────────────────
  {
    const id = await getDocId('nba-playoffs-tv-commercials')
    if (id) {
      await client.patch(id).unset(['externalUrl']).commit()
      console.log('✓ nba-playoffs-tv-commercials — removed duplicate externalUrl')
    } else {
      console.log('⚠ nba-playoffs-tv-commercials — not found')
    }
  }

  // ── 2. AlwaysProud: remove wrong externalLinks (hashtag/pic links) ─────────
  {
    const id = await getDocId('alwaysproud')
    if (id) {
      // Replace with the actual @TwitterOpen tweet that was embedded on Cargo
      await client
        .patch(id)
        .set({
          externalLinks: [
            {
              _type: 'object',
              _key: 'alwaysproud-tweet-1',
              label: '@TwitterOpen',
              url: 'https://twitter.com/TwitterOpen/status/1270059226157719556',
            },
          ],
        })
        .commit()
      console.log('✓ alwaysproud — replaced wrong links with actual tweet permalink')
    } else {
      console.log('⚠ alwaysproud — not found')
    }
  }

  // ── 3. Transamerica: fix tagline "Habbit App" ──────────────────────────────
  {
    const id = await getDocId('transamerica-2')
    if (id) {
      await client
        .patch(id)
        .set({
          tagline:
            'Produced an iOS and Android app for Transamerica helping users build healthy habits in 66 days.',
        })
        .commit()
      console.log('✓ transamerica-2 — fixed tagline')
    } else {
      console.log('⚠ transamerica-2 — not found')
    }
  }

  // ── 4. Texaco Brand Banners: fix tagline "Previous" ───────────────────────
  {
    const id = await getDocId('texaco-brand-banners')
    if (id) {
      await client
        .patch(id)
        .set({
          tagline: 'Produced brand identity flash banner campaigns for Texaco.',
        })
        .commit()
      console.log('✓ texaco-brand-banners — fixed tagline')
    } else {
      console.log('⚠ texaco-brand-banners — not found')
    }
  }

  // ── 5. Communities Launch Video: add year 2021 ────────────────────────────
  {
    const id = await getDocId('communities-launch-video')
    if (id) {
      await client.patch(id).set({ year: '2021' }).commit()
      console.log('✓ communities-launch-video — added year 2021')
    } else {
      console.log('⚠ communities-launch-video — not found')
    }
  }

  // ── 6. Twitter Rebrand: remove dead blog.twitter.com externalUrl ──────────
  {
    const id = await getDocId('twitter-rebrand-launch-video')
    if (id) {
      await client.patch(id).unset(['externalUrl']).commit()
      console.log('✓ twitter-rebrand-launch-video — removed dead blog.twitter.com URL')
    } else {
      console.log('⚠ twitter-rebrand-launch-video — not found')
    }
  }

  console.log('\n✅ Done!')
}

main().catch((e) => console.error(e))
