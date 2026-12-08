'use client'

import { AppWindow, Bot, Globe, RotateCw, Smartphone, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { suites } from '@/content/site'
import { look, vars, type Tone } from '@/lib/style'
import { Bug } from '../bug-hunt/Bug'
import { useBugHunt } from '../bug-hunt/BugHunt'

/** The one check that misbehaves while its bug is planted. */
const FLAKY = { platform: 'WebView', check: 'Bridge testing' }

/** Mirrors the timing in the stylesheet, for the bar that sums the run up. */
const START_MS = 420
const STEP_MS = 260
const STAGGER_MS = 90

const totalChecks = suites.reduce((sum, suite) => sum + suite.checks.length, 0)
const perSuite = suites[0]?.checks.length ?? 1

const platformLook: Record<string, { icon: LucideIcon; tone: Tone }> = {
  iOS: { icon: Smartphone, tone: 'violet' },
  Android: { icon: Bot, tone: 'green' },
  Web: { icon: Globe, tone: 'blue' },
  WebView: { icon: AppWindow, tone: 'cyan' },
}

function Mark({ kind }: { kind: 'pass' | 'fail' }) {
  return kind === 'pass' ? (
    <svg viewBox="0 0 16 16" className="mark-pass" fill="none" aria-hidden="true">
      <path
        d="M3 8.5l3.2 3.2L13 4.8"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" className="mark-fail" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

/**
 * The test report, and it runs. When it scrolls into view the four suites
 * start side by side, the way parallel workers do: each check waits its turn,
 * gets its tick, and the suite flips from RUN to PASS. "Run again" replays it.
 *
 * The timing is all CSS. Without JavaScript, or with motion turned down, the
 * finished report is simply there.
 */
export function TestBoard() {
  const { isOpen } = useBugHunt()
  const flaky = isOpen('flaky')
  const [run, setRun] = useState(0)

  return (
    <>
      <div className="card card--flat" data-reveal data-inspect="div.run-summary">
        {/* A new key restarts every animation in the run. */}
        <div key={run}>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-tight">
              {totalChecks} checks across {suites.length} platforms.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {flaky ? (
                <p className="text-lg font-semibold text-amber">{totalChecks - 1} passed, 1 flaky</p>
              ) : (
                <p className="text-lg font-semibold text-green">
                  {/* The number counts up on screen; this is the result as plain text. */}
                  <span className="sr-only">All {totalChecks} passed</span>
                  <span aria-hidden="true">
                    <span className="tally" style={vars({ '--to': totalChecks })} /> of {totalChecks} passed
                  </span>
                </p>
              )}
              <button type="button" className="btn btn--ghost btn--small" onClick={() => setRun((count) => count + 1)}>
                <RotateCw size={16} aria-hidden="true" />
                Run again
              </button>
            </div>
          </div>

          {/* One segment per check. The sentence above says the same thing in words. */}
          <div className="runbar mt-6" aria-hidden="true">
            {Array.from({ length: totalChecks }, (_, index) => {
              const at = Math.floor(index / perSuite) * STAGGER_MS + START_MS + (index % perSuite) * STEP_MS
              return (
                <span
                  key={index}
                  className={flaky && index === totalChecks - 1 ? 'runbar__seg runbar__seg--flaky' : 'runbar__seg'}
                  style={vars({ '--at': `${at}ms` })}
                />
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {suites.map((suite, index) => {
          const { icon: Icon, tone } = platformLook[suite.platform] ?? { icon: Globe, tone: 'violet' as Tone }
          const suiteFlaky = flaky && suite.platform === FLAKY.platform
          return (
            <article
              key={suite.platform}
              className="card"
              style={look({ delay: index * STAGGER_MS, tone })}
              data-reveal
              data-inspect="article.suite"
            >
              <div key={run} className="suite" style={vars({ '--checks': suite.checks.length })}>
                <div className="flex items-center justify-between gap-3">
                  <span className="tile" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  {suiteFlaky ? (
                    <span className="badge badge--flaky">FLAKY</span>
                  ) : (
                    <span className="run-badge">
                      <span className="badge badge--run" aria-hidden="true">
                        RUN
                      </span>
                      <span className="badge badge--pass">PASS</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-[1.75rem] font-bold leading-tight tracking-tight">{suite.platform}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{suite.note}</p>

                <ul className="mt-4 border-t border-line pt-3">
                  {suite.checks.map((check, checkIndex) => {
                    const isFlaky = suite.platform === FLAKY.platform && check === FLAKY.check
                    const passing = (
                      <>
                        <span className="check__mark">
                          <Mark kind="pass" />
                        </span>
                        {check}
                      </>
                    )
                    return (
                      <li key={check} style={vars({ '--c': checkIndex })}>
                        {isFlaky ? (
                          <Bug
                            id="flaky"
                            className="check"
                            broken={
                              <>
                                <span className="check__mark">
                                  <Mark kind="pass" />
                                  <Mark kind="fail" />
                                </span>
                                {check}
                                <span className="text-sm font-semibold text-amber">flaky</span>
                              </>
                            }
                            repaired={passing}
                          />
                        ) : (
                          <span className="check" data-inspect="li.check">
                            {passing}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
