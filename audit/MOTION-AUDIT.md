# V1 Motion & Animation Audit

**Date**: 2026-04-04
**Source**: Code analysis of GSAP animations in V1 codebase

---

## Animation Inventory

### 1. Preloader (Preloader.tsx)
- **What**: Full-screen overlay with "JB" text that fades in, pauses, then slides out
- **Timing**: ~1.8s total (fade in 0.5s → hold → fade out 0.3s → slide up 0.6s)
- **Assessment**: Clean and fast. Sets the cinematic tone. Good.
- **V3 consideration**: Keep the concept but could be shorter (1.2s). The 1.8s feels long on repeat visits.

### 2. Hero Character Reveal (Hero.tsx)
- **What**: SplitText splits "Jake Baruch" into individual characters, each animates from y:80 + opacity:0 with 0.03s stagger
- **Timing**: Starts after 1.8s preloader delay. Characters take ~0.6s total (20 chars × 0.03s stagger)
- **Then**: Subtitle fades up (y:30, 0.6s), proof line fades up (y:20, 0.5s), scroll indicator fades in (0.4s)
- **Assessment**: Beautiful. The character-by-character reveal is the strongest motion moment on the site. The delay chain (preloader → chars → subtitle → proof) creates a clear narrative sequence.
- **V3 consideration**: Keep SplitText reveal. Consider adding it to era page titles too.

### 3. Marquee (Marquee.tsx)
- **What**: Two horizontal scrolling text bands — company names (large) and service types (small)
- **Timing**: CSS keyframes, 30s loop (top) and 35s reverse (bottom)
- **Assessment**: Decorative but doesn't add proof. The company names are already in the hero. The service types ("PRODUCT LAUNCHES", "BROADCAST", "IMMERSIVE") are useful but get lost in the scroll speed.
- **V3 consideration**: Replace with something more purposeful — client logos that resolve on scroll, or a trust signal strip.

### 4. Featured Projects Grid (FeaturedProjects.tsx)
- **What**: Cards animate from y:60, opacity:0 with 0.15s stagger on scroll trigger
- **Timing**: ~0.6s per card, ~1.2s total for 4 cards
- **Assessment**: Standard scroll reveal. Works but is generic — every portfolio template does this.
- **V3 consideration**: For "The Stack" mosaic hero, this gets replaced entirely. But if we keep a featured section, the reveal should feel more intentional — maybe scale-up from 0.95 instead of just fade-up.

### 5. Work Grid (FilterableGrid.tsx)
- **What**: Cards animate from y:40, opacity:0 with 0.08s stagger
- **Timing**: Faster than featured (0.08s vs 0.15s stagger) — feels snappier for a denser grid
- **Assessment**: Good differentiation from the featured section. Snappier stagger suits the grid.
- **V3 consideration**: Keep the stagger principle. For era pages, the reveal could be section-based (whole era block reveals together).

### 6. Custom Cursor (CustomCursor.tsx)
- **What**: Dual-layer cursor — inner dot (0.1s follow) + outer ring (0.3s follow)
- **States**:
  - Default: dot + ring at scale 1
  - Link hover: ring scales to 1.8, dot scales to 0.5
  - Project hover: ring scales to 2.5, dot disappears, "View" text appears
- **Assessment**: The dual-speed follow (dot faster than ring) creates a satisfying elasticity. The project hover state with "View" text is good UX. This is one of the better cursor implementations I've seen on portfolio sites.
- **V3 consideration**: Keep the dual-layer principle. Evolve for V3: era-specific cursor shapes (plan calls for morphing cursor per era).

### 7. Parallax Image (ParallaxImage.tsx)
- **What**: Images translate on Y axis based on scroll position (intensity prop controls amount)
- **Timing**: Continuous, tied to scroll
- **Assessment**: Subtle and effective. Used on hero images and the about preview portrait.
- **V3 consideration**: Replace with depth-map parallax shader for hero images (plan Phase 2.75 prototype). Keep CSS parallax as mobile fallback.

