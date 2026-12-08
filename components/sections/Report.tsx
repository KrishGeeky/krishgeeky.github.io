'use client'

import { Crosshair, Play, RotateCw } from 'lucide-react'
import { bugById, hero, report } from '@/content/site'
import { useBugHunt } from '../bug-hunt/BugHunt'
import { Section } from '../Section'

/**
 * A work sample: the report I would file for the first bug the hunt plants.
 * It is live. The status follows the real bug at the top of the page, and the
 * button puts the bug there so the reader can follow the steps themselves.
 */
export function Report() {
  const { planted, isFixed, plant, hint } = useBugHunt()
  const bug = bugById[report.bug]
  const fixed = planted && isFixed(report.bug)
  const open = planted && !fixed

  const status = open ? 'Open' : fixed ? 'Fixed and retested' : 'Ready to reproduce'
  const tone = open ? 'open' : fixed ? 'fixed' : 'idle'

  return (
    <Section
      id="report"
      nav="testing"
      title="How I report a bug."
      dim="A real one from this page, written so the fix lands on the first pass."
    >
      <article className="card card--flat ticket" data-reveal data-inspect="article.ticket">
        <header>
          <div className="ticket__head">
            <span className="ticket__id">{bug.ticket}</span>
            <span className={`status status--${tone}`}>{status}</span>
            <dl className="ticket__facts">
              <div>
                <dt>Severity</dt>
                <dd>{bug.severity}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>{bug.where}</dd>
              </div>
              <div>
                <dt>Seen on</dt>
                <dd>{report.environment}</dd>
              </div>
            </dl>
          </div>
          <h3 className="ticket__title">{report.title}</h3>
        </header>

        <div className="ticket__body">
          <div>
            <h4 className="ticket__label">Steps to reproduce</h4>
            <ol className="steps">
              {report.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="ticket__label">What happens, and what should</h4>
            <div className="diff">
              <div className="diff__row diff__row--bad">
                <p className="diff__label">Actual</p>
                <p className="diff__text">
                  {hero.taglineStart} <mark>{report.actual.text}</mark>
                </p>
                <p className="diff__note">{report.actual.note}</p>
              </div>
              <div className="diff__row diff__row--good">
                <p className="diff__label">Expected</p>
                <p className="diff__text">
                  {hero.taglineStart} <mark>{hero.taglineEnd}</mark>
                </p>
                <p className="diff__note">{report.expected.note}</p>
              </div>
            </div>
          </div>
        </div>

        <dl className="ticket__notes">
          {report.notes.map((note) => (
            <div key={note.label}>
              <dt className="ticket__label">{note.label}</dt>
              <dd>{note.body}</dd>
            </div>
          ))}
        </dl>

        <div className="ticket__actions">
          {!planted && (
            <button type="button" className="btn btn--primary" onClick={plant}>
              <Play size={18} aria-hidden="true" />
              Reproduce it
            </button>
          )}
          {open && (
            <button type="button" className="btn btn--primary" onClick={() => hint(report.bug)}>
              <Crosshair size={18} aria-hidden="true" />
              Take me to it
            </button>
          )}
          {fixed && (
            <button type="button" className="btn btn--ghost" onClick={plant}>
              <RotateCw size={18} aria-hidden="true" />
              Plant it again
            </button>
          )}
          <p className="ticket__hint">
            {open
              ? 'It’s on the page right now. Click it to fix it.'
              : fixed
                ? 'You fixed it, and the tagline reads correctly again. That’s the retest.'
                : 'This puts the bug on the page, along with four others, and takes you to it.'}
          </p>
        </div>
      </article>
    </Section>
  )
}
