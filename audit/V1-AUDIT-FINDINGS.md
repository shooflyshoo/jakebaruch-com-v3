# Phase 1 Audit: Complete Findings

**Date**: 2026-04-04
**V1 URL**: https://jakebaruch-com.vercel.app/
**Cargo URL**: https://jakebaruch.com/
**Desktop**: 1280x720 | **Mobile**: 390x844

---

## 1. Complete Project Inventory (V1 — 27 projects)

### Tier 1-2 (14 main projects, visible on /work)

| # | Project | Client | Hero | Desc | Gallery | Credits | Ext Links | Era |
|---|---------|--------|------|------|---------|---------|-----------|-----|
| 1 | Apps in ChatGPT \| DevDay 2025 | OpenAI | Video | 2 para | 0 | **NO** | 4 | OpenAI |
| 2 | ChatGPT for Teachers \| K-12 | OpenAI | Video | 2 para | 0 | **NO** | 4 | OpenAI |
| 3 | Apple Vision Pro \| WWDC24 | Apple | Video | 2 para | 0 | **NO** | 2 | Apple |
| 4 | You're Making It Anthem Film | Chime | Video | 2 para | 0 | Yes | 3 | Chime |
| 5 | Twitter Rebrand Launch Video | Twitter | Video | 2 para | 6 | Yes | 0 | Twitter |
| 6 | NBA Playoffs TV Commercials | Chime | Video | 1 para | 2 | Yes | 1 | Chime |
| 7 | Chevron Broadcast & Digital | Chevron | Video | 2 para | **9** | Yes | 0 | Earlier |
| 8 | Twitter OOH Takeovers | Twitter | Video | 5 para | **41** | Yes | 0 | Twitter |
| 9 | Cool Effect Launch Video | Cool Effect | Video | 1 para | 0 | Yes | 0 | Earlier |
| 10 | Twitter #TheGameAwards | Twitter | Video | 2 para | 0 | Yes | 0 | Twitter |
| 11 | Twitter Spaces & Communities | Twitter | Video | 2 para | 2 | Yes | 1 | Twitter |
| 12 | Hack Week 2022 | Twitter | Video | 2 para | 0 | Yes | 0 | Twitter |
| 13 | Mama, I Made It | Chime | Video | 1 para | 0 | Yes | 0 | Chime |
| 14 | Condo TV Commercial | Chime | Video | 2 para | 0 | Yes | 0 | Chime |

### Tier 3 (13 archive projects, behind "Show Archive" toggle)

| # | Project | Client | Hero | Desc | Gallery | Credits | Era |
|---|---------|--------|------|------|---------|---------|-----|
| 15 | #AlwaysProud | Twitter | Video | 2 para | 3 | Yes | Twitter |
| 16 | Yahoo World Cup Russia | Yahoo | Image | 1 para | 3 | Yes | Earlier |
| 17 | Yahoo Fantasy Baseball | Yahoo | Image | 1 para | 1 | Yes | Earlier |
| 18 | Transamerica | Transamerica | Image | 2 para | 0 | Yes | Earlier |
| 19 | Yahoo NFL Livestream | Yahoo | Image | 2 para | 0 | Yes | Earlier |
| 20 | SanDisk | SanDisk | Image | 2 para | 2 | Yes | Earlier |
| 21 | Citrix | Citrix | Image | 2 para | 3 | Yes | Earlier |
| 22 | 19 Crimes Website | 19 Crimes | Image | 1 para | 0 | Yes | Earlier |
| 23 | BMC SUPER-FY ME | BMC Software | Image | 2 para | 0 | Yes | Earlier |
| 24 | BMC Campaign Banners | BMC Software | Image | 1 para | 3 | Yes | Earlier |
| 25 | Crystal Cruises 25th | Crystal Cruises | Image | 1 para | 1 | Yes | Earlier |
| 26 | Blue Diamond Web | Blue Diamond | Image | 2 para | 2 | Yes | Earlier |
| 27 | Blue Diamond Social | Blue Diamond | Image | 2 para | 9 | Yes | Earlier |

### By era (for V3 grouping)

| Era | V1 Projects | Total Gallery Items | Has Credits | Key gaps |
|-----|-------------|--------------------:|:-----------:|---------|
| **OpenAI** | DevDay, K-12 | 0 | **NO** | No credits, no gallery, AI Enablement missing entirely |
| **Apple** | Vision Pro | 0 | **NO** | No credits, no gallery, no D&AD mention |
| **Chime** | Anthem, NBA, Mama, Condo | 2 | 3 of 4 | NBA has credits; thin descriptions |
| **Twitter** | Rebrand, OOH, Spaces, GameAwards, Hack Week, AlwaysProud | 52 | All 6 | Richest content; OOH alone has 41 gallery items |
| **Earlier** | 14 projects | 28 | All 14 | Chevron is the gold standard (9 gallery, full credits) |

### Critical: 3 flagship projects have NO credits
The three projects that matter most for hiring (OpenAI DevDay, K-12, Apple Vision Pro) are the only main projects WITHOUT credits sections. This is backwards — the archive project from 2014 (Chevron) has the richest content.

