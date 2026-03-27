'use client'

import { useRef, useState, useCallback } from 'react'

interface GalleryVideoProps {
  src: string
  caption?: string
  poster?: string
}

/**
 * Smart gallery video player:
 * - Short videos (≤30s, like Flash banner loops): autoplay muted + loop
 * - Longer videos (like AlwaysProud shorts): click-to-play with controls
 * Detects duration on metadata load.
 */
export default function GalleryVideo({ src, caption, poster }: GalleryVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isShort, setIsShort] = useState<boolean | null>(null)

  const handleMetadata = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const short = video.duration <= 30
    setIsShort(short)
    if (short) {
      video.muted = true
      video.loop = true
      video.play().catch(() => {})
    }
  }, [])

  return (
    <figure className={isShort === false ? '' : 'mx-auto'}>
      <div className="relative overflow-hidden rounded-sm bg-bg-elevated shadow-md shadow-black/20">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={isShort === false}
          playsInline
          preload="metadata"
          onLoadedMetadata={handleMetadata}
          className="w-full h-auto"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
