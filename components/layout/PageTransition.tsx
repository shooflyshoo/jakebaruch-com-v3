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

    // Brief opacity pulse to smooth the content swap
    tl.set(overlay, { opacity: 0 })
      .to(overlay, {
        opacity: 0.4,
        duration: 0.2,
        ease: 'power2.in',
      })
      .to(overlay, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      })

    return () => {
      tl.kill()
    }
  }, [pathname])

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[9000] opacity-0 bg-bg-primary"
      aria-hidden="true"
    />
  )
}
