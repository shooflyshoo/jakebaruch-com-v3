# Jake Baruch Portfolio — Complete Build Specification

This document is the single source of truth for building jakebaruch.com. It contains every technical decision, content specification, design direction, animation requirement, and seed data needed to build the site from scratch. No external documents are referenced — everything is inline.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Repo Structure](#3-repo-structure)
4. [Architecture & Deployment](#4-architecture--deployment)
5. [Sanity Schemas](#5-sanity-schemas)
6. [Design System](#6-design-system)
7. [Page Specifications](#7-page-specifications)
8. [Animation & Motion System](#8-animation--motion-system)
9. [Seed Pipeline & Content Data](#9-seed-pipeline--content-data)
10. [Build Order](#10-build-order)
11. [Test Plan](#11-test-plan)
12. [Anti-Patterns & Constraints](#12-anti-patterns--constraints)

---

## 1. Project Overview

### Who is Jake Baruch

Jake Baruch is a Senior Creative Producer with ~15 years of experience. His career spans OpenAI (current — product launch videos for DevDay 2025 and ChatGPT for Teachers), Apple's Special Projects Group (first immersive environment for Vision Pro, WWDC24), Twitter (brand refresh, Times Square OOH, Spaces launch), Chime (NBA Playoffs broadcast), Yahoo, and Young & Rubicam. He holds a JD with an active California Bar license but chose production over law. He lives in San Francisco.

### What this site is

A ground-up rebuild of jakebaruch.com, currently hosted on Cargo (a portfolio platform with no data export or FTP capability — content was scraped as the only migration path). The new site is a custom-built, animation-forward, Awwwards-caliber portfolio with a headless CMS for managing projects.

### Visual thesis

Dark, cinematic, editorial, proof-first. The first viewport should feel like a poster, not a grid. The work provides the color and energy; the chrome stays quiet. This should feel like it was made by someone who understands both craft and technology — sitting at the intersection of editorial design and interactive art.

### Content model thesis

Seed real data from day one so layout, motion, and hierarchy are built against actual content — real thumbnails, real text lengths, real image aspect ratios. No placeholder-driven development.

### Interaction thesis

Lenis smooth scroll, GSAP scroll choreography, SplitText hero animation, magnetic UI, Flip-powered Work filtering, page transitions. No optional 3D/WebGL in v1.

---

## 2. Tech Stack

```
Framework:        Next.js 15 (App Router, TypeScript, React Server Components)
CMS:              Sanity v3 (Studio v3, embedded at /studio route)
CMS Integration:  next-sanity
Animation:        GSAP 3.13+ (ScrollTrigger, SplitText, Flip, Observer)
Smooth Scroll:    @darkroom.engineering/lenis
Styling:          Tailwind CSS v4
Fonts:            next/font (Google Fonts for DM Serif Display + Manrope)
Deployment:       Vercel (single deployment for site + Studio)
Package Manager:  pnpm
Language:         TypeScript throughout
```

### Why Next.js over Astro

Astro ships zero JS by default and is ideal for static content sites. But this portfolio requires significant client-side JavaScript for GSAP timelines, scroll-triggered animations, smooth scrolling, custom cursor behaviors, and page transitions. The animation layer IS the point. Next.js provides the full React ecosystem, native Vercel deployment with zero config, ISR for CMS content updates, and seamless integration with react-based animation libraries.

### Why Sanity over alternatives

Sanity leads headless CMS platforms on G2 (4.7 rating, 900+ reviews). For this use case:
- Schema-as-code: content model defined in TypeScript, versioned in Git
- Real-time previews with Next.js via Visual Editing
- Portable Text: rich text with full control over rendering and custom embedded components
- Image pipeline: CDN with on-the-fly transforms, crops, hotspots, responsive sizes
- Generous free tier handles a personal portfolio easily
- Studio embeds directly in the Next.js app

### Why GSAP is now free

As of May 2025, Webflow acquired GreenSock and made GSAP 100% free including all previously premium plugins (SplitText, MorphSVG, Flip, ScrollTrigger, etc.) — even for commercial use. The entire toolset is available at no cost.

---

## 3. Repo Structure

```
jakebaruch-com/
├── app/
│   ├── layout.tsx                  # Root layout (Lenis provider, nav, footer, noise overlay)
│   ├── page.tsx                    # Home page
│   ├── work/
│   │   ├── page.tsx                # Work index (tiered project grid)
│   │   └── [slug]/
│   │       └── page.tsx            # Individual project page
│   ├── about/
│   │   └── page.tsx                # About page (replaces /resume)
│   ├── contact/
│   │   └── page.tsx                # Contact page
│   └── studio/
│       └── [[...tool]]/
│           └── page.tsx            # Embedded Sanity Studio
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx          # Fixed nav, hide-on-scroll, magnetic items
│   │   ├── Footer.tsx              # Revealing footer with contact CTA
│   │   ├── PageTransition.tsx      # GSAP-based page transitions
│   │   ├── CustomCursor.tsx        # Custom cursor with hover states
│   │   ├── LenisProvider.tsx       # Lenis smooth scroll + GSAP sync
│   │   ├── NoiseOverlay.tsx        # Subtle film grain (CSS/SVG filter)
│   │   └── Preloader.tsx           # First-visit loading screen
│   ├── home/
│   │   ├── Hero.tsx                # Full-viewport SplitText hero
│   │   ├── FeaturedProjects.tsx    # Tier 1 asymmetric showcase
│   │   ├── Marquee.tsx             # Infinite scroll text strip
│   │   └── AboutPreview.tsx        # Teaser linking to /about
│   ├── work/
│   │   ├── ProjectGrid.tsx         # Filterable tiered grid
│   │   ├── ProjectCard.tsx         # Card with hover effects
│   │   ├── ProjectHero.tsx         # Full-bleed hero (video or image)
│   │   ├── ProjectContent.tsx      # Portable Text renderer
│   │   ├── ProjectGallery.tsx      # Lightbox gallery
│   │   └── ProjectNav.tsx          # Prev/next navigation
│   ├── about/
│   │   ├── Bio.tsx                 # Split layout bio section
│   │   ├── Experience.tsx          # Timeline/horizontal scroll experience
│   │   └── ClientList.tsx          # Client names grid or marquee
│   ├── shared/
│   │   ├── MagneticButton.tsx      # Cursor-following button
│   │   ├── RevealText.tsx          # Scroll-triggered text reveal
│   │   ├── ParallaxImage.tsx       # Scroll parallax image
│   │   ├── SplitTextReveal.tsx     # GSAP SplitText animation
│   │   ├── HorizontalScroll.tsx    # Horizontal scroll via ScrollTrigger
│   │   └── VideoPlayer.tsx         # Vimeo embed handler
├── sanity/
│   ├── sanity.config.ts
│   ├── sanity.cli.ts
│   ├── schema/
│   │   ├── index.ts                # Schema registry
│   │   ├── project.ts              # Project document
│   │   ├── category.ts             # Category document
│   │   ├── about.ts                # About singleton
│   │   ├── siteSettings.ts         # Site Settings singleton
│   │   └── objects/
│   │       ├── richText.ts         # Portable Text config
│   │       ├── mediaItem.ts        # Image or video with metadata
│   │       └── projectLink.ts      # { label, url } object
│   └── lib/
│       ├── client.ts               # Sanity client config
│       ├── queries.ts              # All GROQ queries
│       ├── image.ts                # Image URL builder
│       └── portable-text.tsx       # Portable Text component map
├── scripts/
│   └── seed-sanity.ts              # One-way import from canonical content
├── lib/
│   ├── animations.ts               # Shared GSAP presets (easing, duration)
│   ├── utils.ts                    # General utilities
│   └── hooks/
│       ├── useGsap.ts              # GSAP context hook with cleanup
│       ├── useLenis.ts             # Lenis scroll hook
│       └── useMousePosition.ts     # Mouse tracking for cursor/magnetic
├── styles/
│   └── globals.css                 # Tailwind directives, CSS vars, base styles
├── public/
│   ├── fonts/                      # Local font files if needed later
│   └── og-image.jpg
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── .env.example
└── package.json
```

---

## 4. Architecture & Deployment

### Runtime source of truth

- **Sanity** is the runtime data source. All public pages fetch from Sanity via GROQ queries.
- The **audited canonical content** (scraped from Cargo) is the one-time import source for the seed script. It is not referenced at runtime.
- **Cargo** is not part of the new stack in any capacity.

### Deployment

- Single Vercel deployment hosts both the public site and the embedded Sanity Studio.
- `/studio` is NOT in the public navigation. It is protected by Sanity's built-in authentication (users must log in with their Sanity account, and only project members have access).
- `/resume` redirects to `/about`.

### Sanity project

- Create a **new** Sanity project (not reusing any existing project).
- Single `production` dataset for v1.
- Project ID and dataset stored in environment variables.

### Environment variables

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
SANITY_STUDIO_PREVIEW_URL=
```

### Image optimization

```typescript
// next.config.ts
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'cdn.sanity.io' }
  ]
}
```

All images use `next/image` with blur placeholders generated from Sanity images. Sanity's CDN handles responsive sizes and crop/hotspot transforms.

### GROQ query layer

Build a dedicated query file (`sanity/lib/queries.ts`) with these named queries:
- `siteSettingsQuery` — nav, footer, contact data
- `homeFeaturedProjectsQuery` — Tier 1 projects ordered by sortOrder
- `workProjectsByTierQuery` — all projects grouped/ordered by tier
- `projectBySlugQuery` — single project with full content
- `aboutPageQuery` — about singleton with experience and clients
- `categoriesQuery` — all categories for filter pills

Public routes fetch from Sanity only. No fallback to old canonical JSON at runtime.

---

## 5. Sanity Schemas

### Project Document (`sanity/schema/project.ts`)

```typescript
{
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: Rule => Rule.required() },
    { name: 'client', title: 'Client', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'year', title: 'Year', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'text', rows: 2 },
    { name: 'description', title: 'Description', type: 'richText' },
    { name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true } },
    { name: 'heroVideo', title: 'Hero Video (uploaded)', type: 'file', options: { accept: 'video/*' } },
    {
      name: 'heroVideoUrl',
      title: 'Hero Video URL (Vimeo/External)',
      type: 'url',
      description: 'External video embed URL. Takes priority over uploaded heroVideo and heroImage.'
    },
    { name: 'thumbnail', title: 'Grid Thumbnail', type: 'image', options: { hotspot: true } },
    { name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'mediaItem' }] },
    { name: 'categories', title: 'Categories', type: 'array', of: [{ type: 'reference', to: [{ type: 'category' }] }] },
    { name: 'featured', title: 'Featured on Homepage', type: 'boolean', initialValue: false },
    {
      name: 'tier',
      title: 'Project Tier',
      type: 'number',
      options: {
        list: [
          { title: 'Tier 1 — Hero/Featured', value: 1 },
          { title: 'Tier 2 — Standard', value: 2 },
          { title: 'Tier 3 — Archive', value: 3 }
        ]
      },
      initialValue: 2,
      validation: Rule => Rule.required()
    },
    { name: 'sortOrder', title: 'Sort Order', type: 'number' },
    { name: 'externalUrl', title: 'External URL (legacy single link)', type: 'url' },
    {
      name: 'externalLinks',
      title: 'External Links',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Label', type: 'string' },
          { name: 'url', title: 'URL', type: 'url' }
        ]
      }]
    },
    { name: 'credits', title: 'Credits', type: 'array', of: [{ type: 'object', fields: [
      { name: 'role', type: 'string' },
      { name: 'name', type: 'string' }
    ]}]},
    { name: 'color', title: 'Accent Color', type: 'color' },
  ],
  orderings: [{ title: 'Sort Order', name: 'sortOrder', by: [{ field: 'sortOrder', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'client', media: 'thumbnail' } }
}
```

**External links rendering logic**: If `externalLinks` array is populated, render those. Otherwise fall back to rendering `externalUrl` as a single link.

**Hero precedence on project detail pages**:
1. `heroVideoUrl` (Vimeo embed) — highest priority
2. `heroVideo` (uploaded file)
3. `heroImage` (static image with parallax)

### Category Document (`sanity/schema/category.ts`)

```typescript
{
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }
  ]
}
```

Seed exactly these categories (these are the Work page filter pill labels):
- Immersive & Emerging Tech
- Experiential & Live
- Launches & Campaign Systems
- Web & Product Interactive
- Broadcast & Film Video
- Social & Brand Platforms
- OOH

### Site Settings Singleton (`sanity/schema/siteSettings.ts`)

```typescript
{
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteTitle', type: 'string', initialValue: 'Jake Baruch' },
    { name: 'siteDescription', type: 'text' },
    { name: 'ogImage', type: 'image' },
    { name: 'email', type: 'string' },
    { name: 'socials', type: 'array', of: [{ type: 'object', fields: [
      { name: 'platform', type: 'string' },
      { name: 'url', type: 'url' }
    ]}]},
    { name: 'resumeFile', type: 'file' },
    { name: 'marqueeItems', title: 'Marquee Text Items', type: 'array', of: [{ type: 'string' }] }
  ]
}
```

### About Page Singleton (`sanity/schema/about.ts`)

```typescript
{
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    { name: 'headline', type: 'string' },
    { name: 'bio', type: 'richText' },
    { name: 'portrait', type: 'image', options: { hotspot: true } },
    { name: 'experience', type: 'array', of: [{ type: 'object', fields: [
      { name: 'company', type: 'string' },
      { name: 'role', type: 'string' },
      { name: 'period', type: 'string' },
      { name: 'description', type: 'text' }
    ]}]},
    { name: 'clients', title: 'Client Names', type: 'array', of: [{ type: 'string' }] }
  ]
}
```

---

## 6. Design System

### Typography

Two typefaces only. Load via `next/font`:
- **Display / Headlines**: `DM Serif Display` — high-contrast editorial serif. Less ubiquitous than Playfair Display while maintaining the same cinematic feel.
- **Body / UI**: `Manrope` (variable weight, Google Fonts) — clean geometric sans.

Keep the font abstraction clean so a licensed local display face (like Editorial New, GT Super, or Reckless Neue) can be swapped in later without structural rewrites.

**Fluid type scale (clamp-based):**
```css
--text-xs:    clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--text-sm:    clamp(0.875rem, 0.8rem + 0.35vw, 1rem);
--text-base:  clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--text-lg:    clamp(1.25rem, 1rem + 1vw, 1.5rem);
--text-xl:    clamp(1.5rem, 1rem + 2vw, 2.5rem);
--text-2xl:   clamp(2rem, 1rem + 3vw, 4rem);
--text-3xl:   clamp(2.5rem, 1rem + 5vw, 6rem);
--text-hero:  clamp(3rem, 1rem + 8vw, 10rem);
```

### Color Palette

Dark-mode-first. The work is the color — the chrome is quiet.

```css
:root {
  --bg-primary:     #0a0a0a;       /* Near-black background */
  --bg-secondary:   #141414;       /* Slightly lighter for sections */
  --bg-elevated:    #1a1a1a;       /* Elevated surfaces */
  --text-primary:   #f0ece6;       /* Warm off-white */
  --text-secondary: #8a8578;       /* Muted warm gray */
  --text-tertiary:  #5a5650;       /* Very muted for labels */
  --accent:         #c9a87c;       /* Warm gold/brass */
  --accent-hover:   #dfc5a0;       /* Lighter on hover */
  --border:         #2a2a2a;       /* Subtle borders */
  --cursor-color:   #c9a87c;       /* Custom cursor */
}
```

### Spacing & Layout

- Max content width: `1440px` for text, `100vw` for full-bleed sections
- Section padding: `clamp(80px, 10vh, 160px)` vertical
- Grid: CSS Grid, 12-column base, `gap: clamp(16px, 2vw, 32px)`
- All spacing in 4px multiples (Tailwind default scale)

### Film Grain Overlay

Subtle noise texture across the entire site:
- CSS-based (SVG filter or small repeating noise tile as background-image)
- Very subtle: 3–5% opacity
- Fixed position, covers viewport, `pointer-events: none`
- Adds texture to dark backgrounds, prevents flat digital feel

### Easing & Duration Constants

```typescript
// lib/animations.ts
export const EASE = {
  smooth: 'power3.out',
  smoothInOut: 'power3.inOut',
  bounce: 'back.out(1.4)',
  text: 'power4.out',
  expo: 'expo.out',
} as const;

