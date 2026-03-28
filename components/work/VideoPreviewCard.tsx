'use client'

import { useRef, useState, useCallback } from 'react'
import { isTouchDevice } from '@/lib/animations'

interface VideoPreviewCardProps {
  /** Sanity CDN video file URL (for uploaded mp4s) */
  videoFileUrl?: string
  /** Vimeo embed URL — not used for hover preview (cross-origin) */
  videoEmbedUrl?: string
  /** Seconds into the video to start hover preview (default: 0) */
  previewStart?: number
  /** Seconds to loop back to previewStart (default: null = play to end then loop) */
  previewEnd?: number
  children: React.ReactNode
}

/**
 * Wraps a card's image container. On desktop hover, fades in a muted
 * looping video preview over the thumbnail. Video src is only set on
 * first hover to avoid loading dozens of videos on page load.
 *
 * Supports segment looping: set previewStart/previewEnd to loop a
 * specific portion of the video on hover.
 */
export default function VideoPreviewCard({
  videoFileUrl,
  previewStart,
  previewEnd,
  children,
}: VideoPreviewCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const touchDevice = useRef<boolean | null>(null)
  const hasSegment = (previewStart != null && previewStart > 0) || previewEnd != null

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
    // Seek to start point if segment looping
    if (previewStart != null && previewStart > 0) {
      video.currentTime = previewStart
    }
    video.play().catch(() => {})
  }, [videoFileUrl, previewStart])

  const handleLeave = useCallback(() => {
    setActive(false)
    const video = videoRef.current
    if (video) {
      video.pause()
      video.currentTime = previewStart ?? 0
    }
  }, [previewStart])

  // Segment loop: when video reaches previewEnd, seek back to previewStart
  const handleTimeUpdate = useCallback(() => {
    if (!hasSegment) return
    const video = videoRef.current
    if (!video) return
    const end = previewEnd ?? video.duration
    if (video.currentTime >= end) {
      video.currentTime = previewStart ?? 0
    }
  }, [hasSegment, previewStart, previewEnd])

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
        loop={!hasSegment}
        playsInline
        preload="none"
        onLoadedData={() => setLoaded(true)}
        onTimeUpdate={hasSegment ? handleTimeUpdate : undefined}
        className={`pointer-events-none absolute inset-0 h-full w-full rounded-sm object-cover transition-opacity duration-500 ${
          active && loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