### 8. Scroll Reveal (ScrollReveal.tsx)
- **What**: Generic wrapper that fades children from y:40, opacity:0 on scroll trigger
- **Used on**: About bio, experience entries, gallery sections, project content
- **Timing**: 0.6s duration, configurable stagger (0.06-0.12s range)
- **Assessment**: Workhorse animation. Applied consistently. Perhaps too consistently — everything reveals the same way, which makes no section feel special.
- **V3 consideration**: Differentiate reveals per section type. Text sections: character/line splits. Media sections: scale reveals. Era transitions: particle dissolves.

### 9. SplitText Reveal (SplitTextReveal.tsx)
- **What**: Splits text into chars or lines, animates from y offset + opacity:0
- **Modes**: "chars" (per character) or "lines" (per line)
- **Assessment**: More sophisticated than ScrollReveal for text. Used for section headings.
- **V3 consideration**: Use extensively for era page titles and key positioning text.

### 10. Page Transition (PageTransition.tsx)
- **What**: Full-screen overlay slides in from right (0.5s), then slides out to left (0.4s)
- **Color**: bg-bg-primary (dark)
- **Assessment**: Clean wipe transition. Fast enough not to frustrate. Standard but effective.
- **V3 consideration**: Plan calls for era-specific transitions (particle dissolves between eras). Keep the simple wipe for non-era navigation.

### 11. Navigation Menu (Navigation.tsx)
- **What**: Overlay fades in (0.3s), menu items stagger from y:30 (0.08s stagger)
- **Assessment**: Smooth and fast. The stagger on menu items is a nice touch.
- **V3 consideration**: Keep. Could add era-colored accent on current section.

### 12. Noise Overlay (NoiseOverlay.tsx)
- **What**: Full-screen grain texture at very low opacity over all content
- **Assessment**: Adds subtle film-like quality. Barely perceptible but contributes to the "dark, cinematic" feel the plan describes.
- **V3 consideration**: Keep. Could cycle the noise seed slowly for "breathing" effect (plan Phase 3f).

### 13. Video Preview on Hover (VideoPreviewCard.tsx)
- **What**: On desktop hover, lazily loads and plays a video segment over the card thumbnail
- **Timing**: Instant on first hover (lazy load), then loops between previewStart and previewEnd
- **Assessment**: Good idea, but depends on previewStart/previewEnd being set correctly per project. When it works, it's a compelling "living grid" effect.
- **V3 consideration**: For "The Stack" mosaic, this becomes the sizzle reel playing through gaps. For era page cards, keep hover preview.

---

## Motion Design Assessment

### What V1 Gets Right
- **Consistent easing**: power2.out / power3.out throughout — feels cohesive
- **Dual-speed cursor**: The lag between dot and ring is satisfying
- **SplitText hero**: The character reveal is the signature moment
- **Restraint**: Animations support content, don't distract from it

### What V1 Gets Wrong
- **Sameness**: ScrollReveal is applied so uniformly that sections don't feel differentiated
- **Missing scroll affordance**: After the hero, users see a massive black gap (the GSAP scroll zone) before featured content appears — this almost caused ME to think the page was broken during the Chrome MCP audit
- **No hover delight**: Beyond the cursor and video preview, interactive elements don't respond to approach/proximity
- **Preloader on repeat visits**: 1.8s every time, even for return visitors who already know Jake's name
- **Marquee is noise**: Two scrolling bands of text right after the hero adds visual complexity without adding proof

### Motion Priorities for V3
1. **Keep**: SplitText hero reveal, dual-layer cursor, parallax images, page transition wipe
2. **Evolve**: Cursor morphs per era, parallax becomes depth-map shader, scroll reveals become section-specific
3. **Add**: Era transition particle dissolves, proximity-reactive elements, breathing letterforms, living sprite interactions
4. **Remove/Replace**: Marquee → trust signal strip with logos, uniform ScrollReveal → differentiated reveals
5. **Fix**: Scroll gap between hero and content — V3's "Stack" mosaic eliminates this by making the scroll itself the reveal
