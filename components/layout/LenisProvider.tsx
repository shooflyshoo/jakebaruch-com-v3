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

    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    // Watch for content height changes (images loading, dynamic content)
    // so Lenis always knows the true scrollable distance
    let lastHeight = 0
    const resizeObserver = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight
      if (height !== lastHeight) {
        lastHeight = height
        lenis.resize()
        ScrollTrigger.refresh()
      }
    })
    resizeObserver.observe(document.body)

    return () => {
      resizeObserver.disconnect()
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Scroll to top + recalculate on route change
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return

    lenis.scrollTo(0, { immediate: true })

    // Multiple recalculations to catch deferred image loads
    const t1 = requestAnimationFrame(() => {
      lenis.resize()
      ScrollTrigger.refresh()
    })
    const t2 = setTimeout(() => {
      lenis.resize()
      ScrollTrigger.refresh()
    }, 500)
    const t3 = setTimeout(() => {
      lenis.resize()
      ScrollTrigger.refresh()
    }, 1500)

    return () => {
      cancelAnimationFrame(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [pathname])

  return <>{children}</>
}
