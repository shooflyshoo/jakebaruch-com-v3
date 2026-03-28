'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion, isTouchDevice } from '@/lib/animations'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return

    setVisible(true)

    const dot = dotRef.current
    const ring = ringRef.current
    const text = textRef.current
    if (!dot || !ring || !text) return

    // quickTo for performant mouse tracking
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.3, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.3, ease: 'power3.out' })

    let firstMove = true
    const handleMouseMove = (e: MouseEvent) => {
      if (firstMove) {
        gsap.set([dot, ring], { opacity: 1 })
        firstMove = false
      }
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
    }

    const handleMouseEnterLink = () => {
      gsap.to(ring, { scale: 1.8, opacity: 0.5, duration: 0.3 })
      gsap.to(dot, { scale: 0.5, duration: 0.3 })
    }

    const handleMouseLeaveLink = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 })
      gsap.to(dot, { scale: 1, duration: 0.3 })
    }

    const handleMouseEnterProject = () => {
      gsap.to(ring, { scale: 2.5, opacity: 0.4, duration: 0.3 })
      gsap.to(dot, { scale: 0, duration: 0.3 })
      gsap.to(text, { opacity: 1, duration: 0.2 })
    }

    const handleMouseLeaveProject = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 })
      gsap.to(dot, { scale: 1, duration: 0.3 })
      gsap.to(text, { opacity: 0, duration: 0.2 })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Track bound elements to prevent duplicate listeners
    const boundLinks = new WeakSet<Element>()
    const boundProjects = new WeakSet<Element>()

    function bindHovers() {
      document.querySelectorAll('a, button').forEach((el) => {
        if (boundLinks.has(el)) return
        boundLinks.add(el)
        el.addEventListener('mouseenter', handleMouseEnterLink)
        el.addEventListener('mouseleave', handleMouseLeaveLink)
      })
      document.querySelectorAll('[data-cursor="project"]').forEach((el) => {
        if (boundProjects.has(el)) return
        boundProjects.add(el)
        el.addEventListener('mouseenter', handleMouseEnterProject)
        el.addEventListener('mouseleave', handleMouseLeaveProject)
      })
    }

    bindHovers()
    const observer = new MutationObserver(() => bindHovers())
    observer.observe(document.body, { childList: true, subtree: true })

    // Hide native cursor globally
    document.documentElement.style.cursor = 'none'
    const style = document.createElement('style')
    style.textContent = 'a, button, [role="button"] { cursor: none !important; }'
    document.head.appendChild(style)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      observer.disconnect()
      document.documentElement.style.cursor = ''
      style.remove()
    }
  }, [])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-accent opacity-0"
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="absolute -top-5 -left-5 flex h-10 w-10 items-center justify-center rounded-full border border-accent/60 opacity-0"
      >
        <span
          ref={textRef}
          className="font-body text-[10px] uppercase tracking-wider text-accent opacity-0"
        >
          View
        </span>
      </div>
    </div>
  )
}
