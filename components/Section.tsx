import type { ReactNode } from 'react'

type Props = {
  id: string
  /** Which navigation link lights up while this section is on screen. Defaults to `id`. */
  nav?: string
  title: string
  /** A second sentence in the heading, set quieter than the first. */
  dim?: string
  children: ReactNode
}

export function Section({ id, nav, title, dim, children }: Props) {
  return (
    <section id={id} data-nav={nav ?? id} aria-labelledby={`${id}-title`} className="section">
      <div className="wrap">
        <h2 id={`${id}-title`} className="section-title" data-reveal data-inspect="h2.section-title">
          {title}
          {dim && <span className="section-title__dim"> {dim}</span>}
        </h2>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  )
}
