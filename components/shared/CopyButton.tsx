'use client'

import { useState } from 'react'

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback — clipboard API may not be available
    }
  }

  return (
    <button
      onClick={handleCopy}
      aria-label={copied ? 'Copied to clipboard' : `Copy ${text} to clipboard`}
      className="rounded-full border border-border px-5 py-2 font-body text-[length:var(--text-xs)] uppercase tracking-widest text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary"
    >
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
    </button>
  )
}
