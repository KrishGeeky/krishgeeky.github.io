'use client'

import {
  ArrowUp,
  Briefcase,
  Bug as BugIcon,
  ClipboardList,
  Copy,
  CornerDownLeft,
  Download,
  FlaskConical,
  Layers,
  Mail,
  Search,
  Send,
  Sparkles,
  Target,
  User,
} from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from 'react'
import { cv, person } from '@/content/site'
import { PALETTE_EVENT } from '@/lib/palette'
import { useBugHunt } from './bug-hunt/BugHunt'
import { GitHubIcon, LinkedInIcon } from './icons'

type Command = {
  id: string
  group: 'Go to' | 'Do' | 'Elsewhere'
  label: string
  /** Extra words that should also find this command. */
  also?: string
  icon: ComponentType<{ size?: number }>
  /** Return 'stay' to keep the menu open (it closes itself a moment later). */
  run: () => void | 'stay'
}

const GROUPS: Command['group'][] = ['Go to', 'Do', 'Elsewhere']

/** How well `text` answers `query`: lower is better, -1 is no match. */
function score(text: string, query: string) {
  if (text.startsWith(query)) return 0
  const at = text.indexOf(query)
  if (at >= 0) return text[at - 1] === ' ' ? 1 : 2
  // Letters in order, with gaps: "exp" finds "experience", so does "xprnc".
  let from = 0
  for (const letter of query) {
    from = text.indexOf(letter, from)
    if (from < 0) return -1
    from += 1
  }
  return 3
}

/**
 * The command menu: Cmd or Ctrl + K (or /) opens it, and from there every
 * section and action on the page is a few keystrokes away. It follows the
 * combobox pattern, so it is fully usable from the keyboard and announces
 * itself properly to screen readers.
 */
