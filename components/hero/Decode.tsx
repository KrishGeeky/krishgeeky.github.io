'use client'

import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'abcdefghkmnoprstuvxyz0123456789#%&?!<>/'
const STEP_MS = 45 // how often the noise changes
const LETTER_MS = 135 // how long each letter takes to settle
const LEAD_MS = 270 // all noise, before the first letter settles

/**
 * Text that starts as noise and settles into place one letter at a time, the
 * way a decoder prints. It plays once on load and again when the cursor comes
 * back to it. The real text is what the server sends, so nothing depends on
 * the effect, and with motion turned down it never runs.
 *
 * It runs off the clock, not a count of frames: in a tab that is not being
 * shown it does nothing, and the text is simply right when you get there.
 *
 * It is hidden from screen readers; put the plain text next to it.
 */
export function Decode({ text, delay = 0 }: { text: string; delay?: number }) {
  const [shown, setShown] = useState(text)
  const replay = useRef<() => void>(() => {})

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const play = (wait = 0) => {
      cancelAnimationFrame(frame)
      const started = performance.now() + wait
      let lastStep = -1

      const tick = (now: number) => {
        const elapsed = now - started
        const settled = Math.floor((elapsed - LEAD_MS) / LETTER_MS)
        if (settled >= text.length) {
          setShown(text)
          return
        }
        frame = requestAnimationFrame(tick)
        const step = Math.floor(elapsed / STEP_MS)
        if (elapsed < 0 || step === lastStep) return
        lastStep = step

        let next = ''
        for (let i = 0; i < text.length; i += 1) {
          const letter = text[i]
          if (i < settled || letter === ' ') {
            next += letter
            continue
          }
          const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          next += letter === letter.toUpperCase() ? glyph.toUpperCase() : glyph
        }
        setShown(next)
      }

      frame = requestAnimationFrame(tick)
    }

    replay.current = () => play()
    play(delay)
    return () => cancelAnimationFrame(frame)
  }, [text, delay])

  return (
    <span aria-hidden="true" onPointerEnter={(event) => event.pointerType === 'mouse' && replay.current()}>
      {shown}
    </span>
  )
}
