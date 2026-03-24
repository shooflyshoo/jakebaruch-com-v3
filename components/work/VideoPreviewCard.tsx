'use client'

import { useRef, useState, useCallback } from 'react'
import { isTouchDevice } from '@/lib/animations'

interface VideoPreviewCardProps {
  /** Sanity CDN video file URL (for uploaded mp4s) */
  videoFileUrl?: string
  /** Vimeo embed URL — not used for hover preview (cross-origin) */
  videoEmbedUrl?: string
  children: React.ReactNode
}

/**
 * Wraps a card's image container. On desktop hover, fades in a muted
 * looping video preview over the thumbnail. Video src is only set on
 * first hover to avoid loading dozens of videos on page load.
 *
 * Only works with direct video file URLs (Sanity CDN). Vimeo embeds
 * can't be used as inline <video> sources, so those cards keep the
 * standard thumbnail + scale hover.
 */
export default function VideoPreviewCard({
  videoFileUrl,
  children,
}: VideoPreviewCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const touchDevice = useRef<boolean | null>(null)

  // No video file — just render the children (thumbnail) as-is
  if (!videoFileUrl) return <>{children}</>

  const handleEnter = useCallback(() => {
    // Check touch once
    if (touchDevice.current === null) touchDevice.current = isTouchDevice()
    if (touchDevice.current) return

    setActive(true)
    const video = videoRef.current
    if (!video) return
    // Set src lazily on first hover
    if (!video.src) video.src = videoFileUrl!
    video.play().catch(() => {})
  }, [videoFileUrl])

  const handleLeave = useCallback(() => {
    setActive(false)
    const video = videoRef.current
    if (video) {
      video.pause()
      video.currentTime = 0
    }
  }, [])

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
      {/* Video overlay — positioned over the thumbnail container */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        onLoadedData={() => setLoaded(true)}
        className={`pointer-events-none absolute inset-0 h-full w-full rounded-sm object-cover transition-opacity duration-500 ${
          active && loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
