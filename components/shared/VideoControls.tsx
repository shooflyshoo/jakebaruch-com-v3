'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { prefersReducedMotion } from '@/lib/animations'

interface VideoControlsProps {
  videoRef: React.RefObject<HTMLVideoElement | null>
  containerRef?: React.RefObject<HTMLElement | null>
}

export default function VideoControls({ videoRef, containerRef }: VideoControlsProps) {
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [visible, setVisible] = useState(false)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = prefersReducedMotion()
  }, [])

  // Sync state from video element events
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onVolumeChange = () => setMuted(video.muted)

    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('volumechange', onVolumeChange)

    // Sync initial state
    setPlaying(!video.paused)
    setMuted(video.muted)

    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('volumechange', onVolumeChange)
    }
  }, [videoRef])

  const resetHideTimer = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setVisible(false), 3000)
  }, [])

  const show = useCallback(() => {
    setVisible(true)
    resetHideTimer()
  }, [resetHideTimer])

  // Desktop: mousemove/mouseleave on container
  // Mobile: tap toggles
  useEffect(() => {
    const container = containerRef?.current || videoRef.current?.parentElement
    if (!container) return

    const canHover = window.matchMedia('(hover: hover)').matches

    if (canHover) {
      const onMove = () => show()
      const onLeave = () => {
        if (hideTimer.current) clearTimeout(hideTimer.current)
        setVisible(false)
      }
      container.addEventListener('mousemove', onMove)
      container.addEventListener('mouseleave', onLeave)
      return () => {
        container.removeEventListener('mousemove', onMove)
        container.removeEventListener('mouseleave', onLeave)
      }
    } else {
      // Touch: tap toggles
      const onTap = (e: Event) => {
        // Don't toggle if tapping a button
        if ((e.target as HTMLElement).closest('button')) return
        setVisible((v) => {
          if (!v) {
            resetHideTimer()
            return true
          }
          if (hideTimer.current) clearTimeout(hideTimer.current)
          return false
        })
      }
      container.addEventListener('click', onTap)
      return () => container.removeEventListener('click', onTap)
    }
  }, [videoRef, containerRef, show, resetHideTimer])

  // Keyboard focus shows controls
  const onFocus = useCallback(() => show(), [show])

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
    } else {
      video.pause()
    }
    resetHideTimer()
  }, [videoRef, resetHideTimer])

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    resetHideTimer()
  }, [videoRef, resetHideTimer])

  const toggleFullscreen = useCallback(() => {
    const target = containerRef?.current || videoRef.current?.parentElement
    const video = videoRef.current
    if (!target && !video) return

    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else if (target?.requestFullscreen) {
      target.requestFullscreen()
    } else if (video && 'webkitEnterFullScreen' in video) {
      // iOS fallback
      ;(video as HTMLVideoElement & { webkitEnterFullScreen: () => void }).webkitEnterFullScreen()
    }
    resetHideTimer()
  }, [videoRef, containerRef, resetHideTimer])

  return (
    <div
      role="toolbar"
      aria-label="Video controls"
      onFocus={onFocus}
      className={`absolute inset-x-0 bottom-0 z-10 flex items-end justify-center pb-4 ${
        reduced.current ? '' : 'transition-opacity duration-300'
      } ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      style={{
        background: 'linear-gradient(transparent, rgba(0,0,0,0.4))',
        height: '80px',
      }}
    >
      <div className="flex items-center gap-5">
        {/* Play / Pause */}
        <button
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          className="text-white/85 hover:text-white transition-opacity"
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Mute / Unmute */}
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="text-white/85 hover:text-white transition-opacity"
        >
          {muted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>

        {/* Fullscreen */}
        <button
          onClick={toggleFullscreen}
          aria-label="Fullscreen"
          className="text-white/85 hover:text-white transition-opacity"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
