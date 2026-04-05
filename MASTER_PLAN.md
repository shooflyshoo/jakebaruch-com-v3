# Portfolio V3 — Master Plan (Final Draft) — v4 Plan 4/4/26 (2am)  
  
## The premise  
  
This is not a portfolio refresh. This is the invention of a new format for how a creative producer's portfolio should work in 2026 — bespoke to Jake's story, designed to get him hired at Anthropic / Apple / OpenAI / Netflix, and itself proof that Jake can build at the level he produces.  
  
**Before we write a single line of code, we answer the hard questions.**  
  
---  
  
## Confirmed decisions  
- New repo: `shooflyshoo/jakebaruch-com-v3`  
- Sanity: share project `p6gufmcp` / dataset `production`  
- Ralph: I write `prd.json` (not Ralph's wizard)  
- Stack: Next.js 16 + Sanity v3 + GSAP 3 + Tailwind v4 + Lenis + Vercel (with option to add Three.js/WebGL if strategy demands it)  
  
## What to tell Ralph right now  
  
```  
Portfolio V3 hiring-conversion upgrade for jakebaruch.com — a ground-up rethinking of what a creative producer portfolio should look like in 2026. Phases: (1) strategic discovery — define what the site must prove and how, (2) content and narrative architecture, (3) design direction and interaction concept, (4) build with Next.js 16 / Sanity v3 / GSAP 3 / Tailwind v4, (5) verify everything with Playwright. The portfolio must prove Jake is a next-generation integrated producer who bridges taste, technology, and operational leadership.  
```  
  
Then don't start the loop.  
  
---  
  
## Phase 1: Strategic Discovery (no code)  
  
**Goal**: Answer the questions that determine everything else.  
  
### 1a. The five questions the portfolio must answer  
  
Every design decision, every animation, every word of copy should be in service of answering these for the visitor:  
  
1. **What does Jake do?** → Lead-level integrated creative producer for launches, films, brand systems, and product storytelling at the world's most visible companies  
2. **Why is Jake different?** → He's not just a producer — he's a builder. He understands the craft, the technology, AND the operations. He's the bridge between creative vision and shipped reality.  
3. **What has Jake actually shipped?** → OpenAI DevDay, Apple Vision Pro immersive, Twitter rebrand + OOH + Spaces, Chime broadcast + anthem + social — all in the last 5 years, all at companies where the stakes were real  
4. **Can Jake operate in my environment?** → Cross-functional, ambiguity-native, agency + internal fluency, CMO-level presentations, fast timelines, high-pressure moments  
5. **What's Jake's unfair advantage?** → He's one of the first producers at a frontier AI lab to not just produce — but actually build tools, teach 350 people to code, architect infrastructure, and pioneer AI-enabled creative workflows. He's the producer who also codes. The producer who has taste. The producer who passed the California Bar. He's a polymath who ships.  
  
### 1b. What makes Jake uniquely hirable (the positioning pillars)  
  
| Pillar | Evidence | How it shows on site |  
|--------|----------|---------------------|  
| **Taste + craft** | Rebrand video (months w/ stop-motion artist), 90s nostalgia site, site design itself | Visual quality, case study art direction, the site IS the proof |  
| **Technology fluency** | Codex workshop, Figma plugin, LLM Slack bot, this site | AI Enablement case study, tools section, site tech stack |  
| **Operational rigor** | 4 months solo at Chime → 6+ deliverables, 350-seat Vercel/GitHub procurement, CMO presentations | Case study "what shipped" sections, timeline/velocity proof |  
| **Ambiguity navigation** | Vision Pro (brand new medium), AI enablement (no playbook existed), Twitter rebrand (cultural moment) | Case studies emphasizing "first time" and "wrote the playbook" |  
| **Breadth of medium** | Broadcast, web, social, product, OOH, experiential, immersive, print | Category breadth visible in work index, era pages show range |  
| **Senior stakeholder trust** | CMO presentations at Chime, leadership at OpenAI, Apple SPG | Mentioned in case studies, not as bragging but as operating context |  
  
### 1c. Career narrative arc  
  
The story of Jake in three acts:  
  
**Act 1: Foundation** (Y&R, Yahoo, freelance) — Agency training, diverse client base, learned to produce across every medium. Built the fundamentals.  
  
**Act 2: In-house at scale** (Twitter 2019-2023) — 3+ years as the go-to senior producer across brand, product, social, experiential, OOH. Proved he could operate across every marketing discipline inside a major tech company.  
  
**Act 3: The frontier** (Apple 2024, Chime 2025, OpenAI 2025-present) — Highest-prestige companies, highest-stakes moments. Vision Pro (new medium, press coverage), Chime (solo producer, massive output), OpenAI (AI enablement pioneer, builder-producer). Each role more ambitious than the last.  
  
**The punchline**: Jake is where creative production is going. He's not catching up to AI — he's already there, building with it, teaching others to build with it, and still bringing the taste and rigor that only comes from 15 years of actual production.  
  
### 1d. Define success criteria  
  
The site is done when:  
- A recruiter scans for 5 seconds and forwards to the hiring manager (logos + role + visual quality)  
- A hiring manager spends 60 seconds and says "get this person on the phone" (positioning + proof + case study depth)  
- An EP evaluates for 3 minutes and says "this person has taste AND can operate" (creative quality + operational evidence + range)  
- Jake is proud to send this link (it feels like HIM, not a template)  
- The site itself is portfolio-worthy (could be submitted to Awwwards, FWA, etc.)  
  
### 1e. Competitive reference analysis  
  
**Inspiration sites to study:**  
- `daveholloway.uk` — GSAP showcase, Awwwards HM, microinteractions, bespoke animation, "Lab" section. Shows that a custom build IS the proof of capability.  
- `tomseymour.io` — Case study depth, awards page, institutional credibility  
- `simonpan.com` — Gold standard case studies with impact metrics  
- `andwalsh.com` — Full credits per project, discipline tags, unique visual per project  
- `adriapaituvi.com` — Sanity CMS, Awwwards, clean grid + video hero  
  
**Key patterns to adopt:**  
- Film-style credits per project  
- Award/press badges as external validation  
- Video as proof (not decoration)  
- The site itself as exhibit A  
- Deep case studies (4-6) > shallow grid (20+)  
  
**What to do differently:**  
- Jake's "era" approach (Twitter era, not 5 separate Twitter pages) is unique and compelling  
- The AI Enablement story has no equivalent in any producer portfolio  
- The "producer who builds" angle is genuinely novel  
- Consider a narrative scroll experience alongside traditional portfolio navigation  
  
**Deliverable**: Annotated mood board with specific references for each section/concept.  
  
---  
  
## Phase 2: Content & Narrative Architecture (no code)  
  
**Goal**: Define every word, every project, every credit before touching code.  
  
### 2a. Project grouping strategy  
  
Move away from 31 individual project pages. Instead, organize by **era/company** with sub-sections:  
  
| Era Page | Sub-sections | Key proof |  
|----------|-------------|-----------|  
| **OpenAI** | DevDay 2025, K-12 Education Launch, AI Enablement / Tiger Team | Frontier lab, 400M→800M users, 350-person workshop |  
| **Apple** | Vision Pro Immersive, SPG explorations (soft reference) | Press coverage (MacRumors, 9to5Mac), new medium, branded WWDC24 |  
| **Chime** | You're Making It Anthem, NBA Playoffs, Condo, Social Campaign | Solo producer, 6+ deliverables in 4 months, AAA music |  
| **Twitter** | Rebrand video, OOH/Times Square, Spaces/Communities, GameAwards, Social | 3+ years, every medium |  
| **Earlier Work** | Yahoo, Y&R, 19 Crimes, freelance highlights | Foundation, agency training, breadth |  
  
### 2b. Case study template (per era/project)  
- **The moment** — what was happening, context, stakes  
- **Jake's role** — explicit, honest, specific  
- **What was hard** — ambiguity, timeline, scale, stakeholders  
- **What shipped** — formats, deliverables, channels  
- **Impact** — press, awards, metrics, cultural moment  
- **Credits** — film-style (Agency, Client, CD, CW, AD, Editor, Vendor, etc.)  
- **Press/Awards** — linked badges  
  
### 2c. Copy direction sessions  
Jake and I work through:  
- Hero headline/tagline options  
- About page operator POV  
- Contact page targeting  
- Per-project narrative drafts (Jake provides details, I structure)  
- Resume language aligned to hiring research  
  
### 2d. Asset inventory  
What exists:  
- All video content from V1 (uploaded to Sanity)  
- Thumbnails for all projects  
- Jake's portrait photo  
  
What to potentially create:  
- Sizzle reel (compilation of best work moments)  
- Client logo lockups (OpenAI, Apple, Twitter/X, Chime, Yahoo)  
- Custom illustrations/animations (if design direction calls for it)  
- Screenshots/documentation of AI Enablement work  
- The 90s nostalgia site as an embedded demo  
  
What tools to use for asset creation:  
- Video editing (Jake has experience)  
- AI image generation (NanoBanana Pro, OpenAI, Midjourney)  
- ComfyUI on 5090 rig  
- Figma for design assets  
  
### 2e. Credits and impact documentation  
  
For each project, Jake provides:  
- Agency name  
- Client contact/lead  
- Creative Director(s)  
- Art Director(s)  
- Copywriter(s)  
- Editor(s)  
- Vendor/production company  
- Jake's specific role  
- Any awards or press coverage  
  
**Deliverable**: Complete content bible — every project's narrative, credits, impact, and assets inventoried. Jake approves every word.  
  
---  
  
## Phase 2.5: R&D & Asset Orchestration (the creative engine)  
  
**Goal**: Build the generative pipeline that creates the bespoke assets proving Jake IS the "producer who builds."  
  
### The core tension solved  
Cargo = overwhelming scale proof. Vercel V1 = premium cinematic polish. V3 = both, via a **layered reveal** architecture where scale is felt before it's examined, and polish is the lens through which scale is experienced.  
  
### 2.5a: Generative asset pipeline (ComfyUI / 5090 rig)  
- **Project mosaic texture**: All 35+ thumbnails + video keyframes → tiled mosaic for hero background  
- **Era color fields**: Flux/SDXL abstract textures per company era (Twitter blue noise, Apple minimal, OpenAI emerald, Chime gold)  
- **Depth maps**: MiDaS / Depth Anything v2 on hero images → parallax shader inputs  
- **2.5D layer extraction**: AI segmentation (SAM 2 / GroundingDINO) to isolate foreground subjects from static photography (billboards, people, products), then generative inpainting (SDXL inpaint / Flux fill) to reconstruct missing background behind them → export as separated PNG layers (foreground + background + optional midground). These layers get pushed/pulled on z-axis with GSAP or Three.js for true spatial depth from flat photos. **Priority targets**: Twitter OOH billboard photography, Apple Vision Pro hardware shots, Chime broadcast stills, any experiential event photography.  
- **Particle sprites**: Custom era-specific particle shapes (not generic dots)  
- **Breathing textures**: Slow-cycling generative noise loops for backgrounds  
- **Interaction sprites**: 24-frame sprite sheets for hover/CTA micro-animations  
- **Custom cursor assets**: Era-morphing cursor shapes (SVG or canvas)  
- **Video loops via Wan 2.1/2.2**: Generate 5-10s ambient era loops from static keyframes using video generation models (Wan 2.1/2.2 on 5090). These become the "living" backgrounds for era sections.  
  
### 2.5b: Video pipeline  
- **Sizzle reel**: Runway scene detection → extract best 2-3s moments → Jake hand-edits final 45s cut  
- **Era loops**: 5-10s ambient loops per section (abstract, mood-setting, not literal project footage)  
- **Interview/process clips**: If Jake has any BTS or process footage, cut for case study integration  
  
### 2.5c: 3D/WebGL prototyping  
- **Three.js instanced mesh mosaic**: Prototype the "exploding grid" hero effect  
- **Scroll-driven camera**: Prototype z-axis navigation between eras  
- **Depth map parallax shader**: Test depth-from-image approach on 3-4 hero images  
- **Performance budget**: Target 60fps on M1 MacBook, graceful 2D fallback on mobile  
  
### 2.5d: Illustration / design assets  
- **Client logo lockups**: Clean versions of OpenAI, Apple, Twitter/X, Chime, Yahoo  
- **Era section headers**: Custom typographic treatments per era (not just different colors)  
- **Award badges**: Designed badge components for verified awards only (must have factual receipts before including any)  
- **90s nostalgia site**: Package as embeddable demo or external link with custom frame  
  
### 2.5e: Asset spec sheets  
For every generative asset, define:  
- What it is, what it's for  
- Source inputs (what Jake feeds into the pipeline)  
- Model/workflow to use (Flux, SDXL, MiDaS, Runway, etc.)  
- Output format and dimensions  
- Performance budget (file size, load time)  
- Fallback for mobile/reduced-motion  
  
**Deliverable**: All assets generated, organized, and spec'd. Web integration approach documented per asset. Jake and I review together before build phase.  
  
---  
  
## Phase 2.75: Technical Prototyping & Performance Budgeting  
  
**Goal**: Prove the physics of this world work before we build the whole site. Three isolated sandbox tests, strict asset guardrails, hard pass/fail criteria.  
  
### Prototype 1: "The Stack" Mosaic Hero  
  
**The problem**: Loading 35+ assets into a Three.js scene could mean a 10-second loading screen and GPU meltdown on a recruiter's 2020 MacBook Air.  
  
**The solution**: Don't load 35 separate images. Build a single **texture atlas** — one pre-composed image containing every thumbnail in a grid layout.  
  
**How it works:**  
- Jake generates a 4096x4096 pixel sprite sheet (all thumbnails arranged in a grid, each ~256x192px)  
- Three.js loads ONE texture, creates 35 `InstancedMesh` planes referencing UV subregions of that texture  
- Result: **1 draw call** to render all 35 thumbnails. That's the same GPU cost as rendering one image.  
- Scroll triggers GSAP → drives Three.js camera zoom → mosaic "explodes" into clusters  
- The sizzle reel is a separate `<video>` element composited behind/through the canvas via CSS `mix-blend-mode`  
  
**The test:**  
- Standalone HTML page, no Next.js (isolate the problem)  
- Three.js + GSAP ScrollTrigger  
- Load atlas → render 35 instanced planes → scroll-driven camera zoom  
- Measure with Chrome DevTools Performance tab  
  
**Pass criteria:**  
| Metric | Target | Hard fail |  
|--------|--------|-----------|  
| Initial load (atlas) | <1.5s on 4G | >3s |  
| FPS during scroll | 60fps sustained | <45fps on M1 |  
| GPU memory | <64MB | >128MB |  
| CPU during idle | <5% | >15% |  
  
**Test devices:**  
- M1 MacBook Air (baseline — if it works here, it works everywhere Apple)  
- iPhone 14 Safari (mobile baseline)  
- Chrome on any 2020+ Windows laptop (recruiter's machine)  
  
**Mobile fallback**: If Three.js mosaic fails mobile perf, fall back to a static CSS grid mosaic (pre-rendered mosaic image as background, CSS transform for zoom effect). The visual is 80% as good at 10% of the GPU cost.  
  
---  
  
### Prototype 2: Depth Map Parallax Shader  
  
**The problem**: Running per-pixel depth lookups on a 1920x1080 image sounds expensive. Multiple depth-mapped images on screen simultaneously could compound.  
  
**The solution**: This is actually one of the lightest possible shader effects. It's two texture reads per fragment (color + depth), one UV offset calculation. Integrated GPUs handle this trivially.  
  
**How it works:**  
- Source image: 1920x1080 WebP  
- Depth map: grayscale image, same dimensions, generated by MiDaS / Depth Anything v2 locally on Jake's 5090  
- Fragment shader: `sample depth → offset UV proportional to (depth * mouse_delta) → sample color at offset UV`  
- Mouse/scroll position drives the offset uniforms via GSAP  
  
**The test:**  
- Standalone HTML page  
- Load one hero image + matching depth map  
- Custom GLSL shader driven by mouse position  
- Measure FPS during aggressive mouse movement  
  
**Pass criteria:**  
| Metric | Target | Hard fail |  
|--------|--------|-----------|  
| FPS during mouse move | 60fps sustained | <50fps on M1 |  
| Input latency | Imperceptible | Visible lag |  
| Texture memory per image | <10MB | >20MB |  
  
**The real risk**: Not single-image perf (it's fine) but having 3+ depth-mapped images visible simultaneously during era transitions. **Rule: only ONE depth-mapped image active at a time.** Others use standard CSS parallax.  
  
**Mobile fallback**: Skip depth shader entirely. Use CSS `transform: translate3d()` for basic parallax. Still feels premium, zero GPU shader cost.  
  
---  
  
### Prototype 3: Era Transition Particle Dissolve  
  
**The problem**: Particle systems can explode GPU cost if unconstrained. 100K particles at 60fps requires careful instancing.  
  
**The solution**: Use Three.js `Points` with `InstancedBufferGeometry`, not individual meshes. Each "particle" is a single vertex with position + color + size attributes. The GPU renders them all in a single draw call.  
  
**How it works:**  
- Current scene renders to an offscreen `RenderTarget` (screenshot of current frame)  
- Each pixel in a downsampled grid (80x45 = 3,600 points) becomes a particle  
- GSAP drives particle positions from grid → scattered → new grid over 1.5s  
- Custom vertex shader handles the interpolation  
  
**The test:**  
- Standalone HTML page  
- Render an image, trigger dissolve on button click, resolve into second image  
- Vary particle count: 1000, 2500, 5000, 10000  
- Find the sweet spot (maximum visual quality at 60fps)  
  
**Pass criteria:**  
| Metric | Target | Hard fail |  
|--------|--------|-----------|  
| FPS during transition | 60fps | <45fps on M1 |  
| Particle sweet spot | 2500-5000 | Need >10K for good visual |  
| Transition duration | 1-2s feels cinematic | >3s feels sluggish |  
| GPU memory spike | <32MB | >64MB |  
  
**If 5000 particles don't look good enough**: Switch to a simpler crossfade-with-displacement shader (warp the current image into the next). Less dramatic but guaranteed performant.  
  
**Mobile fallback**: CSS `clip-path` reveal or simple crossfade. Still cinematic, zero WebGL cost.  
  
---  
  
### Asset Specification Guardrails  
  
These are the **hard constraints** for every asset Jake generates. Anything outside these specs gets rejected and re-exported.  
  
#### Video  
| Spec | Value | Why |  
|------|-------|-----|  
| Format | WebM (VP9) + MP4 (H.264) fallback | VP9 for Chrome, H.264 for Safari |  
| Resolution | 1280x720 max for loops, 1920x1080 for sizzle | 720p is plenty for ambient; saves 4x bandwidth vs 4K |  
| Duration | 5-10s era loops, 30-45s sizzle reel | Loops must be seamless; sizzle must not overstay |  
| File size | <2MB per 10s loop, <8MB for sizzle | CRF 28-32 for VP9 gets quality + compression |  
| Frame rate | 24fps | Cinematic feel, smaller files than 30/60 |  
| Audio | None (loops), optional mono (sizzle) | Site audio is opt-in only |  
| Codec notes | VP9: `-c:v libvpx-vp9 -crf 30 -b:v 0` / H.264: `-c:v libx264 -crf 28 -preset slow` | |  
  
#### Images  
| Spec | Value | Why |  
|------|-------|-----|  
| Format | WebP primary, AVIF for modern browsers | WebP has universal support; AVIF is 20-30% smaller |  
| Hero images | 1920x1080, <200KB each | Sanity CDN already handles responsive sizing |  
| Thumbnail atlas | 4096x4096, <1MB total | One load, one draw call |  
| Individual thumbnails | 256x192 per tile in atlas | Enough detail for mosaic, tiny per-tile cost |  
| Depth maps | Grayscale, match source dimensions, <100KB | MiDaS outputs 16-bit; export as 8-bit WebP |  
  
#### Sprites  
| Spec | Value | Why |  
|------|-------|-----|  
| Format | PNG sprite sheet (needs transparency) or WebP | PNG for alpha channel, WebP if no transparency needed |  
| Frame count | 12-24 frames per animation | 24fps = 1s animation. 12 frames at 12fps also reads well |  
| Frame dimensions | 128x128 or 256x256 max | Larger sprites = exponentially larger sheets |  
| Total sheet size | <500KB per animation | A 24-frame 256x256 sheet is 1536x1024 → ~300KB WebP |  
  
#### 2.5D Separated Layers  
| Spec | Value | Why |  
|------|-------|-----|  
| Foreground | PNG with alpha, WebP export, <300KB | Needs transparency for compositing |  
| Background | Full frame, inpainted fill, WebP, <200KB | Must look natural, no obvious AI seams |  
| Resolution | Match source (max 1920x1080) | Consistent with hero image spec |  
| Segmentation | SAM 2 or GroundingDINO | Best open-source segmentation |  
| Inpaint | SDXL Inpaint or Flux Fill | Best quality for background reconstruction |  
| Priority targets | Twitter OOH, Apple hardware, Chime stills, event photography | Static photos with clear foreground subjects |  
  
#### 3D / WebGL  
| Spec | Value | Why |  
|------|-------|-----|  
| Triangle budget | <50K total scene | Instanced meshes keep this trivially low |  
| Texture memory | <128MB desktop, <64MB mobile | Monitor with `renderer.info.memory` |  
| Draw calls | <10 per frame | `renderer.info.render.calls` |  
| Shader complexity | No loops >100 iterations, no branching in fragment shaders | GPU perf killers |  
| Canvas resolution | Match device pixel ratio, max 2x | `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` |  
  
#### Performance budget (total page)  
| Metric | Target | Measurement |  
|--------|--------|-------------|  
| Lighthouse Performance | >85 | Chrome DevTools |  
| First Contentful Paint | <1.5s | Lighthouse |  
| Largest Contentful Paint | <2.5s | Lighthouse |  
| Total page weight | <5MB initial, <15MB total | Network tab |  
| Time to Interactive | <3.5s | Lighthouse |  
| CLS | <0.1 | Lighthouse |  
  
---  
  
### Prototype 4: 2.5D Layer Parallax  
  
**The problem**: Separated foreground/background layers from AI segmentation could have rough edges, visible seams, or uncanny valley artifacts. And driving multiple layers on the z-axis with scroll/mouse needs to feel natural, not like a bad pop-up book.  
  
**The solution**: The layers don't need to be perfect — they need to be atmospheric. Slight soft edges actually help (feels like depth of field). The key is: foreground moves more than background, and the delta is subtle (2-5% of viewport, not 20%).  
  
**How it works:**  
- Jake runs segmentation (SAM 2) on a static photo → exports foreground PNG (with alpha) + inpainted background PNG  
- CSS/GSAP approach: foreground and background as absolute-positioned images, GSAP ScrollTrigger drives `translateY` at different rates  
- Three.js approach: two planes at different z-depths, camera moves slightly on scroll/mouse  
- Optionally: a midground layer (e.g., a text overlay or semi-transparent color grade) for extra depth  
  
**The test:**  
- Standalone HTML page  
- Load one foreground PNG + one background PNG from a Twitter OOH photo  
- GSAP drives parallax on scroll  
- Test both CSS approach and Three.js approach  
- Evaluate: does it feel spatial? Are segmentation artifacts visible? Does the inpainted background hold up?  
  
**Pass criteria:**  
| Metric | Target | Hard fail |  
|--------|--------|-----------|  
| Segmentation quality | Foreground edges feel natural | Obvious cutout artifacts at 1x zoom |  
| Inpaint quality | Background fills look plausible | Repeating patterns or obvious AI artifacts |  
| Parallax feel | Subtle and spatial | Pop-up book / gimmicky |  
| FPS | 60fps | <50fps with 2 layers |  
| Combined layer weight | <500KB per scene (fg + bg) | >1MB per scene |  
  
**If segmentation quality fails**: Skip layer separation. Use the depth-map shader approach instead (Prototype 2), which achieves similar spatial feel without needing clean segmentation. The depth map approach is more forgiving because it operates on a single image.  
  
**Asset specs for 2.5D layers:**  
| Spec | Value |  
|------|-------|  
| Foreground PNG | Transparent background, same dimensions as source, WebP with alpha, <300KB |  
| Background PNG | Full frame with inpainted fill, WebP, <200KB |  
| Source resolution | 1920x1080 max (match hero image spec) |  
| Segmentation model | SAM 2 or GroundingDINO (local on 5090) |  
| Inpaint model | SDXL Inpaint or Flux Fill (local on 5090) |  
  
---  
  
### Prototype execution plan  
  
I build all four prototypes as standalone HTML files in a `/prototypes` directory. No Next.js, no build system — just raw HTML + Three.js + GSAP from CDN. This isolates the WebGL performance questions from framework overhead.  
  
**Timeline**: Prototypes 1-4 can run in parallel (independent tests). Each takes ~2 hours to build and benchmark. Jake generates the source assets for Prototype 4 (segmented layers) while I build the web tests for 1-3.  
  
**If any prototype fails**: We have documented fallbacks for every effect. The site is still premium without WebGL — it just uses CSS transforms, parallax layers, and GSAP instead. The creative direction survives regardless.  
  
**Decision gate**: After all 4 prototypes, we sit down and review results together. Some effects will pass, some may fail. We lock the final interaction scope based on what actually works, not what we hoped would work. This is the last off-ramp before full build commitment.  
  
---  
  
## Phase 3: Design Direction & Interaction Concept (concept, not code)  
  
**Goal**: Define what the site looks and feels like before building.  
  
### 3a. Design philosophy  
- Dark, cinematic, editorial (V1 got this right)  
- Bespoke, not templated — the site IS the work  
- Motion supports narrative, never delays comprehension  
- Premium restraint — work provides the color  
- Feels like Jake: creative, technical, fun, serious when it matters  
  
### 3b. Navigation/IA concept  
Options to explore:  
- **Option A**: Spatial scroll (hero mosaic → era rooms → case studies) + persistent minimal nav as escape hatch  
- **Option B**: Traditional nav + narrative homepage that uses the 3D/generative assets as atmosphere  
- **Option C**: Hybrid — spatial hero experience (first visit), then clean traditional nav for return visits (stored in localStorage)  
- Jake and I decide together based on content from Phase 2 and prototypes from Phase 2.5  
  
### 3c. Hero concept — "The Stack"  
The homepage hero IS the scale proof:  
1. Dense mosaic of all work (35+ thumbnails tiled) — sizzle reel plays through gaps  
2. On scroll, mosaic explodes into era clusters via Three.js  
3. Client logos resolve from the mosaic as trust signals  
4. Positioning headline fades in over the resolving grid  
5. First real section: the curated proof stack with era entry points  
6. **Mobile version**: Mosaic as static background texture, headline + logos + CTA  
  
### 3d. Era rooms concept  
Each company/era has its own visual environment:  
- **OpenAI**: Emerald gradients, clean geometry, tech-forward  
- **Apple**: Minimal white space, precise, spatial depth  
- **Chime**: Warm gold, broadcast energy, cinematic  
- **Twitter**: Electric blue, social density, cultural pulse  
- **Earlier work**: Muted, archival, but still present  
- Era transition: current scene dissolves into particles → reassembles as next era  
  
### 3e. Media playback philosophy  
- Hero sizzle: autoplay muted, plays through mosaic gaps, 45s loop  
- Era videos: ambient mood loops (5-10s, abstract) as section backgrounds  
- Case study videos: click-to-play with poster + floating pill controls  
- Controls design: glassmorphism pill (backdrop-blur), appears on hover/tap, fades after 3s  
- Mobile: poster + play button, no autoplay, respects data  
- Gallery: lightbox for images with GSAP transition  
  
### 3f. Interaction system  
- **Custom cursor**: morphs per era (OpenAI neural pattern, Twitter speech bubble, Apple clean circle, etc.)  
- **Mouse proximity**: elements react as cursor approaches, not just on hover  
- **Scroll velocity**: fast scroll = cinematic blur effect, slow scroll = detail reveals  
- **Breathing**: letterforms and thumbnails have micro-oscillation (barely perceptible, creates life)  
- **Sprite animations**: AI-generated frame sequences for CTA interactions  
- **Easter eggs**: Hidden "90s mode" toggle, Konami code terminal, exploration rewards  
- **Reduced motion**: Every effect degrades to a tasteful 2D equivalent  
- **Sound design** (optional, muted default): era-specific ambient audio that shifts on scroll  
  
### 3g. Tech stack (expanded)  
- **Keep**: Next.js 16 + Sanity v3 + Tailwind v4 + GSAP 3 + Lenis  
- **Add**: Three.js / React Three Fiber (hero mosaic, era transitions, depth parallax)  
- **Add**: @react-three/drei (helpers for Three.js in React)  
- **Add**: Custom GLSL shaders (depth map parallax, particle effects)  
- **Consider**: View Transitions API (Dave Holloway approach for page transitions)  
- **Consider**: Howler.js (if sound design makes the cut)  
- **Sanity schema additions**: credits array, awards/press, era assignment, asset metadata  
  
**Deliverable**: Design direction document with:  
- Wireframes for each page/section  
- Annotated moodboard with specific references  
- Interaction specification per component  
- Animation choreography timeline  
- Performance budget per effect  
- Mobile/reduced-motion fallback for everything  
- Jake approves before code begins.  
  
---  
  
## Phase 4: Setup & Scaffolding  
- Create v3 repo from V1 main  
- Configure environment  
- Set up Playwright for verification  
- Write `prd.json` with build stories  
- Configure Ralph  
- First Vercel preview  
  
## Phase 5: Resume System (Ralph stories)  
- Structured data source of truth  
- `/resume` route — print-friendly, responsive  
- PDF generation  
- **Verify**: Playwright at all breakpoints  
  
## Phase 6: Homepage & Navigation (Ralph stories)  
- Hero (based on Phase 3 concept)  
- Proof stack / trust signals  
- Featured work cards  
- Navigation IA  
- Client logos  
- **Verify**: Playwright + scroll interaction test  
  
## Phase 7: Era Pages & Case Studies (Ralph stories)  
- Case study template component (credits, awards, press)  
- OpenAI era page (DevDay + K-12 + AI Enablement)  
- Apple era page (Vision Pro + SPG context)  
- Chime era page (anthology of 4-month sprint)  
- Twitter era page (3+ years of everything)  
- Earlier work / archive  
- **Verify**: Playwright each page  
  
## Phase 8: About, Contact, Story (Ralph stories)  
- About — operator POV, trust strip, skills  
- Contact — targeted, warm, selective  
- "My Story" section (if design direction includes it)  
- **Verify**: Playwright + link test  
  
## Phase 9: Media & Motion Polish (Ralph stories)  
- Video playback UX refinement  
- Motion audit (add/remove/refine)  
- Gallery lightbox  
- WebGL/Three.js elements (if in scope)  
- Performance optimization  
- **Verify**: Multi-viewport Playwright suite  
  
## Phase 10: QA, Accessibility, Analytics & Launch  
  
### 10a. Responsive QA  
- Full pass at 375px (iPhone SE), 390px (iPhone 14), 768px (iPad), 1024px (iPad Pro), 1440px (MacBook Pro)  
- Test in Chrome, Safari, Firefox  
- Playwright screenshots at every breakpoint for every page  
- Fix all layout breaks, text overflow, touch target issues  
  
### 10b. Accessibility  
- Keyboard navigation works everywhere (Tab, Enter, Escape)  
- Screen reader audit (VoiceOver on Mac, test key flows)  
- Color contrast meets WCAG AA (4.5:1 for text, 3:1 for large text)  
- All images have meaningful alt text  
- All videos have captions or transcripts available  
- Focus indicators visible on all interactive elements  
- `prefers-reduced-motion` respected — all animations disabled/simplified  
- ARIA labels on custom interactive components (cursor, video controls, filters)  
- Skip-to-main-content link  
  
### 10c. SEO & structured data  
- All pages have canonical URLs, OG metadata, Twitter cards  
- `robots.txt` + `sitemap.xml` cover all pages  
- JSON-LD structured data: Person (Jake), CreativeWork (each project), Organization (companies)  
- Page titles follow pattern: "Project — Jake Baruch" or "About — Jake Baruch"  
  
### 10d. Analytics  
- Vercel Analytics (built-in, privacy-respecting)  
- Track: page views, time-on-page, resume downloads, contact clicks, most-viewed projects  
- No third-party trackers, no cookies (GDPR-friendly by default)  
  
### 10e. Error handling  
- Custom 404 page that feels on-brand (not default Next.js)  
- Loading states for Sanity data fetches  
- Error boundaries for WebGL components (graceful fallback if Three.js fails)  
- Offline indicator if needed  
  
### 10f. Domain cutover plan  
- V3 deploys to new Vercel project with temporary `.vercel.app` URL  
- Jake reviews at temporary URL on all devices  
- When approved: point `jakebaruch.com` DNS to V3 Vercel project  
- Old Cargo site becomes unreachable (Jake confirms this is okay)  
- V1 Vercel deployment stays live at `jakebaruch-com.vercel.app` as backup  
  
### 10g. Final launch checklist  
- [ ] All pages render correctly at all breakpoints  
- [ ] All links work (no 404s)  
- [ ] All videos play correctly  
- [ ] Resume PDF downloads correctly  
- [ ] Lighthouse Performance >85, Accessibility >90  
- [ ] OG images render correctly when shared on LinkedIn/Twitter  
- [ ] Contact email works  
- [ ] Sanity Studio accessible at `/studio`  
- [ ] No console errors  
- [ ] WebGL fallbacks tested (disable GPU in Chrome, verify graceful degradation)  
- [ ] `prefers-reduced-motion` tested  
- [ ] Jake approves on phone (iPhone) and laptop (MacBook)  
- [ ] Ship  
  
---  
  
## Phase 1 execution plan (what we do next)  
  
I'll run Phase 1 as a structured strategy session with you:  
  
**Step 1**: I audit both live sites (V1 Vercel + Cargo) with Playwright screenshots — establishes visual baseline  
  
**Step 2**: I compile a "content inventory" — every project, what media exists, what's missing, what can be reused  
  
**Step 3**: We work through the five questions together — I propose answers, you refine  
  
**Step 4**: We define the career narrative arc — I draft, you correct and add color  
  
**Step 5**: We look at 5-6 reference sites together and identify what to steal/adapt  
  
**Step 6**: I write up the success criteria — you approve  
  
**Step 7**: We move to Phase 2 (content) or Phase 3 (design) depending on what feels right  
  
### What Jake does now  
1. Paste the Ralph prompt when it asks  
2. Think about: what's the ONE thing you want someone to feel after 60 seconds on your site?  
3. Gather any screenshots/recordings of the AI Enablement work, the 90s vibe site, the Codex workshop  
4. Think about which earlier projects to prune (BMC, SanDisk, Crystal Cruises, Citrix?)  
5. Think about: do you want a sizzle reel? Do you have footage you could cut one from?  
  
### What I do next (Phase 1 kickoff)  
1. Create `shooflyshoo/jakebaruch-com-v3` repo from V1 main  
2. Clone locally, verify `pnpm dev` runs clean with Sanity credentials  
3. Set up `.claude/launch.json` for Playwright preview server  
4. Run Playwright visual audit of V1 (every page, desktop + mobile)  
5. Run Playwright visual audit of Cargo site (every page, desktop + mobile)  
6. Build the complete content inventory (every project, media, credits, gaps)  
7. Present Phase 1 findings for us to work through together  
  
---  
  
## Risks and mitigations  
  
| Risk | Likelihood | Impact | Mitigation |  
|------|-----------|--------|------------|  
| WebGL crashes on older devices | Medium | High | Every effect has a CSS fallback. Prototype phase catches issues early. |  
| Asset generation takes longer than expected | High | Medium | Start asset generation in Phase 2.5 while Phase 3 design work happens in parallel. |  
| Sanity schema changes break existing content | Low | High | V3 shares Sanity project but adds new fields — never removes. Test with existing data first. |  
| Sizzle reel quality doesn't meet bar | Medium | Medium | Sizzle is optional. Hero works without it (mosaic + headline + logos). |  
| Scope creep into "one more thing" | High | High | Each phase has a defined deliverable and Jake approval gate. Nothing moves to next phase without sign-off. |  
| AI-generated assets have uncanny quality | Medium | Medium | Prototype 4 specifically tests this. Depth-map approach is the fallback if segmentation looks bad. |  
| Project takes longer than available time | Medium | High | Phases are independent. We can ship after Phase 7 (core pages) and add polish later. Minimum viable site: hero + 5 era pages + about + resume + contact. |  
  
## Minimum viable site (if we need to ship fast)  
If time becomes a constraint, this is the floor:  
1. Homepage with hero (can be simpler than The Stack — headline + sizzle + logos)  
2. 5 era pages with case study content and credits  
3. About page with operator POV  
4. Resume page with PDF download  
5. Contact page  
6. Responsive at all breakpoints  
7. No WebGL required — GSAP + CSS handles everything  
  
Everything above the floor (Three.js mosaic, depth parallax, particle transitions, 2.5D layers, era room environments, easter eggs) is additive polish that makes it extraordinary, not functional.  
  
