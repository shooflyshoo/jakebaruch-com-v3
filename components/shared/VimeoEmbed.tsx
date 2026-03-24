'use client'

import { useState, useCallback } from 'react'

interface VimeoEmbedProps {
  src: string
  title: string
}

/**
 * Wraps a Vimeo iframe with a transparent overlay that prevents the
 * iframe from capturing scroll wheel events (which breaks Lenis smooth
 * scroll). The overlay is removed on click so the user can interact
 * with the player controls.
 */
export default function VimeoEmbed({ src, title }: VimeoEmbedProps) {
  const [active, setActive] = useState(false)

  const handleActivate = useCallback(() => {
    setActive(true)
  }, [])

  return (
    <>
      <iframe
        src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
        allowFullScreen
        frameBorder="0"
        className="absolute inset-0 h-full w-full border-0"
      />
      {/* Transparent overlay — passes scroll to Lenis, removed on click */}
      {!active && (
        <div
          onClick={handleActivate}
          onTouchStart={handleActivate}
          className="absolute inset-0 z-10 cursor-pointer"
          aria-label={`Play ${title}`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleActivate() }}
        />
      )}
    </>
  )
}
