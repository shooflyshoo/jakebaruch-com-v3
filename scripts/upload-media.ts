import { config } from 'dotenv'
config({ path: '.env.local' })
import { createClient } from '@sanity/client'
import * as fs from 'fs'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-07-11',
  token: process.env.SANITY_API_TOKEN!,
  useCdn: false,
})

async function uploadFile(filePath: string, filename: string, type: 'image' | 'file') {
  const buffer = fs.readFileSync(filePath)
  const asset = await client.assets.upload(type, buffer, {
    filename,
    ...(type === 'file' ? { contentType: 'video/mp4' } : {}),
  })
  console.log(`  ↑ ${filename} → ${asset._id}`)
  return asset
}

async function patchProject(slug: string, data: Record<string, unknown>) {
  const id = await client.fetch(`*[_type == "project" && slug.current == $slug][0]._id`, { slug })
  if (!id) { console.log(`  ✗ NOT FOUND: ${slug}`); return }
  await client.patch(id).set(data).commit()
  console.log(`  ✓ Patched: ${slug}`)
}

function fileRef(assetId: string) {
  return { _type: 'file', asset: { _type: 'reference', _ref: assetId } }
}

function imageRef(assetId: string) {
  return { _type: 'image', asset: { _type: 'reference', _ref: assetId } }
}

