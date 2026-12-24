import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/work-strip/WorkStripSection.scss'

interface WorkTile {
  src: string
  alt: string
  tilt: string
  drop: number
}

// Card order, tilt angles, and vertical drop stagger
// using Sneha Yadav's real photos from public/
const WORK_TILES: WorkTile[] = [
  { src: '/assets/images/portfolio/2.jpeg', alt: 'Abhyudaya Coding Club and IndoriX whiteboard planning', tilt: '-3deg', drop: 0 },
  { src: '/assets/images/portfolio/4.jpeg', alt: 'Sneha Yadav behind Nikon DSLR camera', tilt: '1deg', drop: 14 },
  { src: '/assets/images/portfolio/7.jpeg', alt: 'Mumbai transit frames', tilt: '-2deg', drop: 6 },
  { src: '/assets/images/portfolio/1.jpeg', alt: 'SVVV Indore campus fest night', tilt: '4deg', drop: 9 },
]

function clamp(min: number, max: number, value: number) {
  return Math.min(max, Math.max(min, value))
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function WorkStripSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const tileRefs = useRef<Array<HTMLLIElement | null>>([])
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const desktopQuery = window.matchMedia('(min-width: 810px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const clearTransforms = () => {
      for (const tile of tileRefs.current) {
        if (tile) tile.style.transform = ''
      }
    }

    if (reducedMotion) {
      clearTransforms()
      return
    }

    let rafId = 0

    const update = () => {
      rafId = 0
      if (!desktopQuery.matches) {
        clearTransforms()
        return
      }

      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const maxScroll = Math.max(1, section.offsetHeight - vh)
      const pinProgress = clamp(0, 1, -rect.top / maxScroll)

      // Sequential left-to-right rise from below the viewport over the centered heading
      const startBase = 0.04
      const stagger = 0.17
      const span = 0.31
      const risePx = vh * 1.08

      WORK_TILES.forEach((_, idx) => {
        const tile = tileRefs.current[idx]
        if (!tile) return
        const localStart = startBase + idx * stagger
        const t = clamp(0, 1, (pinProgress - localStart) / span)
        const y = (1 - easeOutCubic(t)) * risePx
        tile.style.transform = y > 0.2 ? `translate3d(0, ${y.toFixed(2)}px, 0)` : ''
      })
    }

    const requestUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    desktopQuery.addEventListener('change', requestUpdate)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      desktopQuery.removeEventListener('change', requestUpdate)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`wstrip${entered ? ' in' : ''}`}
      aria-label="work I'm super proud of"
    >
      <div className="wstrip-stage">
        <h2 className="wstrip-head" data-cursor-tone="purple">
          WORK I&apos;M SUPER
          <br />
          PROUD OF<span>.</span>
        </h2>

        <ul className="wstrip-pile">
          {WORK_TILES.map((tile, idx) => (
            <li
              key={tile.src}
              ref={(el) => {
                tileRefs.current[idx] = el
              }}
              className="wtile"
              style={
                {
                  '--i': idx,
                  '--tilt': tile.tilt,
                  '--drop': tile.drop,
                } as CSSProperties
              }
            >
              {/* Static display frame only — no links or modals */}
              <div className="wtile-frame" data-cursor-tone="photo">
                <img src={tile.src} alt={tile.alt} loading="lazy" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
