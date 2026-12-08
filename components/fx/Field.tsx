'use client'

import { useEffect, useRef } from 'react'

const GAP = 34 // space between dots
const REACH = 200 // how far the cursor's light reaches
const PUSH = 9 // how far a lit dot moves away from what lit it
const WAVE_SPEED = 0.62 // pixels per millisecond
const WAVE_WIDTH = 84
const WAVE_LIFE = 1500 // milliseconds

type Wave = { x: number; y: number; born: number }

/**
 * The dotted backdrop. Dots near the cursor light up and lean away from it,
 * a click or tap sends a ring of light across them, and near the top of the
 * page a ring goes out by itself now and then.
 *
 * It only draws while something is lit: left alone it costs nothing. With
 * motion turned down it is drawn once and never moves.
 */
export function Field() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let left = 0
    // Per dot: how lit it is, and how far it has been pushed.
    let energy = new Float32Array(0)
    let shiftX = new Float32Array(0)
    let shiftY = new Float32Array(0)
    let frame = 0
    let pointer: { x: number; y: number } | null = null
    let waves: Wave[] = []

    const draw = (now: number) => {
      frame = 0
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.13)'

      const lit: number[] = []
      let alive = false

      for (let row = 0; row < rows; row += 1) {
        const y = GAP / 2 + row * GAP
        for (let col = 0; col < cols; col += 1) {
          const x = left + col * GAP
          const index = row * cols + col

          let target = 0
          let awayX = 0
          let awayY = 0

          if (pointer) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            const distance = Math.hypot(dx, dy)
            if (distance < REACH) {
              const near = 1 - distance / REACH
              target = near * near
              if (distance > 0.001) {
                awayX = dx / distance
                awayY = dy / distance
              }
            }
          }

          for (const wave of waves) {
            const age = now - wave.born
            const dx = x - wave.x
            const dy = y - wave.y
            const distance = Math.hypot(dx, dy)
            const band = 1 - Math.abs(distance - age * WAVE_SPEED) / WAVE_WIDTH
            if (band <= 0) continue
            const strength = band * (1 - age / WAVE_LIFE)
            if (strength > target) {
              target = strength
              if (distance > 0.001) {
                awayX = dx / distance
                awayY = dy / distance
              }
            }
          }

          // Quick to light up, slow to fade, so the cursor leaves a trail.
          let level = energy[index]
          level += (target - level) * (target > level ? 0.3 : 0.07)
          if (level < 0.004) level = 0
          energy[index] = level
          shiftX[index] += (awayX * target * PUSH - shiftX[index]) * 0.18
          shiftY[index] += (awayY * target * PUSH - shiftY[index]) * 0.18

          if (level === 0) {
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5)
          } else {
            alive = true
            lit.push(x + shiftX[index], y + shiftY[index], level)
          }
        }
      }

      // Lit dots go from violet to cyan as they brighten.
      for (let i = 0; i < lit.length; i += 3) {
        const level = lit[i + 2]
        ctx.fillStyle = `hsla(${262 - level * 74}, 95%, ${70 + level * 8}%, ${0.13 + level * 0.87})`
        ctx.beginPath()
        ctx.arc(lit[i], lit[i + 1], 0.75 + level * 1.9, 0, Math.PI * 2)
        ctx.fill()
      }

      waves = waves.filter((wave) => now - wave.born < WAVE_LIFE)
      if (alive || waves.length > 0) frame = requestAnimationFrame(draw)
    }

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      cols = Math.floor(width / GAP) + 1
      rows = Math.ceil(height / GAP)
      left = (width - (cols - 1) * GAP) / 2
      energy = new Float32Array(cols * rows)
      shiftX = new Float32Array(cols * rows)
      shiftY = new Float32Array(cols * rows)
      wake()
    }

    resize()
    window.addEventListener('resize', resize)
    if (reduced) return () => window.removeEventListener('resize', resize)

    const ripple = (x: number, y: number) => {
      // A few at once is plenty; more just costs frames.
      waves = [...waves.slice(-3), { x, y, born: performance.now() }]
      wake()
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer = { x: event.clientX, y: event.clientY }
      wake()
    }

    const onLeave = () => {
      pointer = null
      wake()
    }

    const onDown = (event: PointerEvent) => ripple(event.clientX, event.clientY)

    // The page breathes a little while you are still at the top of it.
    const ambient = window.setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight * 0.6) return
      ripple(width * (0.15 + Math.random() * 0.7), height * (0.15 + Math.random() * 0.45))
    }, 5200)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.clearInterval(ambient)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="aurora__field" />
}