export function CommandPalette() {
  const { planted, plant, endHunt } = useBugHunt()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [note, setNote] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  // Set when a command moves the reader somewhere, so focus is not pulled back.
  const moved = useRef(false)
  const isOpen = useRef(false)
  const listId = useId()

  const show = useCallback(() => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    moved.current = false
    setQuery('')
    setActive(0)
    setNote('')
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const commands = useMemo<Command[]>(() => {
    const goTo = (id: string) => () => {
      const target = document.getElementById(id)
      if (!target) return
      moved.current = true
      target.scrollIntoView({ block: 'start' })
      // Keyboard and screen-reader users carry on from the section they asked for.
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`)
    }

    const leave = (url: string) => () => {
      window.open(url, '_blank', 'noopener,noreferrer')
    }

    return [
      { id: 'about', group: 'Go to', label: 'About', also: 'me who bio', icon: User, run: goTo('about') },
      { id: 'work', group: 'Go to', label: 'Experience', also: 'work jobs career history', icon: Briefcase, run: goTo('work') },
      { id: 'testing', group: 'Go to', label: 'Testing', also: 'qa platforms checks', icon: FlaskConical, run: goTo('testing') },
      { id: 'report', group: 'Go to', label: 'A sample bug report', also: 'ticket example work sample write', icon: ClipboardList, run: goTo('report') },
      { id: 'ai', group: 'Go to', label: 'How I use AI', also: 'artificial intelligence', icon: Sparkles, run: goTo('ai') },
      { id: 'skills', group: 'Go to', label: 'Skills', also: 'stack tools tech', icon: Layers, run: goTo('skills') },
      { id: 'approach', group: 'Go to', label: 'How I work', also: 'habits principles approach', icon: Target, run: goTo('approach') },
      { id: 'contact', group: 'Go to', label: 'Contact', also: 'hire reach talk', icon: Mail, run: goTo('contact') },
      { id: 'top', group: 'Go to', label: 'Back to the top', also: 'home start', icon: ArrowUp, run: goTo('top') },
      {
        id: 'copy',
        group: 'Do',
        label: 'Copy my email address',
        also: 'mail clipboard contact',
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(person.email).then(
            () => setNote('Email address copied.'),
            () => setNote('Couldn’t copy. The address is in the Contact section.'),
          )
          window.setTimeout(close, 1100)
          return 'stay'
        },
      },
      {
        id: 'email',
        group: 'Do',
        label: 'Write me an email',
        also: 'mail message contact hire',
        icon: Send,
        run: () => {
          window.location.href = `mailto:${person.email}`
        },
      },
      {
        id: 'cv',
        group: 'Do',
        label: 'Download my CV',
        also: 'resume pdf hire recruiter',
        icon: Download,
        run: () => {
          const link = document.createElement('a')
          link.href = cv.file
          link.download = ''
          link.click()
        },
      },
      planted
        ? { id: 'hunt', group: 'Do', label: 'End the bug hunt', also: 'bugs game stop', icon: BugIcon, run: endHunt }
        : {
            id: 'hunt',
            group: 'Do',
            label: 'Start the bug hunt',
            also: 'bugs game play plant',
            icon: BugIcon,
            run: () => {
              moved.current = true
              plant()
            },
          },
      { id: 'github', group: 'Elsewhere', label: 'GitHub', also: 'code repos source', icon: GitHubIcon, run: leave(person.github) },
      { id: 'linkedin', group: 'Elsewhere', label: 'LinkedIn', also: 'profile posts', icon: LinkedInIcon, run: leave(person.linkedin) },
    ]
  }, [planted, plant, endHunt, close])

  const results = useMemo(() => {
    const wanted = query.trim().toLowerCase()
    if (!wanted) return commands
    return commands
      .map((command) => {
        const onLabel = score(command.label.toLowerCase(), wanted)
        const onAlso = command.also ? score(command.also, wanted) : -1
        // A hit on the label always beats a hit on the extra words.
        const rank = onLabel >= 0 ? onLabel : onAlso >= 0 ? onAlso + 4 : -1
        return { command, rank }
      })
      .filter((entry) => entry.rank >= 0)
      .sort((a, b) => a.rank - b.rank)
      .map((entry) => entry.command)
  }, [commands, query])

  // What is on screen, in the order it is on screen: grouped, then listed.
  const ordered = useMemo(
    () => GROUPS.flatMap((group) => results.filter((command) => command.group === group)),
    [results],
  )
  const current = ordered[Math.min(active, ordered.length - 1)]

  /* Opening it: the shortcut, a slash, or the button in the navigation. */
  useEffect(() => {
    isOpen.current = open
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (isOpen.current) close()
        else show()
        return
      }
      if (event.key !== '/' || isOpen.current || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      const typing =
        target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      if (typing) return
      event.preventDefault()
      show()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener(PALETTE_EVENT, show)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener(PALETTE_EVENT, show)
    }
  }, [show, close])

  /* While it is open the page behind stays put, and closing hands focus back. */
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const scrollbar = window.innerWidth - root.clientWidth
    root.style.overflowY = 'hidden'
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`
    return () => {
      root.style.overflowY = ''
      root.style.paddingRight = ''
      if (!moved.current && opener.current?.isConnected) opener.current.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (!open || !current) return
    document.getElementById(`${listId}-${current.id}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, current, listId])

  if (!open) return null

  const run = (command: Command) => {
    if (command.run() !== 'stay') close()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = ordered.length - 1
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActive((index) => (index >= last ? 0 : index + 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActive((index) => (index <= 0 ? last : index - 1))
        break
      case 'Home':
        event.preventDefault()
        setActive(0)
        break
      case 'End':
        event.preventDefault()
        setActive(Math.max(0, last))
        break
      case 'Enter':
        event.preventDefault()
        if (current) run(current)
        break
      case 'Escape':
        event.preventDefault()
        close()
        break
      case 'Tab': {
        // Focus stays inside the menu: Tab moves between the box and its close button.
        const stops = Array.from(box.current?.querySelectorAll<HTMLElement>('input, button') ?? [])
        if (stops.length === 0) break
        event.preventDefault()
        const at = stops.indexOf(document.activeElement as HTMLElement)
        const next = (at + (event.shiftKey ? -1 : 1) + stops.length) % stops.length
        stops[next].focus()
        break
      }
    }
  }

  return (
    <div
      className="palette"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div ref={box} className="palette__box" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onKeyDown}>
        <div className="palette__search">
          <Search size={20} aria-hidden="true" />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={current ? `${listId}-${current.id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search sections and actions"
            placeholder="Where to? Try “skills” or “email”"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
          />
          <button type="button" className="kbd palette__esc" onClick={close} aria-label="Close the command menu">
            esc
          </button>
        </div>

        <div id={listId} role="listbox" aria-label="Sections and actions" className="palette__list">
          {GROUPS.map((group) => {
            const items = ordered.filter((command) => command.group === group)
            if (items.length === 0) return null
            const groupId = `${listId}-group-${group.replace(/\s+/g, '-')}`
            return (
              <div key={group} role="group" aria-labelledby={groupId}>
                <p id={groupId} className="palette__group">
                  {group}
                </p>
                {items.map((command) => {
                  const Icon = command.icon
                  const selected = command === current
                  return (
                    <div
                      key={command.id}
                      id={`${listId}-${command.id}`}
                      role="option"
                      aria-selected={selected}
                      className="palette__item"
                      onPointerMove={() => setActive(ordered.indexOf(command))}
                      onClick={() => run(command)}
                    >
                      <span className="palette__icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      {command.label}
                      <CornerDownLeft size={16} className="palette__enter" aria-hidden="true" />
                    </div>
                  )
                })}
              </div>
            )
          })}

          {ordered.length === 0 && (
            <p className="palette__empty">Nothing matches “{query.trim()}”. Try “skills” or “email”.</p>
          )}
        </div>

        <p className="palette__foot" aria-hidden="true">
          <span>
            <span className="kbd">↑</span> <span className="kbd">↓</span> to move
          </span>
          <span>
            <span className="kbd">↵</span> to go
          </span>
          <span className="palette__note">{note}</span>
        </p>

        <p className="sr-only" role="status">
          {note || (ordered.length === 1 ? '1 result' : `${ordered.length} results`)}
        </p>
      </div>
    </div>
  )
}
