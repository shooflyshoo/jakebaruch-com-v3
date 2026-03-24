import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Gradient scrim for contrast over full-bleed hero media */}
      <div
        className="pointer-events-none absolute inset-0 h-24"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0) 100%)',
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
          className="font-display text-lg tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
        >
          JB
        </Link>
        <ul className="flex items-center gap-8" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-body text-sm uppercase tracking-widest text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] transition-colors hover:text-accent"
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
