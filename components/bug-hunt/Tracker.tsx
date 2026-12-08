'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { bugs } from '@/content/site'
import { canHover, useBugHunt } from './BugHunt'

/** The bug counter in the nav while a hunt is on, and the list of tickets it opens. */
export function Tracker() {
  const { total, fixedCount, isFixed, hint, fixAll, plant, endHunt, inspecting, setInspecting } = useBugHunt()
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  const openCount = total - fixedCount
  const allFixed = openCount === 0

  // The inspector needs a mouse, so its switch is only offered where there is one.
  useEffect(() => setHover(canHover()), [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        className={`issues ${allFixed ? 'issues--clear' : ''}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={`dot ${allFixed ? 'dot--clear' : ''}`} aria-hidden="true" />
        {allFixed ? `All ${total} fixed` : `${openCount} ${openCount === 1 ? 'bug' : 'bugs'} open`}
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Planted bugs"
          className="panel absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(24rem,calc(100vw-2.5rem))] text-[0.9375rem]"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3">
            <p className="font-display text-base font-bold">Planted bugs</p>
            <p className="text-sm text-muted">
              {fixedCount} of {total} fixed
            </p>
          </div>

          <ul>
            {bugs.map((bug) => {
              const fixed = isFixed(bug.id)
              return (
                <li key={bug.id} className="flex items-center gap-3 border-b border-line px-4 py-2">
                  <span className={`dot ${fixed ? 'dot--clear' : ''}`} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-faint">{bug.ticket}</p>
                    <p className={fixed ? '' : 'text-muted'}>{fixed ? bug.title : `Not found yet. Look in: ${bug.where}`}</p>
                  </div>
                  {fixed ? (
                    <span className="text-sm font-semibold text-green">Fixed</span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--ghost btn--small"
                      onClick={() => {
                        setOpen(false)
                        hint(bug.id)
                      }}
                    >
                      Show me
                    </button>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex flex-wrap gap-2 px-4 py-3">
            {allFixed ? (
              <button
                type="button"
                className="btn btn--ghost btn--small"
                onClick={() => {
                  setOpen(false)
                  plant()
                }}
              >
                Plant them again
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn--ghost btn--small"
                  onClick={() => {
                    setOpen(false)
                    fixAll()
                  }}
                >
                  Fix them all for me
                </button>
                {hover && (
                  <button
                    type="button"
                    className="btn btn--ghost btn--small"
                    aria-pressed={inspecting}
                    onClick={() => setInspecting(!inspecting)}
                  >
                    {inspecting ? 'Turn inspector off' : 'Turn inspector on'}
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => {
                setOpen(false)
                endHunt()
              }}
            >
              End the hunt
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