async function main() {
  console.log('🎬 Uploading media and patching projects...\n')

  // ── Chevron TV (Dynamic Billboards) — 3 spots ──
  console.log('--- Chevron TV: 3 spots ---')
  const affection = await uploadFile('/tmp/cargo-media/Affection_15sec.mp4', 'chevron-affection-15s.mp4', 'file')
  const bigbird = await uploadFile('/tmp/cargo-media/Big_bird_15sec.mp4', 'chevron-bigbird-15s.mp4', 'file')
  const zero = await uploadFile('/tmp/cargo-media/Zero_15sec.mp4', 'chevron-zero-15s.mp4', 'file')
  // Extract a thumbnail from the first spot
  const { execSync } = await import('child_process')
  execSync('ffmpeg -y -ss 5 -i /tmp/cargo-media/Affection_15sec.mp4 -vframes 1 -q:v 1 -update 1 /tmp/chevron-tv-thumb.jpg 2>/dev/null')
  const chevThumb = await uploadFile('/tmp/chevron-tv-thumb.jpg', 'chevron-tv-thumb.jpg', 'image')
  await patchProject('chevron-tv', {
    heroVideo: fileRef(affection._id),
    thumbnail: imageRef(chevThumb._id),
    heroImage: imageRef(chevThumb._id),
    gallery: [
      { _key: 'g0', _type: 'mediaItem', mediaType: 'video', video: fileRef(affection._id), alt: 'Affection :15', caption: 'Affection :15' },
      { _key: 'g1', _type: 'mediaItem', mediaType: 'video', video: fileRef(bigbird._id), alt: 'Big Bird :15', caption: 'Big Bird :15' },
      { _key: 'g2', _type: 'mediaItem', mediaType: 'video', video: fileRef(zero._id), alt: 'Zero :15', caption: 'Zero :15' },
    ],
  })

  // ── Chevron Canada Town Pantry — 1080p video ──
  console.log('\n--- Chevron Canada: Town Pantry ---')
  const townPantry = await uploadFile('/tmp/portfolio/Town_Pantry_1080p_003_H264.mp4', 'chevron-town-pantry-1080p.mp4', 'file')
  execSync('ffmpeg -y -ss 3 -i /tmp/portfolio/Town_Pantry_1080p_003_H264.mp4 -vframes 1 -q:v 1 -update 1 /tmp/town-pantry-thumb.jpg 2>/dev/null')
  const tpThumb = await uploadFile('/tmp/town-pantry-thumb.jpg', 'chevron-town-pantry-thumb.jpg', 'image')
  await patchProject('chevron-canada-town-pantry', {
    heroVideo: fileRef(townPantry._id),
    thumbnail: imageRef(tpThumb._id),
    heroImage: imageRef(tpThumb._id),
  })

  // ── Chevron Home Team Sports — radio spot ──
  console.log('\n--- Chevron: Home Team Sports (radio) ---')
  const radioSpot = await uploadFile('/tmp/cargo-media/Chevron_Sports_Sponsorship_YOUR-CARS-FAN_radio.mp3', 'chevron-radio-spot.mp3', 'file')
  // Keep existing image, just note the radio spot is available

  // ── Blue Diamond Olympic Sponsorship — 2 videos ──
  console.log('\n--- Blue Diamond Olympic Sponsorship ---')
  const bdOlympics = await uploadFile('/tmp/cargo-media/BDI_Olympics_SN_Takeover_BW_2.mp4', 'blue-diamond-olympics-takeover.mp4', 'file')
  const bdSki = await uploadFile('/tmp/cargo-media/BD_Olympics_Ski_Snowboard.mov', 'blue-diamond-olympics-ski.mov', 'file')
  execSync('ffmpeg -y -ss 2 -i /tmp/cargo-media/BDI_Olympics_SN_Takeover_BW_2.mp4 -vframes 1 -q:v 1 -update 1 /tmp/bd-olympics-thumb.jpg 2>/dev/null')
  const bdThumb = await uploadFile('/tmp/bd-olympics-thumb.jpg', 'blue-diamond-olympics-thumb.jpg', 'image')
  await patchProject('blue-diamond-olympic-sponsorship', {
    heroVideo: fileRef(bdOlympics._id),
    heroImage: imageRef(bdThumb._id),
    thumbnail: imageRef(bdThumb._id),
    gallery: [
      { _key: 'g0', _type: 'mediaItem', mediaType: 'video', video: fileRef(bdOlympics._id), alt: 'Olympics Takeover', caption: 'Olympics Social Network Takeover' },
      { _key: 'g1', _type: 'mediaItem', mediaType: 'video', video: fileRef(bdSki._id), alt: 'Ski & Snowboard', caption: 'Ski & Snowboard Spot' },
    ],
  })

  // ── Blue Diamond Homepage Animation — use PNG screenshot ──
  console.log('\n--- Blue Diamond Homepage Animation ---')
  const bdHomepage = await uploadFile('/tmp/portfolio/Homepage_919x424.png', 'blue-diamond-homepage.png', 'image')
  await patchProject('blue-diamond-homepage-animation', {
    heroImage: imageRef(bdHomepage._id),
    thumbnail: imageRef(bdHomepage._id),
  })

  // ── SanDisk DataCenter — preroll video ──
  console.log('\n--- SanDisk DataCenter ---')
  const sdPreroll = await uploadFile('/tmp/cargo-media/Sandisk_2015_Preroll_1280x720_H264.mp4', 'sandisk-preroll-720p.mp4', 'file')
  execSync('ffmpeg -y -ss 3 -i /tmp/cargo-media/Sandisk_2015_Preroll_1280x720_H264.mp4 -vframes 1 -q:v 1 -update 1 /tmp/sandisk-thumb.jpg 2>/dev/null')
  const sdThumb = await uploadFile('/tmp/sandisk-thumb.jpg', 'sandisk-datacenter-thumb.jpg', 'image')
  await patchProject('sandisk-datacenter', {
    heroVideo: fileRef(sdPreroll._id),
    heroImage: imageRef(sdThumb._id),
    thumbnail: imageRef(sdThumb._id),
  })

  // ── Yahoo Fantasy Baseball — activation video ──
  console.log('\n--- Yahoo Fantasy Baseball ---')
  const fantasyBb = await uploadFile('/tmp/cargo-media/FantasyBaseball-Activation.mp4', 'yahoo-fantasy-baseball-activation.mp4', 'file')
  execSync('ffmpeg -y -ss 3 -i /tmp/cargo-media/FantasyBaseball-Activation.mp4 -vframes 1 -q:v 1 -update 1 /tmp/yahoo-bb-thumb.jpg 2>/dev/null')
  const yahooThumb = await uploadFile('/tmp/yahoo-bb-thumb.jpg', 'yahoo-fantasy-baseball-thumb.jpg', 'image')
  await patchProject('yahoo-fantasy-baseball-spring-training-activation', {
    heroVideo: fileRef(fantasyBb._id),
    heroImage: imageRef(yahooThumb._id),
    thumbnail: imageRef(yahooThumb._id),
  })

  // ── BMC projects — use PNG thumbnails from archive ──
  console.log('\n--- BMC projects (thumbnails) ---')
  const bmcThumb = await uploadFile('/tmp/portfolio/Cover-image-BMC.png', 'bmc-cover.png', 'image')
  const bmcCloudThumb = await uploadFile('/tmp/portfolio/BMC_thecloud_thumb.png', 'bmc-thecloud-thumb.png', 'image')
  const bmcItThumb = await uploadFile('/tmp/portfolio/it_for_the_win_thumb.png', 'bmc-itforthewin-thumb.png', 'image')
  await patchProject('bmc-the-cloud', { heroImage: imageRef(bmcCloudThumb._id), thumbnail: imageRef(bmcCloudThumb._id) })
  await patchProject('bmc-it-for-the-win', { heroImage: imageRef(bmcItThumb._id), thumbnail: imageRef(bmcItThumb._id) })
  await patchProject('bmc-super-fy-me', { heroImage: imageRef(bmcThumb._id), thumbnail: imageRef(bmcThumb._id) })

  // ── SanDisk Banners — use thumbnail ──
  console.log('\n--- SanDisk Banners (thumbnail) ---')
  const sdBannerThumb = await uploadFile('/tmp/portfolio/SanDisk_thumb.png', 'sandisk-banners-thumb.png', 'image')
  await patchProject('sandisk-banners', { heroImage: imageRef(sdBannerThumb._id), thumbnail: imageRef(sdBannerThumb._id) })

  console.log('\n✅ All media uploaded and projects patched!')
}

main().catch((err) => { console.error('Fatal:', err); process.exit(1) })