export const DURATION = {
  fast: 0.4,
  normal: 0.8,
  slow: 1.2,
  pageTransition: 1.0,
} as const;
```

---

## 7. Page Specifications

### Navigation (global)

- Desktop: **Work** / **About** / **Contact** — three items only. No "Resume" nav item.
- Small branded mark (initials or logotype) at left.
- Hides on scroll down, reveals on scroll up.
- Magnetic hover effect on nav items (items follow cursor slightly within bounds).
- Mobile: hamburger icon → full-screen overlay menu with GSAP staggered entrance. Menu items animate in with translateY reveals. Background dims behind overlay.

### Home Page (`/`)

The homepage is a **curated introduction**, NOT a work index.

```
┌─────────────────────────────────────────────────┐
│  HERO (100vh)                                    │
│  "Jake Baruch" at --text-hero scale              │
│  "Creative Producer" below, smaller              │
│  SplitText character animation on load           │
│  Scroll indicator at bottom                      │
│  Background: gradient mesh, noise, or ambient    │
├─────────────────────────────────────────────────┤
│  FEATURED PROJECTS (Tier 1 only, 4-6 projects)  │
│  Asymmetric editorial layout (varied card sizes) │
│  Scroll-triggered staggered reveals              │
│  "View All Work →" link at bottom                │
├─────────────────────────────────────────────────┤
│  MARQUEE STRIP                                   │
│  Infinite horizontal scroll, dual-direction      │
│  Client names + capability keywords              │
│  CSS animation (translateX), pauses on hover     │
├─────────────────────────────────────────────────┤
│  ABOUT PREVIEW                                   │
│  Brief text + portrait image                     │
│  Line-by-line text reveal on scroll              │
│  CTA link to /about with magnetic button         │
├─────────────────────────────────────────────────┤
│  FOOTER (pinned reveal)                          │
│  Large "Let's Talk" CTA                          │
│  Email, social links                             │
│  Content scrolls away, footer pinned behind      │
└─────────────────────────────────────────────────┘
```

### Work Page (`/work`)

```
┌─────────────────────────────────────────────────┐
│  PAGE HEADER                                     │
│  "Work" heading                                  │
│  Category filter pills (horizontal scrollable)   │
│  GSAP Flip animation when filtering              │
├─────────────────────────────────────────────────┤
│  TIER 1 + TIER 2 PROJECTS                       │
│  Mixed-size editorial grid                       │
│  Tier 1 = large cards, Tier 2 = standard cards  │
│  Staggered entrance animation                    │
├─────────────────────────────────────────────────┤
│  ARCHIVE SECTION                                 │
│  Divider: "Archive"                              │
│  Collapsed by default, "Show Archive +" toggle   │
│  Compact cards or text-led entries when expanded │
│  Clearly secondary treatment                     │
└─────────────────────────────────────────────────┘
```

Project cards show: thumbnail, title, client, category. On hover: image scales 1.03–1.05 (overflow hidden), brightness/overlay shift, title translateY or underline reveal, custom cursor changes to "View" text.

### Project Detail Page (`/work/[slug]`)

**Hero section** (full viewport):
- If `heroVideoUrl` exists: responsive Vimeo iframe embed (16:9), chromeless, autoplay muted on desktop with play button overlay for sound. On mobile: poster frame with tap-to-play.
- If `heroVideo` exists: uploaded video with similar treatment.
- If `heroImage` only: full-bleed image with subtle parallax (10–15% offset on scroll).

**Content section**:
- Title block: project title (display font, large), client / year, tagline
- Metadata rail (desktop sidebar): role, date, capability/category, external links
- Rich text body rendered from Portable Text with custom components for images, videos, pull quotes
- Images with parallax or reveal animations as they scroll into view
- External links rendered from `externalLinks` array (or fallback to `externalUrl`)

**Gallery**: masonry/staggered grid, click-to-open lightbox with GSAP transitions.

**Credits**: if populated, rendered below body content.

**Prev/Next navigation**: thumbnail + title of adjacent projects at bottom of page, hover previews.

**Sparse content handling**: if a project has minimal seeded content (most migrated projects will), render a compact proof-first layout rather than a thin, empty-feeling page. Lead with the hero media, show the metadata, and let the visual do the work.

### About Page (`/about`)

Replaces the old `/resume` route. `/resume` redirects here.

**Bio section**: split layout — portrait image (with parallax) on one side, bio text on the other. Bio text reveals line-by-line with GSAP SplitText on scroll.

**Experience section**: horizontal scroll or editorial stacked reveal (NOT a resume bullet list). Each entry shows company, role, period, description. The descriptions should read as narrative highlights, not formal resume bullets. The website tells the story; the PDF handles the formal version.

**Client list**: simple grid or marquee of client names.

**Resume download**: button that serves a PDF from the Sanity `resumeFile` field. Prominent but not the primary content.

### Contact Page (`/contact`)

Full-viewport typographic page. Typography IS the design — no images needed.

- Email address rendered at hero scale (large display font, clamp to fill width)
- Clickable (mailto:) AND "Copy" button with toast confirmation
- "San Francisco / Remote" location line
- Brief one-liner about what kind of work Jake is looking for
- Social links (LinkedIn, Vimeo, Instagram) rendered from Site Settings with magnetic button hover
- Visual treatment: generous white space, confident typography, subtle animation

### Footer (global)

- Large contact CTA: "Let's Talk" or similar in display font
- Email address, social links
- **Reveal effect**: the footer is pinned behind the main content. As the user reaches the bottom, the page content scrolls away and the footer is revealed (ScrollTrigger pin effect).

---

## 8. Animation & Motion System

### Lenis Smooth Scroll Setup

```typescript
// LenisProvider.tsx
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});

