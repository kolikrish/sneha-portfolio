import { useEffect, useRef, useState, type CSSProperties } from 'react'
import communityImg from '@/assets/workstrip/community.jpg'
import contentImg from '@/assets/workstrip/content.jpg'
import photographyImg from '@/assets/workstrip/photography.jpg'
import travelImg from '@/assets/workstrip/travel.jpg'
import '@/sections/work-strip/WorkStripSection.scss'

interface WorkTile {
  src: string
  alt: string
  title: string
  subtitle: string
  handle: string
  meta: string
  pill: string
  tilt: string
  drop: number
}

const WORK_TILES: WorkTile[] = [
  {
    src: communityImg,
    alt: 'Abhyudaya Coding Club and IndoriX community work',
    title: 'Community',
    subtitle: '#IndoriX · Coding Club',
    handle: '@abhyudaya',
    meta: 'Tech & Design',
    pill: '+ Case Study',
    tilt: '-3deg',
    drop: 0,
  },
  {
    src: contentImg,
    alt: 'Content creation and reels by Sneha Yadav',
    title: 'Content',
    subtitle: 'Visual Storytelling',
    handle: '@sneha_031',
    meta: 'Creator Feed',
    pill: '+ More Info',
    tilt: '1deg',
    drop: 14,
  },
  {
    src: photographyImg,
    alt: 'Photography and portrait framing',
    title: 'Photography',
    subtitle: 'Nikon · Portraits',
    handle: '@sneha.ze',
    meta: 'Editorial',
    pill: '+ Frames',
    tilt: '-2deg',
    drop: 6,
  },
  {
    src: travelImg,
    alt: 'Mumbai and coastal travel frames',
    title: 'Travel',
    subtitle: 'Groww · Mumbai',
    handle: '@sneha_031',
    meta: 'On The Move',
    pill: '+ B-Roll',
    tilt: '4deg',
    drop: 9,
  },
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
              key={tile.title}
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
              <div className="wtile-frame" data-cursor-tone="photo">
                <img className="wtile-img" src={tile.src} alt={tile.alt} loading="lazy" />

                {/* Subtle top scrim for centered title + status line */}
                <div className="wtile-top-scrim" aria-hidden="true" />
                <div className="wtile-top">
                  <h3 className="wtile-title">{tile.title}</h3>
                  <p className="wtile-sub">
                    <span className="wtile-spark" aria-hidden="true" />
                    <span>{tile.subtitle}</span>
                  </p>
                </div>

                {/* Subtle bottom gradient scrim for legibility */}
                <div className="wtile-bottom-scrim" aria-hidden="true" />

                {/* Bottom creator bar + white pill matching reference card */}
                <div className="wtile-bottom">
                  <div className="wtile-author">
                    <img
                      className="wtile-avatar"
                      src={tile.src}
                      alt=""
                      aria-hidden="true"
                    />
                    <div className="wtile-author-text">
                      <span className="wtile-handle">{tile.handle}</span>
                      <span className="wtile-meta">{tile.meta}</span>
                    </div>
                  </div>
                  <span className="wtile-pill">{tile.pill}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
