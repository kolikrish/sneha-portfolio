import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import type { PageRoute } from '@/app/routes/routes'
import '@/components/layout/FooterSection.scss'

interface FooterLink {
  label: string
  num: string
  route: PageRoute
}

const COL_LEFT: FooterLink[] = [
  { label: 'WORK', num: '01', route: '/work' },
  { label: 'ABOUT', num: '02', route: '/about' },
  { label: 'B-ROLL', num: '03', route: '/b-roll' },
  { label: 'PLAYGROUND', num: '04', route: '/playground' },
]

const COL_RIGHT: FooterLink[] = [
  { label: 'HOMEPAGE REVAMP', num: '05', route: '/work' },
  { label: 'PRODUCT HUNT', num: '06', route: '/work' },
  { label: 'CREATIVE DIRECTION', num: '07', route: '/work' },
  { label: 'E-MAIL MARKETING', num: '08', route: '/work' },
]

const SOCIALS: Array<{ label: string; href: string }> = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/sneha-yadav-02909021b' },
  { label: 'IG @SNEHA_031', href: 'https://www.instagram.com/sneha_031?cnvx=MWgxdTllODd2Zm5wdw==' },
  { label: 'IG @SNEHA.ZE', href: 'https://www.instagram.com/sneha.ze?dmpr=NzM3Y204M2xxM2Fn' },
  { label: 'MAIL', href: 'mailto:yadavsneha0743@gmail.com' },
]

const WATERMARK = 'FUCK NORMAL'

function RollLabel({ text }: { text: string }) {
  return (
    <span className="roll" aria-hidden="true">
      {Array.from(text).map((char, idx) => (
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
  )
}

export function FooterSection({
  onNavigate,
  onScrollToTop,
}: {
  onNavigate?: (route: PageRoute) => void
  onScrollToTop?: () => void
}) {
  const footerRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (onScrollToTop) {
      onScrollToTop()
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <footer ref={footerRef} className={`site-footer${entered ? ' in' : ''}`}>
        <div className="f-top-row f-fx" style={{ '--d': '0s' } as CSSProperties}>
          <a
            href="#top"
            className="f-top"
            aria-label="Back to top"
            data-cursor-interactive="true"
            onClick={scrollToTop}
          >
            <span aria-hidden="true">[</span>
            <RollLabel text="BACK TO TOP" />
            <span aria-hidden="true">]</span>
          </a>
        </div>

        <div className="f-main">
          <div className="f-brand-col f-fx" style={{ '--d': '0.1s' } as CSSProperties}>
            <span className="f-logo" data-cursor-tone="purple">
              Sneha
            </span>
            <p className="f-tagline">
              i&rsquo;m even better in conversation.
              <br />
              say hi at
            </p>
            <nav className="f-socials" aria-label="Social links">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  className="f-social"
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  data-cursor-interactive="true"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </div>

          <nav
            className="f-nav f-fx"
            style={{ '--d': '0.18s' } as CSSProperties}
            aria-label="Footer navigation"
          >
            {[COL_LEFT, COL_RIGHT].map((col, colIdx) => (
              <ul key={colIdx} className="f-col">
                {col.map((link) => (
                  <li key={link.num}>
                    <a
                      className="f-link"
                      href={link.route}
                      aria-label={`${link.label} ${link.num}`}
                      data-cursor-interactive="true"
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault()
                          onNavigate(link.route)
                        }
                      }}
                    >
                      <span className="f-idx" aria-hidden="true">
                        {link.num}
                      </span>
                      <span className="f-dots" aria-hidden="true" />
                      <span className="f-label">
                        <RollLabel text={link.label} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <div className="f-meta f-fx" style={{ '--d': '0.28s' } as CSSProperties}>
          <p className="f-meta__left">
            <span>HANDMADE WITH 🫀 AND 🧠 AND</span>
            <svg
              className="cc-mark"
              viewBox="0 0 16 10"
              fill="#D97757"
              aria-hidden="true"
            >
              <rect x="2" y="0" width="12" height="6" />
              <rect x="0" y="2" width="16" height="2" />
              <rect x="3" y="6" width="2" height="4" />
              <rect x="11" y="6" width="2" height="4" />
              <rect x="5" y="2" width="2" height="2" fill="#f3f3e9" />
              <rect x="9" y="2" width="2" height="2" fill="#f3f3e9" />
            </svg>
          </p>
          <p className="f-meta__right">&copy; 2026 SNEHA YADAV, ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {/* Giant upside-down subtle watermark across the very bottom */}
      <div className="unfold__panel" aria-hidden="true">
        <span className="unfold__word">
          {Array.from(WATERMARK).map((char, idx) => (
            <span key={idx} className="unfold__l">
              {char === ' ' ? '\u00a0' : char}
            </span>
          ))}
        </span>
      </div>
    </>
  )
}