// Sync with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

### GSAP Plugin Registration

Register once in root layout:
```typescript
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Observer);
```

### GSAP + React Pattern

```typescript
// Always use gsap.context() for cleanup
useGSAP(() => {
  const ctx = gsap.context(() => {
    gsap.from('.element', { opacity: 0, y: 50 });
  }, containerRef);
  return () => ctx.revert();
}, { scope: containerRef, dependencies: [] });
```

### Required Animation Moments

**SplitText Hero Entrance** (`SplitTextReveal.tsx`):
- Split text into characters (for hero) or lines (for body text)
- Each unit: `opacity: 0, y: '100%'` → `opacity: 1, y: '0%'`
- Stagger: 0.03s per character, 0.1s per line
- Ease: `power4.out`
- Hero triggers on page load; body text triggered by ScrollTrigger at `start: 'top 85%'`

**Scroll-Triggered Section Reveals**:
- All major sections fade + translateY on scroll entry
- ScrollTrigger: `start: 'top 85%'`, stagger between child elements

**Parallax Images** (`ParallaxImage.tsx`):
- Wrapper with `overflow: hidden` and clip mask
- Image translates from `y: '20%'` to `y: '-10%'` over scroll distance
- Wrapper mask reveals bottom-to-top
- ScrollTrigger: `start: 'top 90%', end: 'bottom 20%', scrub: 0.5`

