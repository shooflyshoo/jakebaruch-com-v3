'use client'

import { useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { prefersReducedMotion, isTouchDevice } from '@/lib/animations'

interface ParallaxImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  priority?: boolean
  className?: string
  /** Parallax intensity: mobile gets halved automatically */
  intensity?: number
}

export default function ParallaxImage({
  src,
  alt,
  width,
  height,
  fill = true,
  sizes = '100vw',
  priority = false,
  className = '',
  intensity = 30,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !wrapperRef.current || !imageRef.current) return

      const factor = isTouchDevice() ? intensity * 0.5 : intensity

      gsap.fromTo(
        imageRef.current,
        { y: factor },
        {
          y: -factor * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 0.5,
          },
        },
      )
    },
    { scope: wrapperRef, dependencies: [] },
  )

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      {fill ? (
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover scale-[1.15]"
        />
      ) : (
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="object-cover scale-[1.15] w-full h-auto"
        />
      )}
    </div>
  )
}
