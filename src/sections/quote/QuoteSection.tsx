import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/quote/QuoteSection.scss'

const QUOTE_LINES = [
  "and, what you'll be is",
  'a gamechanger, trouble-',
  'maker, disruptor and',
  'envelope pusher...',
  'thats your role.',
  'thats your destiny.',
]

interface ScribbleDef {
  left: string
  top: string
  rotate: number
  scale?: number
}

// Scattered hand-drawn zigzag squiggles matching the reference screenshot positions
const SCRIBBLES: ScribbleDef[] = [
  { left: '18%', top: '7%', rotate: 46, scale: 1.05 },
  { left: '6%', top: '24%', rotate: -14, scale: 0.9 },
  { left: '14.5%', top: '51%', rotate: -26, scale: 1 },
  { left: '4.5%', top: '74%', rotate: -22, scale: 0.95 },
  { left: '15%', top: '91%', rotate: -34, scale: 0.9 },
  { left: '49%', top: '94%', rotate: 8, scale: 0.9 },
  { left: '85.5%', top: '12%', rotate: 52, scale: 1.05 },
  { left: '93%', top: '34%', rotate: 2, scale: 0.9 },
  { left: '80%', top: '50%', rotate: -4, scale: 0.85 },
  { left: '91%', top: '69%', rotate: -16, scale: 0.9 },
  { left: '93.5%', top: '91%', rotate: -24, scale: 1.1 },
]

export function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`quote-section${visible ? ' is-visible' : ''}`}
      aria-label="Ex-boss quote"
    >
      {/* Subtle dry-marker tooth filter for organic crayon/ink edges */}
      <svg className="quote-filter-defs" aria-hidden="true">
        <defs>
          <filter id="quote-marker-tooth" x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.11"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Scattered purple zigzag scribbles */}
      <div className="quote-doodles" aria-hidden="true">
        {SCRIBBLES.map((s, idx) => (
          <svg
            key={idx}
            className="quote-scribble"
            viewBox="0 0 42 20"
            width={Math.round(34 * (s.scale ?? 1))}
            height={Math.round(16 * (s.scale ?? 1))}
            fill="none"
            style={
              {
                position: 'absolute',
                left: s.left,
                top: s.top,
                '--r': `${s.rotate}deg`,
                '--d': idx,
              } as CSSProperties
            }
          >
            <path
              d="M2 15 L8 5 L13 15 L19 4 L24 15 L30 5 L35 15 L40 6"
              stroke="var(--purple)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </div>

      {/* Centered handwritten purple quote */}
      <div className="quote-inner" data-cursor-tone="purple">
        <span className="quote-mark quote-mark--open" aria-hidden="true">
          &ldquo;
        </span>
        <span className="quote-mark quote-mark--close" aria-hidden="true">
          &rdquo;
        </span>

        <blockquote className="quote-text">
          {QUOTE_LINES.map((line, index) => (
            <span
              key={index}
              className="quote-line"
              style={{ '--i': index } as CSSProperties}
            >
              {line}
            </span>
          ))}
        </blockquote>

        <cite className="quote-author">- my ex-boss</cite>
      </div>
    </section>
  )
}
