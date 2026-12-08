'use client'

import { useEffect, useState } from 'react'

const TYPE_MS = 70
const DELETE_MS = 34
const HOLD_MS = 1900

/** Types out one role after another, like someone at a terminal. */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0])

  useEffect(() => {
    // With motion turned down the first role simply stays put.
    if (roles.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let index = 0
    let length = roles[0].length
    let deleting = true
    let timer = 0

    const step = () => {
      if (deleting) {
        length -= 1
        setText(roles[index].slice(0, length))
        if (length === 0) {
          deleting = false
          index = (index + 1) % roles.length
        }
        timer = window.setTimeout(step, length === 0 ? 260 : DELETE_MS)
      } else {
        length += 1
        setText(roles[index].slice(0, length))
        const done = length === roles[index].length
        if (done) deleting = true
        timer = window.setTimeout(step, done ? HOLD_MS : TYPE_MS)
      }
    }

    timer = window.setTimeout(step, HOLD_MS + 900)
    return () => window.clearTimeout(timer)
  }, [roles])

  return (
    <p className="role">
      <span className="pulse-dot" aria-hidden="true" />
      {/* Screen readers get the whole list once, not a letter at a time. */}
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </p>
  )
}
