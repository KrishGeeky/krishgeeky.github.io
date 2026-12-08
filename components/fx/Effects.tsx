'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    __revealFallback?: number
  }
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/**
 * The page-wide motion, set up once:
 *  - sections fade up as they scroll into view,
 *  - a bar along the top shows how far down the page you are,
 *  - the experience timeline fills in as you pass it,
 *  - marked paragraphs light up word by word as you read down them,
 *  - cards get a light that follows the cursor, and so does the background,
 *  - marked buttons lean toward the cursor.
 * All of it is skipped for people who ask their system for less motion.
 */
export function Effects() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // The layout arms a timer that shows everything if this never runs. It ran.
    window.clearTimeout(window.__revealFallback)

    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    /* Scroll reveals */
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    let observer: IntersectionObserver | null = null
    if (reduced || !('IntersectionObserver' in window)) {
      for (const target of targets) target.dataset.in = ''
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            // A data attribute, not a class: React leaves it alone when it re-renders.
            ;(entry.target as HTMLElement).dataset.in = ''
            observer?.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
      )
      for (const target of targets) observer.observe(target)
    }

    /* Scroll-linked pieces. Styles are written straight to each element so the
       rest of the page is not restyled on every frame. */
    const aurora = document.querySelector<HTMLElement>('[data-aurora]')
    const fill = document.querySelector<HTMLElement>('[data-timeline-fill]')
    const rail = fill?.parentElement ?? null
    // With motion turned down these stay fully lit, which is their default.
    const reads = reduced ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-read]'))
    let scrollFrame = 0

    const update = () => {
      scrollFrame = 0
      const viewport = window.innerHeight
      const max = root.scrollHeight - viewport
      const progress = max > 0 ? clamp(window.scrollY / max) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${progress.toFixed(4)})`
      // The glow is strongest behind the hero and settles down as you read on.
      if (aurora) aurora.style.opacity = (1 - Math.min(1, window.scrollY / viewport) * 0.45).toFixed(3)
      if (fill && rail) {
        const rect = rail.getBoundingClientRect()
        const passed = rect.height > 0 ? (viewport * 0.6 - rect.top) / rect.height : 0
        fill.style.transform = `scaleY(${clamp(passed).toFixed(4)})`
      }
      // A paragraph starts lighting up as it enters, and is done by mid-screen.
      for (const read of reads) {
        const rect = read.getBoundingClientRect()
        const seen = (viewport * 0.9 - rect.top) / (rect.height + viewport * 0.36)
        read.style.setProperty('--p', clamp(seen).toFixed(3))
      }
    }

    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    /* Everything that follows the cursor */
    const glow = document.querySelector<HTMLElement>('[data-cursor-glow]')
    let pointerFrame = 0
    let lastMove: PointerEvent | null = null
    let magnet: HTMLElement | null = null
    let glowX = 0
    let glowY = 0
    let glowSet = false

    const release = () => {
      magnet?.style.removeProperty('--tx')
      magnet?.style.removeProperty('--ty')
      magnet = null
    }

    const paint = () => {
      pointerFrame = 0
      if (!lastMove) return
      const { clientX, clientY } = lastMove
      const target = lastMove.target instanceof Element ? lastMove.target : null

      // The pool of light on a card, and on anything else that asks for one.
      const lit = target?.closest<HTMLElement>('.card, [data-spot]')
      if (lit) {
        const rect = lit.getBoundingClientRect()
        lit.style.setProperty('--mx', `${Math.round(clientX - rect.left)}px`)
        lit.style.setProperty('--my', `${Math.round(clientY - rect.top)}px`)
      }

      // Buttons that lean toward the cursor.
      const pull = reduced ? null : (target?.closest<HTMLElement>('[data-magnetic]') ?? null)
      if (pull !== magnet) release()
      if (pull) {
        magnet = pull
        const rect = pull.getBoundingClientRect()
        const dx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
        const dy = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
        pull.style.setProperty('--tx', `${(dx * 7).toFixed(1)}px`)
        pull.style.setProperty('--ty', `${(dy * 5).toFixed(1)}px`)
      }

      // The background light trails a little behind the cursor.
      if (glow) {
        if (!glowSet) {
          glowSet = true
          glowX = clientX
          glowY = clientY
          glow.dataset.on = ''
        }
        glowX += (clientX - glowX) * (reduced ? 1 : 0.14)
        glowY += (clientY - glowY) * (reduced ? 1 : 0.14)
        glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`
        if (Math.abs(clientX - glowX) + Math.abs(clientY - glowY) > 0.6) pointerFrame = requestAnimationFrame(paint)
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      lastMove = event
      if (!pointerFrame) pointerFrame = requestAnimationFrame(paint)
    }

    const onLeave = () => {
      release()
      if (glow) delete glow.dataset.on
      glowSet = false
    }

    if (finePointer) {
      document.addEventListener('pointermove', onMove, { passive: true })
      root.addEventListener('pointerleave', onLeave)
    }

    return () => {
      observer?.disconnect()
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(pointerFrame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={bar} className="progress" aria-hidden="true" />
}
