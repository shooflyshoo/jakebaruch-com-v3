export const EASE = {
  smooth: 'power3.out',
  smoothInOut: 'power3.inOut',
  bounce: 'back.out(1.4)',
  text: 'power4.out',
  expo: 'expo.out',
} as const

export const DURATION = {
  fast: 0.4,
  normal: 0.8,
  slow: 1.2,
  pageTransition: 0.55,
} as const

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}
