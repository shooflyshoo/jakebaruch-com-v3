import { groq } from 'next-sanity'

// ── Site Settings ──────────────────────────────────────────────────────────
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    siteDescription,
    "ogImageUrl": ogImage.asset->url,
    email,
    socials[] {
      platform,
      url
    },
    resumeFile {
      asset->{ url }
    },
    marqueeItems
  }
`

// ── Home: Featured Projects (Tier 1) ──────────────────────────────────────
export const homeFeaturedProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(sortOrder asc) {
    _id,
    title,
    slug,
    client,
    role,
    year,
    tagline,
    thumbnail,
    heroImage,
    heroVideoUrl,
    "heroVideoFileUrl": heroVideo.asset->url,
    previewStart,
    previewEnd,
    tier,
    categories[]-> {
      _id,
      title,
      slug
    }
  }
`

// ── Work: All Projects by Tier ────────────────────────────────────────────
export const workProjectsByTierQuery = groq`
  *[_type == "project"] | order(tier asc, sortOrder asc) {
    _id,
    title,
    slug,
    client,
    year,
    tagline,
    thumbnail,
    heroVideoUrl,
    "heroVideoFileUrl": heroVideo.asset->url,
    previewStart,
    previewEnd,
    tier,
    sortOrder,
    categories[]-> {
      _id,
      title,
      slug
    }
  }
`

// ── Project Detail by Slug ────────────────────────────────────────────────
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    client,
    role,
    year,
    tagline,
    description,
    heroImage,
    heroVideo {
      asset->{ url }
    },
    heroVideoUrl,
    thumbnail,
    gallery[] {
      mediaType,
      image,
      video {
        asset->{ url }
      },
      audio {
        asset->{ url }
      },
      videoUrl,
      section,
      alt,
      caption
    },
    categories[]-> {
      _id,
      title,
      slug
    },
    featured,
    tier,
    sortOrder,
    externalUrl,
    externalLinks[] {
      label,
      url
    },
    credits[] {
      role,
      name
    },
    color,
    "prevProject": *[_type == "project" && sortOrder < ^.sortOrder] | order(sortOrder desc) [0] {
      title,
      slug,
      thumbnail
    },
    "nextProject": *[_type == "project" && sortOrder > ^.sortOrder] | order(sortOrder asc) [0] {
      title,
      slug,
      thumbnail
    }
  }
`

// ── About Page Singleton ──────────────────────────────────────────────────
export const aboutPageQuery = groq`
  *[_type == "about"][0] {
    headline,
    bio,
    portrait,
    experience[] {
      company,
      role,
      period,
      description
    },
    clients
  }
`

// ── Categories (for filter pills) ─────────────────────────────────────────
export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug
  }
`
