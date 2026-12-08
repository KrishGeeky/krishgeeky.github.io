'use client'

/**
 * A script that runs while the browser is still parsing the page, before the
 * first paint. On the client it is given a type the browser will not run, so
 * React does not execute it a second time.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
