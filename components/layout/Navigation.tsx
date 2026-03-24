'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      // Hide when scrolling down past 80px, show when scrolling up
      setHidden(y > 80 && y > lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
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
        <ul className="flex items-center gap-8" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-body text-sm uppercase tracking-widest text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
