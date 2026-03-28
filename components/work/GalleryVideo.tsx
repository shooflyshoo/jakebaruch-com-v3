'use client'

import { useRef, useState, useCallback } from 'react'
import VideoControls from '@/components/shared/VideoControls'

interface GalleryVideoProps {
  src: string
  caption?: string
  poster?: string
}

/**
 * Smart gallery video player:
 * - Short videos (≤30s, like Flash banner loops): autoplay muted + loop
 * - Longer videos (like AlwaysProud shorts): paused at poster, muted
 * All videos get custom fade-on-idle controls.
 */
export default function GalleryVideo({ src, caption, poster }: GalleryVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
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
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-sm bg-bg-elevated shadow-md shadow-black/20"
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={handleMetadata}
          className="w-full h-auto"
        />
        <VideoControls videoRef={videoRef} containerRef={containerRef} />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center font-body text-[length:var(--text-xs)] text-text-tertiary">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
