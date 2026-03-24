'use client'

import { useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const isFirst = useRef(true)

  useEffect(() => {
    // Skip animation on first mount (preloader handles that)
    if (isFirst.current) {
      isFirst.current = false
      return
    }

    if (prefersReducedMotion() || !overlayRef.current) return

    const overlay = overlayRef.current
    const tl = gsap.timeline()

    // Slide overlay in from bottom, then out to top
    tl.set(overlay, { y: '100%' })
      .to(overlay, {
        y: '0%',
        duration: DURATION.pageTransition * 0.5,
        ease: EASE.smoothInOut,
      })
      .to(overlay, {
        y: '-100%',
        duration: DURATION.pageTransition * 0.5,
        ease: EASE.smoothInOut,
      })

    return () => {
      tl.kill()
    }
  }, [pathname])

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[9000] translate-y-full bg-bg-elevated"
      aria-hidden="true"
    />
  )
}