**Magnetic Buttons** (`MagneticButton.tsx`):
- Track mouse position relative to button center
- `gsap.to()` translates button toward cursor (30% of distance)
- On leave: snap back with `back.out(1.4)` ease
- Scale 1.05 on hover

**Custom Cursor** (`CustomCursor.tsx`):
- Two elements: outer ring (slight delay) + inner dot (exact follow)
- `gsap.quickTo()` for performant tracking
- States: default (small dot), hover-link (expand ring), hover-project (expand + "View" text)
- Hide native cursor with `cursor: none` on desktop only
- **Disabled entirely on touch devices**

**Page Transitions** (`PageTransition.tsx`):
- On route change: overlay slides in from bottom, content fades out
- New page loaded: overlay slides out to top, new content animates in
- Duration: ~1s total
- Use Next.js `usePathname()` to detect changes

**GSAP Flip for Work Filtering**:
- When category filter is clicked, cards rearrange with morphing layout transition
- Not just show/hide — actual positional animation between states

**Marquee** (`Marquee.tsx`):
- Infinite horizontal scroll using CSS `translateX` animation
- Dual-direction strips for visual energy
- Pauses on hover, resumes on leave
- CSS-driven, not JS — performant

**Footer Reveal**:
- Main content has z-index above footer
- Footer is fixed/pinned at bottom
- As content ends, it scrolls away and footer is revealed
- ScrollTrigger pin effect

