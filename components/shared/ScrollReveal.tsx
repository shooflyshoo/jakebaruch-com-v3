'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay between direct children (in seconds) */
  stagger?: number
  /** y offset to animate from */
  y?: number
  delay?: number
}

export default function ScrollReveal({
  children,
  className = '',
  stagger = 0.1,
  y = 60,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return

      const targets = ref.current.children.length > 1
        ? Array.from(ref.current.children)
        : ref.current

      gsap.from(targets, {
        opacity: 0,
        y,
        duration: DURATION.normal,
        stagger,
        ease: EASE.smooth,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { scope: ref, dependencies: [] },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
