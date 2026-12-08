'use client'

import { Bug as BugIcon, Crosshair } from 'lucide-react'
import { useBugHunt } from '../bug-hunt/BugHunt'
import { formatDuration } from '../bug-hunt/Toasts'

/**
 * The invitation to the bug hunt. The page is clean until someone presses the
 * button here; then five bugs appear and this panel keeps score.
 */
export function Hunt() {
  const { planted, total, fixedCount, plant, endHunt, hintNext, fixAll, result } = useBugHunt()
  const allFixed = planted && fixedCount === total

  let title = 'Think you can out-test me?'
  let body = `Press the button and I’ll plant ${total} bugs on this page. Find one, click it, and it’s fixed. I’ll time you.`
  if (allFixed) {
    title = result?.kind === 'found' ? `All ${total} fixed in ${formatDuration(result.ms)}.` : `All ${total} fixed.`
    body =
      result?.kind === 'found'
        ? 'That’s the job: find it before a user does.'
        : 'I did the finding for you this time. On a real release, I do it before your users get the chance.'
  } else if (planted) {
    title = `${fixedCount} of ${total} fixed.`
    body = 'They’re spread from the top of the page to the footer. Anything that looks broken is fair game.'
  }

  return (
    <section id="hunt" aria-labelledby="hunt-title" className="section">
      <div className="wrap">
        <div
          className="card card--flat hunt flex flex-col gap-6 md:flex-row md:items-center md:gap-10"
          data-reveal
          data-inspect="div.hunt"
        >
          <span className="tile tile--lg" aria-hidden="true">
            <BugIcon size={30} />
          </span>

          <div className="flex-1">
            <h2 id="hunt-title" className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.05] tracking-tight">
              {title}
            </h2>
            <p className="mt-3 max-w-[52ch] text-lg text-muted">{body}</p>

            {planted && (
              <div className="pips mt-5" aria-hidden="true">
                {Array.from({ length: total }, (_, index) => (
                  <span key={index} className={index < fixedCount ? 'pip pip--fixed' : 'pip'} />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 md:max-w-[19rem] md:justify-end">
            {!planted && (
              <button type="button" className="btn btn--danger" onClick={plant}>
                <BugIcon size={18} aria-hidden="true" />
                Plant the bugs
              </button>
            )}
            {planted && !allFixed && (
              <>
                <button type="button" className="btn btn--primary" onClick={hintNext}>
                  <Crosshair size={18} aria-hidden="true" />
                  Show me one
                </button>
                <button type="button" className="btn btn--ghost" onClick={fixAll}>
                  Fix them all for me
                </button>
              </>
            )}
            {allFixed && (
              <button type="button" className="btn btn--primary" onClick={plant}>
                Plant them again
              </button>
            )}
            {planted && (
              <button type="button" className="btn btn--ghost" onClick={endHunt}>
                End the hunt
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
