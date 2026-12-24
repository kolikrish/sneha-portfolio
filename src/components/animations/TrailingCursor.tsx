import { useEffect, useRef } from 'react'
import '@/components/animations/TrailingCursor.scss'

const TRAIL_COUNT = 6

type CursorTone = 'light' | 'photo' | 'purple'

function detectCursorTone(target: EventTarget | null): {
  tone: CursorTone
  interactive: boolean
  hidden: boolean
} {
  if (!(target instanceof Element)) {
    return { tone: 'light', interactive: false, hidden: false }
  }

  const hidden = Boolean(target.closest('[data-cursor-hide="true"]'))
  const toneEl = target.closest<HTMLElement>('[data-cursor-tone]')
  const interactiveEl = target.closest<HTMLElement>('[data-cursor-interactive]')
  const rawTone = toneEl?.dataset.cursorTone

  if (rawTone === 'purple' || rawTone === 'photo' || rawTone === 'light') {
    return { tone: rawTone, interactive: Boolean(interactiveEl), hidden }
  }

  if (target.closest('.hero-photo')) {
    return { tone: 'photo', interactive: false, hidden }
  }

  return { tone: 'light', interactive: Boolean(interactiveEl), hidden }
}

export function TrailingCursor() {
  const layerRef = useRef<HTMLDivElement>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!finePointer.matches) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('has-tc')

    let pointerX = -100
    let pointerY = -100
    let ballX = -100
    let ballY = -100
    let visible = false
    let rafId = 0
    let lastTime = performance.now()

    const trailPositions = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))

    const applyTone = (tone: CursorTone, interactive: boolean) => {
      const ball = ballRef.current
      if (ball) {
        ball.dataset.tone = tone
        ball.dataset.interactive = interactive ? 'true' : 'false'
      }
      for (const dot of trailRefs.current) {
        if (dot) dot.dataset.tone = tone
      }
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      pointerX = event.clientX
      pointerY = event.clientY

      if (!visible) {
        visible = true
        ballX = pointerX
        ballY = pointerY
        for (const p of trailPositions) {
          p.x = pointerX
          p.y = pointerY
        }
        layerRef.current?.classList.add('is-visible')
      }

      const { tone, interactive, hidden } = detectCursorTone(event.target)
      layerRef.current?.classList.toggle('is-hidden', hidden)
      applyTone(tone, interactive)
    }

    const handleLeave = () => {
      visible = false
      layerRef.current?.classList.remove('is-visible')
    }

    const handleDown = () => {
      if (ballRef.current) ballRef.current.dataset.pressed = 'true'
    }

    const handleUp = () => {
      if (ballRef.current) ballRef.current.dataset.pressed = 'false'
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      if (visible) {
        // Exponential frame-rate independent smoothing
        const leadAlpha = reducedMotion ? 1 : 1 - Math.exp(-26 * dt)
        ballX += (pointerX - ballX) * leadAlpha
        ballY += (pointerY - ballY) * leadAlpha

        if (ballRef.current) {
          ballRef.current.style.transform = `translate3d(${ballX}px, ${ballY}px, 0)`
        }

        if (!reducedMotion) {
          const trailAlpha = 1 - Math.exp(-30 * dt)
          let prevX = ballX
          let prevY = ballY
          for (let i = 0; i < TRAIL_COUNT; i++) {
            const p = trailPositions[i]
            p.x += (prevX - p.x) * trailAlpha
            p.y += (prevY - p.y) * trailAlpha
            const dot = trailRefs.current[i]
            if (dot) {
              dot.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
            }
            prevX = p.x
            prevY = p.y
          }
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    window.addEventListener('pointerup', handleUp, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    window.addEventListener('blur', handleLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      root.classList.remove('has-tc')
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
      window.removeEventListener('blur', handleLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={layerRef} className="tc-layer" aria-hidden="true">
      {Array.from({ length: TRAIL_COUNT }, (_, idx) => {
        const size = Math.max(4, 13 - idx * 1.45)
        const opacity = Math.max(0.12, 0.56 - idx * 0.075)
        return (
          <div
            key={idx}
            ref={(el) => {
              trailRefs.current[idx] = el
            }}
            className="tc-trail__dot"
            data-tone="light"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              marginLeft: `${-size / 2}px`,
              marginTop: `${-size / 2}px`,
              opacity,
            }}
          />
        )
      })}
      <div
        ref={ballRef}
        className="tc-ball"
        data-tone="light"
        data-interactive="false"
        data-pressed="false"
      />
    </div>
  )
}