**Preloader** (`Preloader.tsx`):
- "JB" monogram or "Jake Baruch" text
- Simple progress indicator
- Fast — max 2 seconds
- On completion: animate out, hero animates in
- First visit only: use `sessionStorage` to skip on subsequent page loads

### Reduced Motion

All animations gated by `prefers-reduced-motion`:
```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  // Run animations
}
```

### Mobile Simplification

- Lenis: `smoothTouch: false` for native momentum on mobile
- No custom cursor on touch devices
- No horizontal scroll sections on mobile — convert to vertical stacked
- Reduced parallax intensity
- No excessive pinned sections
- Mobile menu: full-screen overlay with GSAP stagger (this is the one animation that should feel rich on mobile)
- Test at: 375px, 390px, 768px, 1024px, 1440px, 1920px

---

## 9. Seed Pipeline & Content Data

### Seed Script Specifications

**Command**: `pnpm seed:sanity`
**Location**: `scripts/seed-sanity.ts`
**Source**: audited canonical content directory (one-way migration source)

**Idempotency requirements**:
- Check for existing documents by slug before creating
- Check for existing assets by source URL or stable hash before re-uploading
- Check singletons by document ID
- Check categories by slug
- Running the script twice with identical data must produce zero duplicates

**Error handling**:
- Broken/missing image URLs: log and skip, never create placeholder states
- Missing fields: skip gracefully, project still creates with available data
- Emit a seed report: counts of created, updated, skipped, and missing assets

