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
      className="relative flex h-svh flex-col items-center justify-center px-6"
    >
      <h1 className="font-display text-[length:var(--text-hero)] leading-[0.95] tracking-tight text-text-primary text-center">
        Jake Baruch
      </h1>
      <p className="hero-subtitle mt-4 font-body text-[length:var(--text-xl)] tracking-wide text-text-secondary text-center">
        Creative Producer
      </p>
      {/* Scroll indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="h-10 w-[1px] bg-text-tertiary" />
      </div>
    </section>
  )
}