---

## 2. V1 Site Observations

### Homepage
- **Hero**: "Jake Baruch" / "Senior Creative Producer for launches, films, and brand systems." — generic, could be anyone
- **Client names as plain text** (OPENAI / APPLE / TWITTER / CHIME / YAHOO) — not logos, misses recruiter-scan pattern
- **Marquee**: decorative ticker repeating company names + services
- **Featured grid**: 4 projects (2x2), thumbnails load, visual hierarchy clear
- **About preview**: "Creative Producer" + one-sentence bio + "Learn More" — generic
- **Footer**: "Let's Talk" + email + LinkedIn/Vimeo — no resume CTA
- **Nav**: WORK / ABOUT / CONTACT — no Resume link

### Work Index (/work)
- Hero row: 2 tier-1 projects side-by-side (OpenAI)
- Standard grid: 3-col desktop, 2-col tablet, 1-col mobile
- **14 visible** without clicking; **13 more** behind "Show Archive +" toggle
- No category filter pills visible on load
- Archive grid: 4-col, denser, feels secondary

### Project Pages
- **Layout**: Hero (video/image) + title + tagline + description (left 8-col) + sidebar metadata (right 4-col, sticky)
- **Consolidated pages** (Chevron, Twitter OOH): Use h3 sub-sections + gallery grouped by section name — this is the richest template
- **Sidebar**: Client, Role, Year, Category, External Links — all present on all 27
- **Prev/Next nav**: Works on desktop, truncates on mobile
- **Video player**: Custom controls (play/pause, mute, fullscreen), show on hover, hide after 3s
- Gallery auto-layout: 1-col for Vimeo, 2-3 col for uploaded video, 3-col for image-heavy

### About Page (/about)
- "Creative Producer" heading + portrait (Iceland, red North Face jacket)
- **Bio**: One generic paragraph — doesn't differentiate
- **Experience**: 7 entries, **only 1 has a description** (OpenAI). Chime/Apple/Twitter/Yahoo/Freelance/Y&R are all empty — just company + dates + title
- **Client grid**: 16 names in plain text, no logos
- **Missing**: Resume download, skills, awards, press, education

### Contact Page (/contact)
- "Get in Touch" / jakebaruch@gmail.com / copy button / "San Francisco / Remote"
- Generic prompt: "Looking for a producer for your next launch, film, or brand moment?"
- LinkedIn + Vimeo links only
- **Excessive dead space** on both desktop and mobile

### Data Issues Found
- **3 role fields contain sentences** instead of clean titles (Twitter Rebrand, Yahoo Fantasy, Yahoo NFL)
- **1 broken external link**: BMC "The Cloud" → HTTP 404
- **All 11 legacy redirect paths work** (Twitter consolidation, Chevron consolidation, etc.)
- `/resume` redirects to `/about` — no actual resume

---

## 3. Cargo Site Observations (https://jakebaruch.com/)

### Homepage
- **Header**: Custom "B" monogram logo + "JAKE BARUCH: LEAD CREATIVE PRODUCER"
- **Client nav bar**: Apple, Chime, Twitter, Yahoo, Transamerica, Cool Effect, 19 Crimes, Chevron, Texaco, Blue Diamond, SanDisk, BMC Software, Citrix, Crystal Cruises + Contact + Resume
- **Grid**: 4-col desktop, 2-col mobile, flat (no tiers/hierarchy)
- **38 projects total** — 11 more than V1's 27 (V1 consolidated some + dropped others)
- **Tags per card**: clickable, link to filter pages
- **No OpenAI projects** (DevDay, K-12 not on Cargo)

### Project Detail (overlay pattern)
- Clicking a card opens an inline overlay (not a separate page)
- Shows: title, Description, Role, hero image, Press links, date, tags
- Prev/next arrows + back-to-grid button
- **No gallery, no credits, no depth** — just description + image
- Poor UX: overlay sits above full grid, long scroll to navigate

### Resume Page (/Resume) — V1 DOESN'T HAVE THIS
- **PDF download link** ("Please click HERE to download a PDF copy of my resume")
- **Full inline resume** with:
  - Contact: email, phone, website
  - Skills & Expertise: Leadership & Strategy, Integrated Creative Production, AI & Creative Direction, Tools & Code
  - Education: USD Juris Doctor 2011 (California Bar 2012), Michigan BA 2006 (Philosophy & Film)
  - Experience with bullet points for Chime, Apple, Twitter, Freelance
- This content is CRITICAL for V3 and completely missing from V1

### Contact Page (/Contact)
- Single mailto link: "Click here to inquire about availability"
- Minimal but functional

### Mobile (390x844)
- Logo takes ~40% of viewport
- Client nav wraps into paragraph (no hamburger menu)
- 2-col grid, cards readable, tags wrap below titles
- Not responsive-designed but functional

### Cargo vs V1 Comparison

