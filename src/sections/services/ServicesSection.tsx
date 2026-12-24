import { useEffect, useRef, type CSSProperties } from 'react'
import type { PageRoute } from '@/app/routes/routes'
import '@/sections/services/ServicesSection.scss'

const SERVICES: string[][] = [
  ['SOFTWARE', 'ENG'],
  ['AI', 'AUTOMATION'],
  ['UI/UX', 'DESIGN'],
  ['CONTENT', 'CREATION'],
  ['SOCIAL', 'MEDIA'],
  ['QUANT', 'RESEARCH'],
  ['BRANDING'],
]

const CTA_LABEL = 'PUT ME TO WORK'

function clamp(min: number, max: number, value: number) {
  return Math.min(max, Math.max(min, value))
}

export function ServicesSection({ onNavigate }: { onNavigate?: (route: PageRoute) => void }) {
  const sectionRef = useRef<HTMLElement>(null)
  const listWrapRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<Array<HTMLLIElement | null>>([])
  const wordRefs = useRef<Array<Array<HTMLSpanElement | null>>>([])

  useEffect(() => {
    const section = sectionRef.current
    const listWrap = listWrapRef.current
    const list = listRef.current
    if (!section || !listWrap || !list) return

    const desktopQuery = window.matchMedia('(min-width: 810px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const setAllClear = () => {
      list.style.transform = ''
      for (const words of wordRefs.current) {
        if (!words) continue
        for (const el of words) {
          if (!el) continue
          el.style.opacity = '1'
          el.style.setProperty('--sfold-blur', '0')
        }
      }
    }

    if (reducedMotion) {
      setAllClear()
      return
    }

    let rafId = 0

    const update = () => {
      rafId = 0
      if (!desktopQuery.matches) {
        setAllClear()
        return
      }

      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const maxScroll = Math.max(1, section.offsetHeight - vh)

      // Scroll progress 0 → 1 strictly while the left column is pinned/paused
      const pinProgress = clamp(0, 1, -rect.top / maxScroll)

      // Start the right-side list completely below the bottom edge (vh)
      // and scroll it all the way past the top edge (-listH) before unpinning
      const listH = list.scrollHeight
      const startY = vh
      const endY = -listH
      const translateY = startY + (endY - startY) * pinProgress
      list.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`

      // Drive each item's opacity & binary blur snap from its actual viewport Y position:
      // enters softly blurred near the bottom (88%..48% vh), snaps razor-sharp past mid-screen (<= 48% vh),
      // and stays sharp all the way off the top edge
      const fadeStart = vh * 0.88
      const sharpPoint = vh * 0.48
      SERVICES.forEach((_, idx) => {
        const item = itemRefs.current[idx]
        const itemTop = item ? item.offsetTop : 0
        const currentY = itemTop + translateY
        const opacity = clamp(0, 1, (fadeStart - currentY) / (fadeStart - sharpPoint))
        const blur = opacity >= 0.999 ? '0' : '3'
        const words = wordRefs.current[idx]
        if (!words) return
        for (const el of words) {
          if (!el) continue
          el.style.opacity = opacity.toFixed(4)
          el.style.setProperty('--sfold-blur', blur)
        }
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
    <section id="person" ref={sectionRef} className="sfold" aria-label="services — what i do">
      <div className="sfold-fold">
        <div className="sfold-stage">
          {/* Left column — pinned vertically centered, right-aligned on desktop */}
          <div className="sfold-copy">
            <h2 className="sfold-head" data-cursor-tone="purple">
              I&apos;M YOUR PERSON TO GET SH*T DONE
            </h2>
            <p className="sfold-body">
              i&rsquo;ve shipped production code, built AI automation pipelines at Groww, and
              modeled alpha at WorldQuant. from engineering systems to scroll-stopping design and
              social storytelling &mdash; name it, i&rsquo;ve built it. if not, eh, i&rsquo;ll
              just figure it out.
              <br />
              whenever, wherever, i don&rsquo;t do mediocre.
            </p>
            <a
              className="sfold-btn"
              href="/work"
              aria-label={CTA_LABEL}
              data-cursor-interactive="true"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/work')
                }
              }}
            >
              <span aria-hidden="true">[</span>
              <span className="roll" aria-hidden="true">
                {Array.from(CTA_LABEL).map((char, idx) => (
                  <span key={idx} className="roll__w">
                    <span
                      className="roll__c"
                      data-char={char === ' ' ? '\u00a0' : char}
                      style={{ '--i': idx } as CSSProperties}
                    >
                      {char === ' ' ? '\u00a0' : char}
                    </span>
                  </span>
                ))}
              </span>
              <span aria-hidden="true">]</span>
            </a>
          </div>

          {/* Right column — monumental Impact discipline stack with scroll-linked blur/opacity scrub */}
          <div ref={listWrapRef} className="sfold-list-wrap">
            <ul ref={listRef} className="sfold-list">
              {SERVICES.map((words, itemIdx) => (
                <li
                  key={itemIdx}
                  ref={(el) => {
                    itemRefs.current[itemIdx] = el
                  }}
                  className="sfold-item"
                >
                  <span className="sfold-txt">
                    {words.map((word, wordIdx) => (
                      <span
                        key={wordIdx}
                        ref={(el) => {
                          if (!wordRefs.current[itemIdx]) {
                            wordRefs.current[itemIdx] = []
                          }
                          wordRefs.current[itemIdx][wordIdx] = el
                        }}
                        className="sfold-w"
                        style={{ opacity: 0 }}
                      >
                        {word}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
