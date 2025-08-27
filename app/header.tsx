'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { TextEffect } from '@/components/ui/text-effect'

const HEADSHOT_SRC = '/headshot.jpg'

/**
 * Hook to detect if the user prefers reduced motion
 * (based on OS accessibility settings).
 *
 * @returns {boolean} - true if the user prefers reduced motion
 */
function usePrefersReducedMotion() {
  const [prefers, setPrefers] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setPrefers(mq.matches)
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])
  return prefers
}

/**
 * Hook to determine if a DOM element is visible in the viewport.
 *
 * @param opts {IntersectionObserverInit} - optional config for IntersectionObserver
 * @returns {{ ref: React.RefObject<T>, inView: boolean }}
 */
function useInViewport<T extends Element>(opts?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true)
        io.disconnect() // fire once
      }
    }, { rootMargin: '96px', ...opts })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [opts])

  return { ref, inView }
}

/**
 * Memoized profile headshot image.
 * Using React.memo avoids re-renders unless props change.
 *
 * @returns {JSX.Element}
 */
const Headshot = React.memo(function Headshot() {
  return (
    <Image
      src={HEADSHOT_SRC}
      alt="Noah Lindley"
      width={120}
      height={120}
      priority
      sizes="(max-width: 640px) 80px, 120px"
      className="rounded-full object-cover"
    />
  )
})

/**
 * Site header component.
 * Shows a profile headshot, name link, and animated subtitle.
 * Animation respects user reduced-motion settings and only
 * plays when the text is in the viewport.
 *
 * @returns {JSX.Element}
 */
export function Header() {
  const prefersReduced = usePrefersReducedMotion()
  const { ref: textRef, inView } = useInViewport<HTMLParagraphElement>()
  const shouldAnimate = useMemo(() => inView && !prefersReduced, [inView, prefersReduced])

  return (
    <header className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Headshot />

        <div className="flex flex-col">
          <Link href="/" className="font-medium text-black dark:text-white">
            Noah Lindley
          </Link>

          {shouldAnimate ? (
            <TextEffect
              as="p"
              preset="fade"
              per="char"
              className="text-zinc-600 dark:text-zinc-500"
              delay={0.5}
            >
              Software Developer
            </TextEffect>
          ) : (
            <p ref={textRef} className="text-zinc-600 dark:text-zinc-500">
              Software Developer
            </p>
          )}
        </div>
      </div>
    </header>
  )
}

