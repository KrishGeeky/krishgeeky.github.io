'use client'

import { useEffect, useRef, useState } from 'react'
import { useBugHunt } from './BugHunt'

type Sides = { top: number; right: number; bottom: number; left: number }

type Target = {
  label: string
  width: number
  height: number
  /** The element's border box, in viewport coordinates. */
  box: { top: number; left: number; width: number; height: number }
  margin: Sides
  padding: Sides
  hasIssue: boolean
}

const TIP_GAP = 8
const TIP_HEIGHT = 64

function sides(style: CSSStyleDeclaration, property: 'margin' | 'padding'): Sides {
  // Negative margins pull an element over its neighbors; there is no band to draw for them.
  const read = (side: string) => Math.max(0, parseFloat(style.getPropertyValue(`${property}-${side}`)) || 0)
  return { top: read('top'), right: read('right'), bottom: read('bottom'), left: read('left') }
}

function measure(element: HTMLElement): Target {
  const rect = element.getBoundingClientRect()
  const style = getComputedStyle(element)
  return {
    label: element.dataset.inspect ?? element.tagName.toLowerCase(),
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    box: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
    margin: sides(style, 'margin'),
    padding: sides(style, 'padding'),
    hasIssue: element.matches('button[data-bug]'),
  }
}

/** Splits `li.skill` into its tag and the rest, so each can take its own color. */
function splitLabel(label: string) {
  const at = label.search(/[.#]/)
  return at === -1 ? [label, ''] : [label.slice(0, at), label.slice(at)]
}

/**
 * A working copy of the DevTools element highlighter. While it is on, hovering
 * a marked element draws its real margin, padding and content boxes and names
 * it in a tooltip. Planted bugs report an issue.
 */
export function Inspector() {
  const { inspecting, fixedCount } = useBugHunt()
  const [target, setTarget] = useState<Target | null>(null)
  const element = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!inspecting) {
      element.current = null
      setTarget(null)
      return
    }

    let frame = 0
    const remeasure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const current = element.current
        setTarget(current && current.isConnected ? measure(current) : null)
      })
    }

    const onOver = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const hit = (event.target as Element | null)?.closest<HTMLElement>('[data-inspect]') ?? null
      if (hit === element.current) return
      element.current = hit
      remeasure()
    }

    const onLeave = () => {
      element.current = null
      remeasure()
    }

    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', remeasure, { passive: true })
    window.addEventListener('resize', remeasure)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', remeasure)
      window.removeEventListener('resize', remeasure)
    }
  }, [inspecting])

  // Fixing a bug swaps the hovered button for other content; drop the stale highlight.
  useEffect(() => {
    element.current = null
    setTarget(null)
  }, [fixedCount])

  if (!inspecting || !target) return null

  const { box, margin, padding } = target
  const outerTop = box.top - margin.top
  const outerBottom = box.top + box.height + margin.bottom
  const below = outerBottom + TIP_GAP + TIP_HEIGHT < window.innerHeight
  const tipLeft = Math.max(8, Math.min(box.left - margin.left, window.innerWidth - 280))
  const [tag, rest] = splitLabel(target.label)

  return (
    <div aria-hidden="true">
      <div
        className="insp insp--margin"
        style={{
          top: outerTop,
          left: box.left - margin.left,
          width: box.width + margin.left + margin.right,
          height: box.height + margin.top + margin.bottom,
          borderWidth: `${margin.top}px ${margin.right}px ${margin.bottom}px ${margin.left}px`,
        }}
      />
      <div
        className="insp insp--box"
        style={{
          top: box.top,
          left: box.left,
          width: box.width,
          height: box.height,
          borderWidth: `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px`,
        }}
      />
      <div
        className={`insp-tip tip ${below ? '' : 'tip--above'}`}
        style={
          below
            ? { top: outerBottom + TIP_GAP, left: tipLeft }
            : { top: outerTop - TIP_GAP, left: tipLeft, transform: 'translateY(-100%)' }
        }
      >
        <div className="tip__head">
          <span className="tip__sel">
            <span className="tip__tag">{tag}</span>
            <span className="tip__cls">{rest}</span>
          </span>
          <span className="tip__dim">
            {target.width} × {target.height}
          </span>
        </div>
        {target.hasIssue && <div className="tip__issue">1 issue. Click to fix it.</div>}
      </div>
    </div>
  )
}
