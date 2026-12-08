'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { bugById, type BugId } from '@/content/site'
import { useBugHunt } from './BugHunt'

type Props = {
  id: BugId
  /** What the visitor sees while the bug is open. */
  broken: ReactNode
  /** What it is when nothing is wrong: before the hunt, and once it is fixed. */
  repaired: ReactNode
  className?: string
}

/**
 * A place on the page where a bug can be planted. Until the visitor starts a
 * hunt it is ordinary content. While its bug is open it is a button, so it
 * works with a mouse, a finger or the keyboard, and it tells screen readers
 * what it is. Once fixed it turns back into plain content.
 */
export function Bug({ id, broken, repaired, className = '' }: Props) {
  const { planted, isFixed, fix, hinted } = useBugHunt()
  const info = bugById[id]
  const fixed = isFixed(id)
  const repairedRef = useRef<HTMLSpanElement>(null)
  const fixedHere = useRef(false)

  // The button disappears when the bug is fixed. Hand keyboard focus to
  // what replaced it, so focus is never dropped back to the top of the page.
  useEffect(() => {
    if (fixed && fixedHere.current) {
      fixedHere.current = false
      repairedRef.current?.focus({ preventScroll: true })
    }
  }, [fixed])

  if (!planted) {
    return (
      <span data-inspect={info.selector} className={className}>
        {repaired}
      </span>
    )
  }

  if (fixed) {
    return (
      <span ref={repairedRef} tabIndex={-1} data-bug={id} data-inspect={info.selector} className={`bug-fixed ${className}`}>
        {repaired}
      </span>
    )
  }

  return (
    <button
      type="button"
      data-bug={id}
      data-inspect={info.selector}
      className={`bug bug--${id} ${hinted === id ? 'is-hinted' : ''} ${className}`}
      aria-label={`Planted bug: ${info.title}. Press to fix it.`}
      onClick={() => {
        fixedHere.current = true
        fix(id)
      }}
    >
      {broken}
    </button>
  )
}
