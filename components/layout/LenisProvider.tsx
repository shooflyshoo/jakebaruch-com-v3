'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { Observer } from 'gsap/Observer'
import Lenis from 'lenis'
import { prefersReducedMotion } from '@/lib/animations'

// Register GSAP plugins once at module level
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Observer)

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  // Initialize Lenis once
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
    })

    lenisRef.current = lenis

    // Sync Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP's ticker for frame-perfect sync
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Recalculate scroll height on every route change
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return

    // Scroll to top on navigation
    lenis.scrollTo(0, { immediate: true })

    // Wait for new page content to render, then recalculate
    const raf = requestAnimationFrame(() => {
      lenis.resize()
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(raf)
  }, [pathname])

  return <>{children}</>
}
