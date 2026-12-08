import type { CSSProperties } from 'react'

export type Tone = 'violet' | 'blue' | 'cyan' | 'pink' | 'green' | 'amber' | 'red'

/** Inline CSS custom properties, typed so TSX accepts them in a `style` prop. */
export function vars(values: Record<`--${string}`, string | number>) {
  return values as CSSProperties
}

/** Staggers a scroll reveal or an entrance by `ms`, and optionally tints the element. */
export function look({ delay, tone }: { delay?: number; tone?: Tone }) {
  const values: Record<`--${string}`, string> = {}
  if (delay !== undefined) values['--d'] = `${delay}ms`
  if (tone) values['--tone'] = `var(--${tone})`
  return vars(values)
}
