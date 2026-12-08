import { CalendarDays, Check, MapPin } from 'lucide-react'
import { releases } from '@/content/site'
import { Section } from '../Section'
import { WorkRail } from './WorkRail'

/** Work history, written as release notes: one version per role, newest first. */
export function Work() {
  return (
    <Section id="work" title="Where I’ve worked." dim="Written the way I’d write release notes, newest first.">
      <div className="work">
        <WorkRail items={releases.map(({ version, company, role }) => ({ version, company, role }))} />

        <div className="timeline">
          {/* The line fills in as you scroll past (see Effects). */}
          <div className="timeline__rail" aria-hidden="true">
            <span className="timeline__fill" data-timeline-fill />
          </div>

          <ol>
            {releases.map((release, index) => (
              <li key={release.version} id={`release-${index}`} className="timeline__item" data-release data-reveal>
                <span className="timeline__node" aria-hidden="true" />

                <article className="card" data-inspect="article.release">
                  <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-tight">{release.company}</h3>
                      <p className="mt-1 text-lg text-muted">{release.role}</p>
                    </div>
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="version">v{release.version}</span>
                      {index === 0 && (
                        <span className="pill">
                          <span className="pulse-dot" aria-hidden="true" />
                          Latest
                        </span>
                      )}
                    </p>
                  </header>

                  {(release.period || release.terms) && (
                    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.9375rem] text-faint">
                      {release.period && (
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={16} aria-hidden="true" />
                          {release.period}
                        </span>
                      )}
                      {release.terms && (
                        <span className="inline-flex items-center gap-2">
                          <MapPin size={16} aria-hidden="true" />
                          {release.terms}
                        </span>
                      )}
                    </p>
                  )}

                  <p className="mt-5 max-w-[62ch] text-lg">{release.summary}</p>

                  <ul className="mt-5 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                    {release.changes.map((change) => (
                      <li key={change} className="flex gap-3 text-muted">
                        <Check size={18} className="mt-1 flex-none text-cyan" aria-hidden="true" />
                        {change}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
