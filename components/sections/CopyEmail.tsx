'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

type State = 'idle' | 'copied' | 'failed'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      // Clipboard access can be blocked; say so instead of pretending it worked.
      setState('failed')
    }
  }

  return (
    <button type="button" className="btn btn--primary" onClick={copy} data-magnetic>
      {state === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Couldn’t copy. Select it above' : 'Copy email'}
      </span>
    </button>
  )
}
