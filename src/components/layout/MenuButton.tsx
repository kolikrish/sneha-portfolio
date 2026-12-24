import { useState, type CSSProperties } from 'react'

interface StripDef {
  id: string
  delayMs: number
  rest: { x: number; y: number; w: number; h: number }
  heart: { x: number; y: number; w: number; h: number }
}

// 12 horizontal strip rects: 6 left halves + 6 right halves.
// At rest they form 3 solid horizontal purple bars; on hover they morph
// smoothly into the striped heart icon; when open they split outward like wings.
const STRIPS: StripDef[] = [
  { id: 'r0-l', delayMs: 0, rest: { x: 24, y: 56, w: 97, h: 16 }, heart: { x: 42, y: 48, w: 62, h: 15 } },
  { id: 'r0-r', delayMs: 0, rest: { x: 119, y: 56, w: 97, h: 16 }, heart: { x: 136, y: 48, w: 62, h: 15 } },
  { id: 'r1-l', delayMs: 25, rest: { x: 24, y: 56, w: 97, h: 16 }, heart: { x: 22, y: 74, w: 99, h: 15 } },
  { id: 'r1-r', delayMs: 25, rest: { x: 119, y: 56, w: 97, h: 16 }, heart: { x: 119, y: 74, w: 99, h: 15 } },
  { id: 'r2-l', delayMs: 50, rest: { x: 24, y: 112, w: 97, h: 16 }, heart: { x: 22, y: 100, w: 99, h: 15 } },
  { id: 'r2-r', delayMs: 50, rest: { x: 119, y: 112, w: 97, h: 16 }, heart: { x: 119, y: 100, w: 99, h: 15 } },
  { id: 'r3-l', delayMs: 75, rest: { x: 24, y: 112, w: 97, h: 16 }, heart: { x: 38, y: 126, w: 83, h: 15 } },
  { id: 'r3-r', delayMs: 75, rest: { x: 119, y: 112, w: 97, h: 16 }, heart: { x: 119, y: 126, w: 83, h: 15 } },
  { id: 'r4-l', delayMs: 100, rest: { x: 24, y: 168, w: 97, h: 16 }, heart: { x: 64, y: 152, w: 57, h: 15 } },
  { id: 'r4-r', delayMs: 100, rest: { x: 119, y: 168, w: 97, h: 16 }, heart: { x: 119, y: 152, w: 57, h: 15 } },
  { id: 'r5-l', delayMs: 125, rest: { x: 24, y: 168, w: 97, h: 16 }, heart: { x: 96, y: 178, w: 25, h: 15 } },
  { id: 'r5-r', delayMs: 125, rest: { x: 119, y: 168, w: 97, h: 16 }, heart: { x: 119, y: 178, w: 25, h: 15 } },
]

interface MenuButtonProps {
  open: boolean
  onToggle: () => void
}

export function MenuButton({ open, onToggle }: MenuButtonProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      id="nav-burger"
      type="button"
      className={`nav-burger${hovered ? ' is-heart' : ''}${open ? ' is-open' : ''}`}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="fullscreen-menu"
      data-cursor-interactive="true"
      data-cursor-hide="true"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={onToggle}
    >
      <span className="nav-heart" aria-hidden="true">
        <svg viewBox="0 0 240 240" width="100%" height="100%" fill="currentColor">
          {open ? (
            /* Split striped heart wings for open menu icon */
            <>
              <g transform="translate(-14, 0) rotate(-28 120 120)">
                {STRIPS.filter((s) => s.id.endsWith('-l')).map((strip) => (
                  <rect
                    key={strip.id}
                    x={strip.heart.x}
                    y={strip.heart.y}
                    width={strip.heart.w}
                    height={strip.heart.h}
                    rx="2"
                  />
                ))}
              </g>
              <g transform="translate(14, 0) rotate(28 120 120)">
                {STRIPS.filter((s) => s.id.endsWith('-r')).map((strip) => (
                  <rect
                    key={strip.id}
                    x={strip.heart.x}
                    y={strip.heart.y}
                    width={strip.heart.w}
                    height={strip.heart.h}
                    rx="2"
                  />
                ))}
              </g>
            </>
          ) : (
            STRIPS.map((strip) => {
              const target = hovered ? strip.heart : strip.rest
              const style = {
                x: `${target.x}px`,
                y: `${target.y}px`,
                width: `${target.w}px`,
                height: `${target.h}px`,
                transitionDelay: `${strip.delayMs}ms`,
              } as CSSProperties
              return (
                <rect
                  key={strip.id}
                  x={target.x}
                  y={target.y}
                  width={target.w}
                  height={target.h}
                  rx="2"
                  className="nav-heart__strip"
                  style={style}
                />
              )
            })
          )}
        </svg>
      </span>
    </button>
  )
}
