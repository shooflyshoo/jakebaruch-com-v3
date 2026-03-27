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

interface VideoUpload {
  slug: string
  filePath: string
  field: 'heroVideo' | 'gallery'
  caption?: string
}

const uploads: VideoUpload[] = [
  // Direct uploads (small enough, no compression needed)
  {
    slug: 'condo-tv-commercial',
    filePath: 'Downloaded Vimeo Videos/condo___chime_v1 (1080p).mp4',
    field: 'heroVideo',
  },
  {
    slug: 'you-re-making-it-anthem-film',
    filePath: 'Downloaded Vimeo Videos/all_the_way_up___chime_v1 (1080p).mp4',
    field: 'heroVideo',
  },
  // NBA Playoffs gallery items
  {
    slug: 'nba-playoffs-tv-commercials',
    filePath: 'Downloaded Vimeo Videos/cashphrase___chime_v1 (1080p).mp4',
    field: 'gallery',
    caption: 'Cashphrase',
  },
  {
    slug: 'nba-playoffs-tv-commercials',
    filePath: 'Downloaded Vimeo Videos/the_biggest_perk___chime_v1 (1080p).mp4',
    field: 'gallery',
    caption: 'The Biggest Perk',
  },
]

// These will be added after compression completes
const compressedUploads: VideoUpload[] = [
  {
    slug: 'mama-i-made-it-ongoing-social-series',
    filePath: '/tmp/mama-hero-720p.mp4',
    field: 'heroVideo',
  },
  {
    slug: 'cool-effect-launch-video',
    filePath: '/tmp/cool-effect-hero.mp4',
    field: 'heroVideo',
  },
]

async function uploadVideo(upload: VideoUpload) {
  const absolutePath = path.isAbsolute(upload.filePath)
    ? upload.filePath
    : path.resolve(upload.filePath)

  if (!fs.existsSync(absolutePath)) {
    console.log(`  ⚠ File not found: ${absolutePath}`)
    return false
  }

  const sizeMB = (fs.statSync(absolutePath).size / 1048576).toFixed(1)
  console.log(`  ↑ Uploading ${path.basename(absolutePath)} (${sizeMB}MB)...`)

  const fileBuffer = fs.readFileSync(absolutePath)
  const asset = await client.assets.upload('file', fileBuffer, {
    filename: path.basename(absolutePath),
    contentType: 'video/mp4',
  })

  // Find the project document
  const project = await client.fetch(
    `*[_type == 'project' && slug.current == $slug][0]{_id, title, gallery}`,
    { slug: upload.slug }
  )

  if (!project) {
    console.log(`  ⚠ Project not found: ${upload.slug}`)
    return false
  }

  if (upload.field === 'heroVideo') {
    await client
      .patch(project._id)
      .set({
        heroVideo: {
          _type: 'file',
          asset: { _type: 'reference', _ref: asset._id },
        },
        // Clear Vimeo embed URL since we now have the native file
        heroVideoUrl: '',
      })
      .commit()
    console.log(`  ✓ Set heroVideo on ${upload.slug}`)
  } else if (upload.field === 'gallery') {
    const galleryItem = {
      _type: 'mediaItem',
      _key: `vid-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mediaType: 'video',
      video: {
        _type: 'file',
        asset: { _type: 'reference', _ref: asset._id },
      },
      alt: upload.caption || '',
      caption: upload.caption || '',
    }
    await client
      .patch(project._id)
      .setIfMissing({ gallery: [] })
      .append('gallery', [galleryItem])
      .commit()
    console.log(`  ✓ Added to gallery on ${upload.slug}: ${upload.caption}`)
  }
  return true
}

async function main() {
  const mode = process.argv[2] || 'direct'

  const list = mode === 'compressed' ? compressedUploads : uploads

  console.log(`\n=== Uploading ${list.length} videos (${mode}) ===\n`)

  for (const upload of list) {
    console.log(`--- ${upload.slug} ---`)
    try {
      await uploadVideo(upload)
    } catch (err: any) {
      console.log(`  ✗ Error: ${err.message}`)
    }
    console.log('')
  }

  console.log('✅ Done!')
}

main()
