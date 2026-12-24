import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/hire/HireSection.scss'

const DESKTOP_ROWS = 7
const TOTAL_ROWS = 14

export function HireSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="hire"
      ref={sectionRef}
      className={`hli${entered ? ' in' : ''}`}
      aria-label="hire your unfair advantage"
    >
      <a
        className="hli-stage"
        href="mailto:yadavsneha0743@gmail.com"
        aria-label="hire your unfair advantage — email Sneha Yadav"
        data-cursor-interactive="true"
      >
        {/* Subtle brush tooth filter so overlay words feel hand-painted */}
        <svg className="hli-filter-defs" aria-hidden="true">
          <defs>
            <filter id="hire-marker-tooth" x="-4%" y="-4%" width="108%" height="108%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.06 0.05"
                numOctaves="2"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="2.2"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {/* Repeating dark cursive ink rows */}
        <div className="hli-lines" aria-hidden="true">
          {Array.from({ length: TOTAL_ROWS }, (_, idx) => (
            <div
              key={idx}
              className={`hli-line${idx >= DESKTOP_ROWS ? ' hli-line--mobile-extra' : ''}`}
            >
              <span className="hli-word-ink">hire</span>
              <span className="hli-word-ink">your</span>
              <span className="hli-word-ink">unfair</span>
              <span className="hli-word-ink">advantage.</span>
            </div>
          ))}
        </div>

        {/* 4 bold hand-drawn purple words scattered in front of the ink rows */}
        <div className="hli-overlays" aria-hidden="true" data-cursor-tone="purple">
          <span className="hli-mark hli-mark--hire" style={{ '--i': 0 } as CSSProperties}>
            HIRE
          </span>
          <span className="hli-mark hli-mark--your" style={{ '--i': 3 } as CSSProperties}>
            YOUR
          </span>
          <span className="hli-mark hli-mark--unfair" style={{ '--i': 2 } as CSSProperties}>
            UNFAIR
          </span>
          <span className="hli-mark hli-mark--advantage" style={{ '--i': 1 } as CSSProperties}>
            ADVANTAGE
          </span>
        </div>
      </a>
    </section>
  )
}
