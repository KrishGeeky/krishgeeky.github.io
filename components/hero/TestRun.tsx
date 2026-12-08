'use client'

import { CircleCheck, RotateCw, Smartphone, Sparkles } from 'lucide-react'
import { useRef, useState, type PointerEvent } from 'react'
import { heroRun } from '@/content/site'
import { vars } from '@/lib/style'

/**
 * The test run beside the name. Each suite shows RUN, then flips to PASS.
 * The timing is all CSS, so with motion turned down (or no JavaScript) it
 * simply shows the finished run. Pressing "Run again" replays it.
 */
export function TestRun() {
  const [run, setRun] = useState(0)
  const tilt = useRef<HTMLDivElement>(null)

  // The window leans a little toward the cursor.
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !tilt.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    tilt.current.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
    tilt.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
  }

  const onLeave = () => {
    tilt.current?.style.setProperty('--ry', '0deg')
    tilt.current?.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="scene" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="scene__glow" aria-hidden="true" />

      <div ref={tilt} className="tilt">
        {/* Two sheets of glass set back behind the window. They show its depth when it leans. */}
        <span className="sheet sheet--b" aria-hidden="true" />
        <span className="sheet sheet--a" aria-hidden="true" />

        <div className="ring">
          <div className="terminal" data-inspect="div.terminal">
            <div className="terminal__bar">
              <span className="terminal__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="terminal__title">release-checks</span>
              <button type="button" className="terminal__rerun" onClick={() => setRun((count) => count + 1)}>
                <RotateCw size={15} aria-hidden="true" />
                Run again
              </button>
            </div>

            {/* A new key restarts every animation in the run. */}
            <div
              key={run}
              className="terminal__body"
              style={vars({ '--start': run === 0 ? '1200ms' : '250ms', '--count': heroRun.length })}
            >
              <p className="run-cmd">
                <span className="text-cyan">$</span> run release-checks
              </p>

              <ul className="mt-2">
                {heroRun.map((line, index) => (
                  <li key={line.suite} className="run-line" style={vars({ '--i': index })}>
                    <span className="run-badge">
                      <span className="badge badge--run" aria-hidden="true">
                        RUN
                      </span>
                      <span className="badge badge--pass">PASS</span>
                    </span>
                    <span className="font-semibold">{line.suite}</span>
                    <span className="run-detail">{line.detail}</span>
                  </li>
                ))}
              </ul>

              <div className="run-progress" aria-hidden="true">
                <span />
              </div>

              <p className="run-summary">
                <CircleCheck size={18} aria-hidden="true" />
                {heroRun.length} suites passed. Ready to ship.
              </p>
            </div>
          </div>
        </div>

        <p className="floater floater--a">
          <Smartphone size={16} aria-hidden="true" />
          <span>Android, iOS, web</span>
        </p>
        <p className="floater floater--b">
          <Sparkles size={16} aria-hidden="true" />
          <span>AI in the loop</span>
        </p>
      </div>
    </div>
  )
}