### Seed Data: Categories

Seed these exact category documents:

| Title | Slug |
|---|---|
| Immersive & Emerging Tech | immersive-emerging-tech |
| Experiential & Live | experiential-live |
| Launches & Campaign Systems | launches-campaign-systems |
| Web & Product Interactive | web-product-interactive |
| Broadcast & Film Video | broadcast-film-video |
| Social & Brand Platforms | social-brand-platforms |
| OOH | ooh |

**Category mapping from canonical capability slugs**:
- `immersive-emerging-tech` → Immersive & Emerging Tech
- `experiential-live` → Experiential & Live
- `launches-campaign-systems` → Launches & Campaign Systems
- `web-product-interactive` → Web & Product Interactive
- `broadcast-film-video` → Broadcast & Film Video
- `social-brand-platforms` → Social & Brand Platforms
- Add `OOH` when tags/slug/title indicate DOOH, Times Square, subway, billboard, or out-of-home content

### Seed Data: Site Settings

```yaml
siteTitle: "Jake Baruch"
siteDescription: "Senior Creative Producer — work across OpenAI, Apple, Twitter, Chime, Yahoo, and more."
email: "jakebaruch@gmail.com"
socials:
  - platform: "LinkedIn"
    url: "https://www.linkedin.com/in/jakebaruch/"
  - platform: "Vimeo"
    url: "https://vimeo.com/jakebaruch"
  - platform: "Instagram"
    url: "https://www.instagram.com/jakebaruch/"
marqueeItems:
  - "Apple"
  - "OpenAI"
  - "Twitter"
  - "Chime"
  - "Yahoo"
  - "Young & Rubicam"
  - "Product Launches"
  - "Broadcast"
  - "Immersive"
  - "Experiential"
  - "Brand Systems"
  - "Creative Production"
  - "Vision Pro"
  - "WWDC"
  - "NBA Playoffs"
  - "DevDay"
  - "Times Square"
```

### Seed Data: About Singleton

```yaml
headline: "Creative Producer"
bio: ""  # Left empty for manual authoring in Studio
portrait: null  # Left for manual upload
experience:
  - company: "OpenAI"
    role: "Creative Producer (Contract)"
    period: "September 2025 – Present"
    description: "Creative Producer working across product launches, B2B marketing, and AI-powered creative tooling. Producing launch campaigns for flagship product moments — from keynote video content to product landing pages — while helping build the next generation of marketing tools that use AI to enhance how the creative team works."

  - company: "Chime"
    role: "Senior Producer (Contract)"
    period: "January 2025 – May 2025"
    description: ""

  - company: "Apple"
    role: "Interactive Producer, Special Projects Group (Contract)"
    period: "January 2024 – December 2024"
    description: ""

  - company: "Twitter"
    role: "Lead Producer (FTE) & Senior Creative Producer (Freelance)"
    period: "June 2019 – January 2023"
    description: ""

  - company: "Freelance Creative Producer"
    role: "Key Engagements & Clients"
    period: "May 2015 – June 2019"
    description: ""

  - company: "Young & Rubicam"
    role: "Producer"
    period: "May 2013 – May 2015"
    description: ""

clients:
  - "OpenAI"
  - "Apple"
  - "Chime"
  - "Twitter"
  - "Yahoo"
  - "19 Crimes"
  - "BMC Software"
  - "Chevron"
  - "Citrix"
  - "Blue Diamond"
  - "SanDisk"
  - "Transamerica"
  - "Young & Rubicam"
```

Only OpenAI gets a seeded description. All other experience descriptions are left empty for manual authoring.

### Seed Data: OpenAI Project 1 — Apps in ChatGPT

```yaml
title: "Apps in ChatGPT | DevDay 2025"
slug: "openai-apps-in-chatgpt-devday-2025"
client: "OpenAI"
role: "Creative Producer"
year: "2025"
tier: 1
sortOrder: 1
featured: true
categories:
  - "Launches & Campaign Systems"
  - "Broadcast & Film Video"
tagline: "Launch video for the introduction of third-party apps inside ChatGPT, unveiled at OpenAI's annual developer conference."
heroVideoUrl: "https://player.vimeo.com/video/1124696991?h=48198ca371&badge=0&autopause=0&player_id=0&app_id=58479&controls=0"
externalLinks:
  - label: "OpenAI Blog"
    url: "https://openai.com/index/introducing-apps-in-chatgpt/"
  - label: "TechCrunch"
    url: "https://techcrunch.com/2025/10/06/openai-launches-apps-inside-of-chatgpt/"
  - label: "CNBC"
    url: "https://www.cnbc.com/2025/10/06/open-ai-devday-live-updates-altman-jony-ive.html"
  - label: "VentureBeat"
    url: "https://venturebeat.com/ai/openai-dev-day-2025-chatgpt-becomes-the-new-app-store-and-hardware-is-coming"
```

**Portable Text body (SEED THIS — do not leave empty):**

