'use client'

import { useEffect } from 'react'
import { bugById, person } from '@/content/site'
import { useBugHunt, type Result, type Toast } from './BugHunt'

const TOAST_MS = 6500

export function formatDuration(ms: number) {
  const seconds = Math.max(1, Math.round(ms / 1000))
  if (seconds < 60) return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return rest === 0 ? `${minutes} min` : `${minutes} min ${rest} s`
}

function ToastCard({ toast }: { toast: Toast }) {
  const { dismissToast } = useBugHunt()

  useEffect(() => {
    const timer = window.setTimeout(() => dismissToast(toast.key), TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [toast.key, dismissToast])

  if (toast.kind === 'info') {
    return <div className="toast px-4 py-3.5 text-[0.9375rem]">{toast.text}</div>
  }

  const bug = bugById[toast.bugId]
  return (
    <div className="toast toast--fixed px-4 py-3.5 text-[0.9375rem]">
      <p className="flex items-baseline justify-between gap-4">
        <span className="font-semibold text-green">{bug.ticket} fixed</span>
        <span className="text-sm text-muted">Severity: {bug.severity.toLowerCase()}</span>
      </p>
      <p className="mt-1 font-semibold">{bug.title}</p>
      <p className="mt-0.5 text-muted">{bug.detail}</p>
    </div>
  )
}

function ResultCard({ result }: { result: Result }) {
  const { total, plant, closeResult } = useBugHunt()
  const found = result.kind === 'found'

  return (
    <div className="toast toast--result p-5">
      <p className="font-display text-[1.75rem] font-bold leading-tight tracking-tight">
        {found ? `All ${total} fixed in ${formatDuration(result.ms)}.` : `All ${total} fixed.`}
      </p>
      <p className="mt-2 text-[0.9375rem] text-muted">
        {found
          ? 'That’s the job: find it before a user does. Want that on your next release?'
          : 'I did the finding for you this time. On a real release, I do it before your users get the chance.'}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className="btn btn--primary btn--small" href={`mailto:${person.email}`}>
          Email me
        </a>
        <button type="button" className="btn btn--ghost btn--small" onClick={plant}>
          Plant them again
        </button>
        <button type="button" className="btn btn--ghost btn--small" onClick={closeResult}>
          Close
        </button>
      </div>
    </div>
  )
}

/** Bug reports and the end-of-hunt message, announced to screen readers as they appear. */
export function Toasts() {
  const { toasts, result, resultOpen } = useBugHunt()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[65] flex flex-col items-end gap-2 sm:left-auto sm:w-[25rem]"
    >
      {toasts.map((toast) => (
        <div key={toast.key} className="pointer-events-auto w-full">
          <ToastCard toast={toast} />
        </div>
      ))}
      {result && resultOpen && (
        <div className="pointer-events-auto w-full">
          <ResultCard result={result} />
        </div>
      )}
    </div>
  )
}
