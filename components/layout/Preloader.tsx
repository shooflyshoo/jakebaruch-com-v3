'use client'

import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import { EASE, prefersReducedMotion } from '@/lib/animations'

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Only show on first visit
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem('preloaded')) return
    setShow(true)
  }, [])

  useEffect(() => {
    if (!show || !containerRef.current) return

    if (prefersReducedMotion()) {
      sessionStorage.setItem('preloaded', '1')
      setShow(false)
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('preloaded', '1')
        setShow(false)
      },
    })

    tl.to(containerRef.current.querySelector('.preloader-text'), {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: EASE.text,
    })
      .to(containerRef.current.querySelector('.preloader-text'), {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: EASE.smooth,
        delay: 0.8,
      })
      .to(containerRef.current, {
        y: '-100%',
        duration: 0.6,
        ease: EASE.smoothInOut,
      })

    return () => {
      tl.kill()
    }
  }, [show])

  if (!show) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-bg-primary"
      aria-hidden="true"
    >
      <p className="preloader-text translate-y-4 font-display text-[length:var(--text-2xl)] text-text-primary opacity-0">
        JB
      </p>
    </div>
  )
}
