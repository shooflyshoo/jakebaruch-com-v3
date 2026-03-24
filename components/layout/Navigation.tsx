import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10"
      >
        <Link
          href="/"
          aria-label="Jake Baruch — Home"
          className="font-display text-lg tracking-tight text-text-primary focus-visible:outline-accent"
        >
          JB
        </Link>
        <ul className="flex items-center gap-8" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-body text-sm uppercase tracking-widest text-text-primary transition-colors hover:text-accent"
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
