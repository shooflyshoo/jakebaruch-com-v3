'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { EASE, DURATION, prefersReducedMotion } from '@/lib/animations'

interface SplitTextRevealProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  splitType?: 'chars' | 'lines'
  /** If true, animates on mount. If false, animates on scroll into view. */
  immediate?: boolean
  stagger?: number
  className?: string
  delay?: number
}

export default function SplitTextReveal({
  children,
  as: Tag = 'p',
  splitType = 'lines',
  immediate = false,
  stagger,
  className = '',
  delay = 0,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const textRef = useRef<any>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !textRef.current) return

      const split = SplitText.create(textRef.current, {
        type: splitType,
        linesClass: 'split-line',
        charsClass: 'split-char',
      })

      const targets = splitType === 'chars' ? split.chars : split.lines

      // Wrap each line/char in an overflow-hidden container for the clip effect
      targets.forEach((el) => {
        const wrapper = document.createElement('div')
        wrapper.style.overflow = 'hidden'
        wrapper.style.display = splitType === 'chars' ? 'inline-block' : 'block'
        el.parentNode!.insertBefore(wrapper, el)
        wrapper.appendChild(el)
      })

      const defaultStagger = splitType === 'chars' ? 0.03 : 0.1

      if (immediate) {
        gsap.from(targets, {
          opacity: 0,
          y: '100%',
          duration: DURATION.slow,
          stagger: stagger ?? defaultStagger,
          ease: EASE.text,
          delay,
        })
      } else {
        gsap.from(targets, {
          opacity: 0,
          y: '100%',
          duration: DURATION.normal,
          stagger: stagger ?? defaultStagger,
          ease: EASE.text,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        })
      }

      return () => {
        split.revert()
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <div ref={containerRef}>
      <Tag ref={textRef} className={className}>
        {children}
      </Tag>
    </div>
  )
}