> Produced the launch video for Apps in ChatGPT, OpenAI's transformation of its flagship product into an interactive platform where third-party applications run directly within conversations. The video premiered at DevDay 2025 — OpenAI's annual developer conference in San Francisco — as part of the keynote presentation by CEO Sam Altman to an audience of 1,500+ developers, with tens of thousands streaming live.
>
> The launch introduced apps from Booking.com, Canva, Coursera, Figma, Expedia, Spotify, and Zillow as the first partners, with the new Apps SDK built on the Model Context Protocol (MCP). The announcement was covered extensively by TechCrunch, CNBC, VentureBeat, InfoQ, and others, and represented a fundamental shift in ChatGPT's product identity — from conversational AI to interactive platform.

### Seed Data: OpenAI Project 2 — ChatGPT for Teachers

```yaml
title: "ChatGPT for Teachers | K-12 Education Launch"
slug: "openai-chatgpt-for-teachers-k12-launch"
client: "OpenAI"
role: "Creative Producer"
year: "2025"
tier: 1
sortOrder: 2
featured: true
categories:
  - "Launches & Campaign Systems"
  - "Broadcast & Film Video"
tagline: "Launch video and campaign assets for OpenAI's first dedicated K-12 education product, made free to every U.S. teacher and school district."
heroVideoUrl: "https://player.vimeo.com/video/1138268390?h=fd3600ec69&badge=0&autopause=0&player_id=0&app_id=58479&controls=0&muted=0"
externalLinks:
  - label: "Product Page"
    url: "https://chatgpt.com/plans/k12-teachers/"
  - label: "OpenAI Blog"
    url: "https://openai.com/index/chatgpt-for-teachers/"
  - label: "CNBC"
    url: "https://www.cnbc.com/2025/11/19/openai-chatgpt-for-teachers-k-12-educators.html"
  - label: "Education Week"
    url: "https://www.edweek.org/technology/chatgpt-for-teachers-a-boon-a-bust-or-just-meh/2025/11"
```

**Portable Text body (SEED THIS — do not leave empty):**

> Produced the launch video and campaign assets for ChatGPT for Teachers — OpenAI's first purpose-built product for K-12 education. The product provides a free, secure AI workspace for verified U.S. educators through June 2027, with education-grade privacy protections, collaboration tools, and district-level admin controls.
>
> The launch rolled out to an initial cohort of districts representing approximately 150,000 educators nationwide, with coverage from CNBC, Education Week, EdTech Digest, and others. The campaign positioned ChatGPT not as a student tool but as a professional resource for teachers — helping them adapt materials, personalize instruction, and reclaim planning time.

### Seed Data: Tier Assignments (Complete)

**Tier 1 — Hero/Featured** (sorted):
| # | Project | Client |
|---|---|---|
| 1 | Apps in ChatGPT \| DevDay 2025 | OpenAI |
| 2 | ChatGPT for Teachers \| K-12 Education Launch | OpenAI |
| 3 | Apple Vision Pro Immersive Environment \| WWDC24 | Apple |
| 4 | Twitter Brand Refresh / Rebrand Launch Video | Twitter |
| 5 | Chime NBA Playoffs TV Commercials | Chime |
| 6 | Twitter Spaces Launch Video | Twitter |

**Tier 2 — Standard**:
- Chime "You're Making It" Anthem Film
- Chime Condo TV Commercial
- Mama, I Made It (Ongoing Social Series)
- Yahoo NFL Livestream Launch
- Yahoo Fantasy Baseball Spring Training Activation
- Twitter Is
- Hack Week 2022
- 19 Crimes Website
- Yahoo World Cup Russia Coverage

**Tier 3 — Archive**:
- BMC: THE CLOUD
- BMC SUPER-FY ME
- BMC: IT FOR THE WIN
- Chevron: Home Team Sports
- Chevron TV
- Chevron Canada: Town Pantry
- Citrix HTML5 Mobile
- Citrix Synergy
- Citrix Workspace
- Blue Diamond Homepage Animation
- Blue Diamond Olympic Sponsorship
- SanDisk Banners
- SanDisk DataCenter
- Twitter Awards
- #AlwaysProud
- Transamerica
- Habbit App

**Any project found in canonical content not listed above defaults to Tier 3.**

### Seed Data: What Is Seeded vs. Manual

| Data | Seeded automatically | Left for manual entry |
|---|---|---|
| Project structural fields (title, slug, client, role, year, sort, tier, categories, tagline, featured) | ✓ | |
| Thumbnail images | ✓ | |
| Hero images | ✓ | |
| External links | ✓ | |
| OpenAI Portable Text descriptions (2 projects only) | ✓ | |
| Site Settings (email, socials, marquee) | ✓ | |
| About experience entries (structural) | ✓ | |
| About client list | ✓ | |
| All other project Portable Text bodies | | ✓ |
| Gallery images beyond hero/thumbnail | | ✓ |
| Credits arrays | | ✓ |
| Hero video files (uploaded) | | ✓ |
| About bio text | | ✓ |
| About portrait image | | ✓ |
| Resume PDF file | | ✓ |

### URL Normalization

Any Vimeo or external URLs copied from source may contain HTML-encoded ampersands (`&amp;`). The seed script must decode these to raw `&` before storing in URL fields. Encoded ampersands will break iframe embeds.

---

## 10. Build Order

