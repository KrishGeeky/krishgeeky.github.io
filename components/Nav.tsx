'use client'

import { Check, Menu, Search, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { navLinks, person } from '@/content/site'
import { openPalette } from '@/lib/palette'
import { useBugHunt } from './bug-hunt/BugHunt'
import { Tracker } from './bug-hunt/Tracker'

/** Works out which section the reader is in, so its link can be marked. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav]'))
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current: string | null = null
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.dataset.nav ?? null
      }
      // A short last section never reaches the line, so treat the page bottom as "in it".
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom && sections.length > 0) current = sections[sections.length - 1].dataset.nav ?? null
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

  return active
}

/** Site navigation: a glass pill that floats over the page. */
export function Nav() {
  const active = useActiveSection()
  const { planted } = useBugHunt()
  const [open, setOpen] = useState(false)
  const shell = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  // The shortcut is written the way this visitor's keyboard labels it.
  const [modifier, setModifier] = useState('⌘')

  useEffect(() => {
    if (!/Mac|iPhone|iPad/i.test(navigator.userAgent)) setModifier('Ctrl')
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!shell.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header ref={shell} className="nav-shell">
      <div className="nav">
        <div className="flex flex-1 items-center">
          <a href="#top" className="nav-brand" aria-label={`${person.name}, back to the top`}>
            <span className="logo-mark" aria-hidden="true">
              <Check size={20} strokeWidth={3.4} />
            </span>
            {/* On a phone the bug counter needs this space while a hunt is on. */}
            <span className={planted ? 'hidden sm:inline' : ''}>{person.name}</span>
          </a>
        </div>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="nav-link" href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          {planted && <Tracker />}
          <button type="button" className="kbd-btn hidden lg:inline-flex" onClick={openPalette}>
            <Search size={16} aria-hidden="true" />
            Search
            <span className="sr-only">sections and actions</span>
            <span className="kbd" aria-hidden="true">
              {modifier === '⌘' ? '⌘K' : 'Ctrl K'}
            </span>
          </button>
          <button type="button" className="icon-btn lg:hidden" onClick={openPalette} aria-label="Search sections and actions">
            <Search size={19} aria-hidden="true" />
          </button>
          {/* While a hunt is on, the bug counter takes this button's place on narrower screens. */}
          <a
            href="#contact"
            className={`btn btn--primary btn--small hidden ${planted ? 'xl:inline-flex' : 'sm:inline-flex'}`}
          >
            Get in touch
          </a>
          <button
            ref={toggle}
            type="button"
            className="icon-btn md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close the menu' : 'Open the menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id={menuId} aria-label="Sections" className="panel pointer-events-auto mx-auto mt-2 max-w-[68rem] md:hidden">
          <ul className="py-2">
            {[...navLinks, { id: 'contact', label: 'Contact' }].map((link) => (
              <li key={link.id}>
                <a
                  className="menu-link"
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
