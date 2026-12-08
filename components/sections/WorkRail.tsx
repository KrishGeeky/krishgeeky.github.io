'use client'

import { useEffect, useState } from 'react'
import { vars } from '@/lib/style'

type Item = { version: string; company: string; role: string }

/**
 * Beside the experience list on wide screens: the version of the role being
 * read rolls into place like a counter, and the list under it jumps to any
 * role. It follows the page as it scrolls, and marks the card it is on.
 */
export function WorkRail({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-release]'))
    let frame = 0
    let marked = -1

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.45
      let current = 0
      cards.forEach((card, index) => {
        if (card.getBoundingClientRect().top <= line) current = index
      })
      if (current === marked) return
      marked = current
      cards.forEach((card, index) => card.toggleAttribute('data-active', index === current))
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const companies = new Set(items.map((item) => item.company)).size

  return (
    <aside className="rail" data-reveal>
      <div className="rail__reel" aria-hidden="true">
        <div className="rail__strip" style={vars({ '--active': active })}>
          {items.map((item) => {
            const [number, tag] = item.version.split(' ')
            return (
              <p key={item.version} className="rail__version">
                v{number}
                {tag && <span className="rail__tag">{tag}</span>}
              </p>
            )
          })}
        </div>
      </div>

      {/* A new key replays the entrance each time the role changes. */}
      <p key={active} className="rail__company" aria-hidden="true">
        {items[active].company}
      </p>

      <nav aria-label="Jump to a role">
        <ol className="rail__list">
          {items.map((item, index) => (
            <li key={item.version}>
              <a className="rail__link" href={`#release-${index}`} aria-current={index === active ? 'true' : undefined}>
                {item.company}
                <span className="rail__role">{item.role}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <p className="rail__count">
        {items.length} roles at {companies} companies
      </p>
    </aside>
  )
}
