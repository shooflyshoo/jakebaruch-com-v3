'use client'

import { useRef } from 'react'
import VideoControls from '@/components/shared/VideoControls'

interface HeroUploadedVideoProps {
  src: string
  title: string
}

export default function HeroUploadedVideo({ src, title }: HeroUploadedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={title}
        className="h-full w-full object-cover"
      />
      <VideoControls videoRef={videoRef} containerRef={containerRef} />
    </div>
  )
}
