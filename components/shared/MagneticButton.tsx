'use client'

import { useRef, useCallback } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { EASE, DURATION, prefersReducedMotion, isTouchDevice } from '@/lib/animations'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  as?: 'button' | 'a' | 'div'
  href?: string
  target?: string
  rel?: string
  'aria-label'?: string
  onClick?: () => void
  /** Strength of the magnetic pull (0-1). Default 0.3 */
  strength?: number
}

export default function MagneticButton({
  children,
  className = '',
  as: Tag = 'button',
  href,
  target,
  rel,
  'aria-label': ariaLabel,
  onClick,
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null)
  const isTouch = useRef(false)

  useGSAP(() => {
    isTouch.current = isTouchDevice()
  }, { dependencies: [] })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (prefersReducedMotion() || isTouch.current || !ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(ref.current, {
        x: x * strength,
        y: y * strength,
        scale: 1.05,
        duration: DURATION.fast,
        ease: EASE.smooth,
      })
    },
    [strength],
  )

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: DURATION.fast,
      ease: EASE.bounce,
    })
  }, [])

  const props = {
    ref: ref as React.Ref<HTMLElement>,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    'aria-label': ariaLabel,
    ...(Tag === 'a' ? { href, target, rel } : {}),
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Tag {...(props as any)}>{children}</Tag>
}
