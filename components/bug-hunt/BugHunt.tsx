'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { bugs, type BugId } from '@/content/site'

type ToastContent = { kind: 'fixed'; bugId: BugId } | { kind: 'info'; text: string }
export type Toast = ToastContent & { key: number }

/** How the hunt ended: every bug found by hand, or fixed with the shortcut. */
export type Result = { kind: 'found'; ms: number } | { kind: 'skipped' }

type BugHunt = {
  total: number
  fixedCount: number
  /** False until the visitor asks for the bugs. Until then the page is clean. */
  planted: boolean
  isFixed: (id: BugId) => boolean
  /** True while a bug is on the page and not fixed yet. */
  isOpen: (id: BugId) => boolean
  fix: (id: BugId) => void
  fixAll: () => void
  /** Puts all five bugs on the page and starts the clock. */
  plant: () => void
  /** Takes the bugs away again. */
  endHunt: () => void
  /** True while the hover inspector is switched on. */
  inspecting: boolean
  setInspecting: (on: boolean) => void
  /** The bug currently being pointed out, if any. */
  hinted: BugId | null
  hint: (id: BugId) => void
  hintNext: () => void
  toasts: Toast[]
  dismissToast: (key: number) => void
  result: Result | null
  resultOpen: boolean
  closeResult: () => void
}

const BugHuntContext = createContext<BugHunt | null>(null)

export function useBugHunt() {
  const value = useContext(BugHuntContext)
  if (!value) throw new Error('useBugHunt must be used inside <BugHuntProvider>')
  return value
}

export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function BugHuntProvider({ children }: { children: ReactNode }) {
  const [planted, setPlanted] = useState(false)
  const [fixed, setFixed] = useState<ReadonlySet<BugId>>(() => new Set())
  const [inspecting, setInspecting] = useState(false)
  const [hinted, setHinted] = useState<BugId | null>(null)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [result, setResult] = useState<Result | null>(null)
  const [resultOpen, setResultOpen] = useState(false)

  // Mirrors of state that event handlers read without waiting for a render.
  const fixedRef = useRef(fixed)
  const startedAt = useRef<number | null>(null)
  const toastKey = useRef(0)
  const hintTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (hintTimer.current !== null) window.clearTimeout(hintTimer.current)
    }
  }, [])

  const pushToast = useCallback((toast: ToastContent) => {
    toastKey.current += 1
    const next: Toast = { ...toast, key: toastKey.current }
    // Keep the stack short so it never covers the page.
    setToasts((current) => [...current.slice(-2), next])
  }, [])

  const dismissToast = useCallback((key: number) => {
    setToasts((current) => current.filter((toast) => toast.key !== key))
  }, [])

  const clear = useCallback(() => {
    const none = new Set<BugId>()
    fixedRef.current = none
    setFixed(none)
    setHinted(null)
    setToasts([])
    setResult(null)
    setResultOpen(false)
  }, [])

  const plant = useCallback(() => {
    clear()
    setPlanted(true)
    startedAt.current = Date.now()
    const hover = canHover()
    setInspecting(hover)
    pushToast({
      kind: 'info',
      text: hover
        ? 'Five bugs planted. The inspector is on: hover around, and click anything that looks broken.'
        : 'Five bugs planted. Tap anything that looks broken.',
    })
    // The first bug is at the top, and it shows what the others look like.
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [clear, pushToast])

  const endHunt = useCallback(() => {
    clear()
    setPlanted(false)
    setInspecting(false)
  }, [clear])

  const fix = useCallback(
    (id: BugId) => {
      if (fixedRef.current.has(id)) return
      const next = new Set(fixedRef.current).add(id)
      fixedRef.current = next
      setFixed(next)
      setHinted((current) => (current === id ? null : current))

      if (next.size === bugs.length) {
        setToasts([])
        setInspecting(false)
        setResult({ kind: 'found', ms: Date.now() - (startedAt.current ?? Date.now()) })
        setResultOpen(true)
      } else {
        pushToast({ kind: 'fixed', bugId: id })
      }
    },
    [pushToast],
  )

  const fixAll = useCallback(() => {
    const all = new Set(bugs.map((bug) => bug.id))
    fixedRef.current = all
    setFixed(all)
    setHinted(null)
    setToasts([])
    setInspecting(false)
    setResult({ kind: 'skipped' })
    setResultOpen(true)
  }, [])

  const hint = useCallback((id: BugId) => {
    const target = document.querySelector<HTMLElement>(`[data-bug="${id}"]`)
    if (!target) return
    target.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    setHinted(id)
    if (hintTimer.current !== null) window.clearTimeout(hintTimer.current)
    hintTimer.current = window.setTimeout(() => setHinted(null), 3200)
  }, [])

  const hintNext = useCallback(() => {
    const next = bugs.find((bug) => !fixedRef.current.has(bug.id))
    if (next) hint(next.id)
  }, [hint])

  const closeResult = useCallback(() => setResultOpen(false), [])

  const value = useMemo<BugHunt>(
    () => ({
      total: bugs.length,
      fixedCount: fixed.size,
      planted,
      isFixed: (id) => fixed.has(id),
      isOpen: (id) => planted && !fixed.has(id),
      fix,
      fixAll,
      plant,
      endHunt,
      inspecting,
      setInspecting,
      hinted,
      hint,
      hintNext,
      toasts,
      dismissToast,
      result,
      resultOpen,
      closeResult,
    }),
    [
      fixed,
      planted,
      fix,
      fixAll,
      plant,
      endHunt,
      inspecting,
      hinted,
      hint,
      hintNext,
      toasts,
      dismissToast,
      result,
      resultOpen,
      closeResult,
    ],
  )

  return <BugHuntContext.Provider value={value}>{children}</BugHuntContext.Provider>
}
