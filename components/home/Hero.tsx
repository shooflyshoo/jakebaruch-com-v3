'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return

      const heading = containerRef.current.querySelector('h1')
      const subtitle = containerRef.current.querySelector('.hero-subtitle')
      const proofLine = containerRef.current.querySelector('.hero-proof')
      const indicator = containerRef.current.querySelector('.scroll-indicator')
      if (!heading) return

      const split = SplitText.create(heading, { type: 'chars' })

      // Wrap chars in overflow hidden
      split.chars.forEach((char) => {
        const wrapper = document.createElement('span')
        wrapper.style.overflow = 'hidden'
        wrapper.style.display = 'inline-block'
        char.parentNode!.insertBefore(wrapper, char)
        wrapper.appendChild(char)
      })

      const tl = gsap.timeline({ delay: 1.8 }) // wait for preloader

      tl.from(split.chars, {
        opacity: 0,
        y: '100%',
        duration: DURATION.slow,
        stagger: 0.03,
        ease: EASE.text,
      })

      if (subtitle) {
        tl.from(
          subtitle,
          { opacity: 0, y: 30, duration: DURATION.normal, ease: EASE.smooth },
          '-=0.4',
        )
      }

      if (proofLine) {
        tl.from(
          proofLine,
          { opacity: 0, y: 20, duration: DURATION.normal, ease: EASE.smooth },
          '-=0.4',
        )
      }

      if (indicator) {
        tl.from(
          indicator,
          { opacity: 0, duration: DURATION.normal, ease: EASE.smooth },
          '-=0.2',
        )
      }

      return () => {
        split.revert()
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[70svh] flex-col items-center justify-center px-6 py-24"
    >
      {/* Subtle radial gradient for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(26,26,26,0.6) 0%, transparent 100%)',
        }}
      />
      <h1 className="font-display text-[length:var(--text-hero)] leading-[0.95] tracking-tight text-text-primary text-center">
        Jake Baruch
      </h1>
      <p className="hero-subtitle mt-4 font-body text-[length:var(--text-xl)] tracking-wide text-text-secondary text-center">
        Senior Creative Producer for launches, films, and brand systems.
      </p>
      <p className="hero-proof mt-6 font-body text-[length:var(--text-xs)] uppercase tracking-[0.2em] text-text-tertiary text-center">
        OpenAI / Apple / Twitter / Chime / Yahoo
      </p>
      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-body text-[10px] uppercase tracking-[0.25em] text-text-tertiary">
          Scroll
        </span>
        <div className="h-10 w-[1px] overflow-hidden">
          <div className="h-full w-full animate-scroll-line bg-text-tertiary" />
        </div>
      </div>
    </section>
  )
}
