'use client'

import { useState } from 'react'

export default function ArchiveToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="archive-content"
        className="flex items-center gap-2 font-body text-[length:var(--text-sm)] uppercase tracking-widest text-text-secondary transition-colors hover:text-text-primary"
      >
        {open ? 'Hide Archive' : 'Show Archive'}
        <span aria-hidden="true" className="text-[length:var(--text-xs)]">
          {open ? '\u2212' : '+'}
        </span>
      </button>
      {open && (
        <div id="archive-content" className="mt-8" role="region" aria-label="Archive projects">
          {children}
        </div>
      )}
    </div>
  )
}