| Dimension | V1 (Vercel) | Cargo | V3 needs |
|-----------|------------|-------|----------|
| Total projects | 27 | 38 | Era-based (5 pages) |
| Hierarchy | Yes (tiers) | No (flat) | Yes (eras + featured) |
| Project depth | 1-2 para + optional gallery | Description + image only | Full case studies |
| Credits | 10 of 27 (none on flagships) | None | All projects |
| Awards/press | Hidden in ext links | "Press" field on some | Badges + linked |
| Resume | Missing | PDF + inline content | Dedicated /resume route |
| Client logos | Text only | Text links | Logo lockups |
| Video | Hero + gallery (custom controls) | None | Glassmorphism pill controls |
| Mobile | Decent (hamburger, 1-col) | OK (no hamburger, 2-col) | Premium responsive |
| Design | Dark cinematic editorial | Light gray template | Dark + WebGL + generative |

---

## 4. V1 Design System (from codebase)

| Element | Value |
|---------|-------|
| **Display font** | DM Serif Display (400) — headings, titles |
| **Body font** | Manrope (400-700) — text, metadata |
| **Background** | #0a0a0a (near-black) |
| **Text primary** | #f0ece6 (warm off-white) |
| **Text secondary** | #8a8578 (muted) |
| **Accent** | #c9a87c (gold) |
| **Border** | #2a2a2a |
| **Card bg** | #141414 |
| **Hero text** | clamp(3rem, 10vw, 10rem) |
| **Animations** | GSAP SplitText reveals, ScrollTrigger, parallax |
| **Smooth scroll** | Lenis |
| **Cursor** | Custom dot, scales on hover |
| **Preloader** | 1.8s animation before hero reveal |
| **Noise** | Grain texture overlay |

---

## 5. Critical Gaps (mapped to V3 plan phases)

### Blocking hiring effectiveness → Phase 2 (Content)
1. **No resume route or PDF** — V1 redirects /resume to /about. Cargo has both PDF + inline. Recruiters NEED this.
2. **About page 85% empty** — 6 of 7 experience entries have no description. Cargo's resume has the content that should be here.
3. **Flagship projects have no credits** — The 3 most important pages (OpenAI x2, Apple) are the only ones missing credits.
4. **No awards/press surfaced** — Clio Gold, D&AD Shortlist, One Show invisible. Cargo at least has "Press" fields on some projects.
5. **Hero positioning generic** — "Senior Creative Producer" says nothing about builder-producer or AI enablement.
6. **AI Enablement case study doesn't exist** — The most differentiating story (Codex workshop for 350, infrastructure, Figma plugin) has zero representation.

### Reduces conversion → Phase 3 (Design)
7. **Client names as text, not logos** — misses the 5-second recruiter scan
8. **Archive hidden** — 13 projects invisible by default
9. **Thin project pages** — most are 1-2 paragraphs, no "what was hard" or "what Jake owned"
10. **Contact page dead space** — especially painful on mobile
11. **No sizzle reel or motion proof** on homepage

### Missing from V3 vision → Phase 2.5 (Assets) + Phase 3 (Design)
12. **Era-based grouping** — 27 separate pages instead of 5 era narratives
13. **Client logo lockups** — no visual brand proof anywhere
14. **Trust signal strip** — no compact proof layer
15. **Film-style credits template** — Chevron has the pattern but no flagship uses it
16. **Depth maps / 2.5D candidates**: Twitter OOH has 41 gallery images (billboard photography = prime 2.5D targets), Apple VP hero is the aurora immersive (depth map candidate)

---

## 6. What V1 Gets RIGHT (carry forward to V3)

1. **Dark cinematic editorial palette** — the #0a0a0a + #f0ece6 + #c9a87c gold works
2. **DM Serif Display + Manrope** — clean typographic pairing
3. **Tier system** — hierarchy is the right idea (V3 evolves this into eras)
4. **Video hero priority** — Vimeo > uploaded > image fallback chain works
5. **Custom video controls** — play/pause/mute/fullscreen with show-on-hover
6. **Consolidated project pattern** — SubProjectSections (h3 grouping + gallery sections) is exactly what era pages need
7. **Parallax images** — already in the codebase, foundation for depth effects
8. **GSAP + Lenis** — animation + scroll infrastructure carries forward
9. **Sanity schema** — credits, gallery, mediaItem types all exist and work

---

## 7. Audit Status

**Complete**. All data collected:
- [x] V1 desktop: Homepage, Work, About, Contact + all 27 project pages inventoried
- [x] V1 mobile: Homepage (4 scroll positions), Work, About (hero + experience), Contact, Apple VP
- [x] V1 codebase: Full architecture scan (schema, components, queries, styling)
- [x] Cargo desktop: Homepage grid (5 scroll positions), Resume (3 screenshots), Contact, project detail overlay
- [x] Cargo mobile: Homepage + grid
- [x] Content inventory: Every project mapped with hero type, description depth, gallery count, credits presence, era assignment
- [x] Design system documented: Fonts, colors, spacing, animations
- [x] Gaps mapped to V3 plan phases

**Next step**: Present these findings to Jake, then move to Phase 2 (Content & Narrative Architecture).
