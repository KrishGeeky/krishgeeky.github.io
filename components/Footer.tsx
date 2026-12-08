'use client'

import { ArrowUp } from 'lucide-react'
import { person } from '@/content/site'
import { Bug } from './bug-hunt/Bug'
import { useBugHunt } from './bug-hunt/BugHunt'

export function Footer() {
  const { planted, fixedCount, total } = useBugHunt()
  const bugsLeft = planted && fixedCount < total

  return (
    <footer className="footer">
      {/* The name in outline. It fills with colour under the cursor. */}
      <p className="wordmark" aria-hidden="true" data-spot>
        <span className="wordmark__outline">{person.name}</span>
        <span className="wordmark__fill">{person.name}</span>
      </p>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-[0.9375rem] text-muted">
        <p>
          © <Bug id="epoch" className="year" broken="1970" repaired={String(new Date().getFullYear())} /> {person.name}
        </p>
        <p>{bugsLeft ? 'Built with Next.js, and five bugs on purpose.' : 'Built with Next.js.'}</p>
        <a href="#top" className="inline-flex min-h-[2.75rem] items-center gap-2 transition-colors hover:text-ink">
          Back to top
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