### Phase 1: Foundation
1. Initialize Next.js 15 project with TypeScript, Tailwind v4, pnpm
2. Create new Sanity project via CLI, get project ID and dataset
3. Implement all Sanity schemas
4. Configure `next-sanity` client, image builder, and GROQ queries
5. Set up environment variables (`.env.local` + `.env.example`)
6. Build root layout (LenisProvider, Navigation shell, Footer shell)
7. Implement design system (CSS variables, typography, globals.css)
8. Embed Sanity Studio at `/studio`
9. Set up `/resume` → `/about` redirect
10. Deploy to Vercel (get CI/CD working early)

### Phase 2: Seed & Content
1. Build the idempotent seed script
2. Run seed against canonical content
3. Verify all projects, categories, singletons populated correctly
4. Verify OpenAI fixtures are correct (video URLs, links, descriptions)
5. Run seed twice to confirm idempotency

### Phase 3: Core Pages (static rendering, no animations yet)
1. Home page layout and sections
2. Work page with tiered grid and archive collapse
3. Project detail page template (handling all three hero types)
4. About page with experience and client list
5. Contact page
6. Portable Text renderer with custom components

### Phase 4: Animation Layer
1. GSAP setup (register plugins, animation utilities)
2. Lenis smooth scroll integration
3. SplitText hero entrance
4. Scroll-triggered section reveals
5. Parallax images
6. Custom cursor (desktop only)
7. Magnetic buttons
8. Page transitions
9. Marquee component
10. Footer reveal effect
11. Work page Flip animations on filter
12. Preloader (first visit only)
13. Mobile menu animation

### Phase 5: Polish
1. Hover interactions on project cards
2. Film grain noise overlay
3. `prefers-reduced-motion` support for all animations
4. OG images and metadata for all pages
5. Mobile responsive audit (375–1920px)
6. Lighthouse audit and performance optimization
7. Cross-browser testing
8. Accessibility: heading hierarchy, alt text, keyboard navigation, focus styles, skip-to-content

---

## 11. Test Plan

### Seed & Schema
- Run seed twice with identical data → zero duplicate documents or assets
- Missing/broken images logged and skipped, no placeholder states created
- Tier assignments exactly match the approved mapping above
- OpenAI fixtures seed correctly (video URLs, external links, Portable Text bodies)
- Site Settings include all three social links and all marquee items
- About singleton has all six experience entries and all 13 clients

### Route & Content Fidelity
- Home shows hero + Tier 1 featured projects + marquee + About preview + footer CTA
- Work page separates Tier 1/2 from collapsed Tier 3 archive
- Category filters work and trigger Flip animations
- `/about` renders experience, clients, resume download
- `/resume` redirects to `/about`
- Contact shows email, "San Francisco / Remote", live social links, copy button
- OpenAI project pages render Vimeo hero embeds correctly (not broken iframes)
- Apple project page renders hero image with parallax
- Archive projects render gracefully with no broken image placeholders

### Responsive & Interaction
- Test at: 375, 390, 768, 1024, 1440, 1920
- No horizontal scroll on mobile
- Mobile overlay menu works
- Custom cursor disabled on touch devices
- Flip filtering works on desktop
- No permanent skeleton states anywhere
- `prefers-reduced-motion` disables animations cleanly

### Performance
- Lighthouse Performance: 90+ (realistic target for animation-heavy site)
- LCP: < 2.5s
- CLS: < 0.1
- All images optimized through Next.js + Sanity CDN
- Below-fold media lazy loaded
- `will-change` used sparingly and only on actively animating elements
- TypeScript type-check passes
- Lint passes
- Unit tests for seed utilities and query shaping

---

## 12. Anti-Patterns & Constraints

### Do NOT do these things

- **No beige/warm/light color scheme.** The first pass used a tan/cream palette that reads as Squarespace template. Dark mode only.
- **No uniform project grid.** Every card the same size = no hierarchy. Tier 1 gets dramatically more space than Tier 2, and Tier 3 is collapsed.
- **No Inter, Roboto, Arial, system fonts.** No Playfair Display either (overused). DM Serif Display + Manrope.
- **No purple gradients, no startup-SaaS styling.** This is an editorial portfolio, not a landing page.
- **No /resume as a page.** The resume is a PDF download inside /about.
- **No broken image placeholders.** If an image doesn't exist, the card renders without one — never show gray skeleton rectangles.
- **No placeholder-driven development.** Real data from day one via the seed pipeline.
- **No autoplay video with sound.** Autoplay muted only, with user-initiated sound control.
- **No horizontal scroll on mobile.** Convert horizontal sections to vertical stacked layout.
- **No 3D/WebGL in v1.** All R3F/Three.js work is deferred until the core site is complete. GSAP + Lenis is the animation layer.
- **No page transitions that feel like hard cuts.** Every route change should be choreographed.
- **No generic card grid where BMC Software gets the same visual weight as Apple Vision Pro.** Editorial hierarchy is the entire point.

### Reference sites for visual direction

Study these for interaction patterns and aesthetic tone:
- **gavinschneider.co** — Awwwards Portfolio Honors Feb 2026, SOTD Mar 2026
- **aristidebenoist.com** — Elegant editorial portfolio
- **jesse-zhou.com** — Three.js + GSAP + Vercel portfolio
- **rauno.me** — Minimal but highly refined Next.js portfolio
- **landonorris.com** — Awwwards Site of the Year 2025

The tone should be editorial, work-focused, refined — not experimental/abstract creative-dev portfolio territory.
