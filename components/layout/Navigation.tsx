'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { EASE, prefersReducedMotion } from '@/lib/animations'
import MagneticButton from '@/components/shared/MagneticButton'

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const overlayRef = useRef<HTMLDivElement>(null)
  const menuItemsRef = useRef<HTMLAnchorElement[]>([])
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Hide nav on scroll (only when menu is closed)
  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return
      const y = window.scrollY
      setHidden(y > 80 && y > lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  // Animate menu open/close
  useEffect(() => {
    if (!overlayRef.current) return
    const overlay = overlayRef.current
    const items = menuItemsRef.current.filter(Boolean)
    const reduced = prefersReducedMotion()

    if (menuOpen) {
      // Lock scroll
      document.body.style.overflow = 'hidden'
      // Show nav when menu opens
      setHidden(false)

      if (reduced) {
        gsap.set(overlay, { opacity: 1, visibility: 'visible' })
        gsap.set(items, { opacity: 1, y: 0 })
      } else {
        const tl = gsap.timeline()
        tl.set(overlay, { visibility: 'visible' })
          .to(overlay, { opacity: 1, duration: 0.3, ease: 'power2.out' })
          .from(
            items,
            {
              opacity: 0,
              y: 40,
              duration: 0.5,
              stagger: 0.08,
              ease: EASE.smooth,
            },
            '-=0.1',
          )
      }
    } else {
      document.body.style.overflow = ''

      if (reduced) {
        // Clear GSAP inline styles so CSS classes regain control
        gsap.set(overlay, { clearProps: 'all' })
        gsap.set(items, { clearProps: 'all' })
      } else {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => {
            // Clear all GSAP inline styles — lets md:hidden, invisible, opacity-0 work
            gsap.set(overlay, { clearProps: 'all' })
            gsap.set(items, { clearProps: 'all' })
          },
        })
      }
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Focus trap + Escape to close
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
        return
      }
      if (e.key === 'Tab' && menuOpen) {
        const focusable = [
          ...menuItemsRef.current.filter(Boolean),
          hamburgerRef.current,
        ].filter(Boolean) as HTMLElement[]
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [menuOpen],
  )

  // Move focus into menu when it opens
  useEffect(() => {
    if (menuOpen && menuItemsRef.current[0]) {
      const timer = setTimeout(() => menuItemsRef.current[0]?.focus(), 350)
      return () => clearTimeout(timer)
    }
  }, [menuOpen])

  return (
    <>
      {/* Mobile menu overlay — outside header to avoid transform containing block */}
      <div
        ref={overlayRef}
        id="mobile-menu"
        className="invisible fixed inset-0 z-[55] flex flex-col items-center justify-center bg-bg-primary/95 opacity-0 backdrop-blur-sm md:hidden"
        aria-hidden={!menuOpen}
        onKeyDown={onKeyDown}
      >
        <ul className="flex flex-col items-center gap-10" role="list">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.href}>
              <Link
                ref={(el) => {
                  if (el) menuItemsRef.current[i] = el
                }}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-[clamp(2rem,6vw,3.5rem)] tracking-tight text-text-primary transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
        onKeyDown={onKeyDown}
      >
        {/* Gradient scrim — fades to transparent so it never looks like a bar */}
        <div
          className="pointer-events-none absolute inset-0 h-28"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0) 100%)',
          }}
          aria-hidden="true"
        />
        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10"
        >
          <Link
            href="/"
            aria-label="Jake Baruch — Home"
            className="font-display text-lg tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
          >
            JB
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-8 md:flex" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <MagneticButton as="div" className="inline-block" strength={0.3}>
                  <Link
                    href={item.href}
                    className="font-body text-sm uppercase tracking-widest text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </MagneticButton>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            className="relative z-[60] flex h-10 w-10 items-center justify-center md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="flex w-6 flex-col items-end gap-[6px]">
              <span
                className={`block h-[1.5px] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen
                    ? 'w-6 translate-y-[7.5px] rotate-45'
                    : 'w-6'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? 'w-0 opacity-0' : 'w-4'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen
                    ? 'w-6 -translate-y-[7.5px] -rotate-45'
                    : 'w-6'
                }`}
              />
            </div>
          </button>
        </nav>
      </header>
    </>
  )
}
