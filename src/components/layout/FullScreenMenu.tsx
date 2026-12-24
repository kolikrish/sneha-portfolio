import { useEffect, useState, type CSSProperties } from 'react'
import type { PageRoute } from '@/app/routes/routes'
import { TextRoll } from '@/components/ui/TextRollAnimation'
import '@/components/layout/FullScreenMenu.scss'

interface MenuItem {
  label: string
  route: PageRoute
  previewSrc: string
  previewAlt: string
}

const MENU_ITEMS: MenuItem[] = [
  {
    label: 'HOME',
    route: '/',
    previewSrc: '/assets/images/portfolio/6.jpeg',
    previewAlt: 'Sneha Yadav editorial portrait',
  },
  {
    label: 'WORK',
    route: '/work',
    previewSrc: '/assets/images/portfolio/2.jpeg',
    previewAlt: 'Engineering and design case studies preview',
  },
  {
    label: 'ABOUT',
    route: '/about',
    previewSrc: '/assets/images/portfolio/1.jpeg',
    previewAlt: 'Sneha Yadav at campus fest',
  },
  {
    label: 'B-ROLL',
    route: '/b-roll',
    previewSrc: '/assets/images/portfolio/4.jpeg',
    previewAlt: 'Behind the scenes Nikon photography preview',
  },
  {
    label: 'PLAYGROUND',
    route: '/playground',
    previewSrc: '/assets/images/portfolio/8.jpeg',
    previewAlt: 'Creative playground preview',
  },
]

const SOCIALS = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/sneha-yadav-02909021b' },
  { label: 'IG @SNEHA_031', href: 'https://www.instagram.com/sneha_031?cnvx=MWgxdTllODd2Zm5wdw==' },
  { label: 'IG @SNEHA.ZE', href: 'https://www.instagram.com/sneha.ze?dmpr=NzM3Y204M2xxM2Fn' },
  { label: 'MAIL', href: 'mailto:yadavsneha0743@gmail.com' },
]

interface FullScreenMenuProps {
  open: boolean
  activeRoute: PageRoute
  onClose: () => void
  onNavigate: (route: PageRoute) => void
}

export function FullScreenMenu({
  open,
  activeRoute,
  onClose,
  onNavigate,
}: FullScreenMenuProps) {
  const [hoveredRoute, setHoveredRoute] = useState<PageRoute | null>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose, open])

  const previewRoute = hoveredRoute ?? activeRoute

  return (
    <div
      id="fullscreen-menu"
      className={`fs-menu${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
    >
      <div className="fs-menu__body">
        <nav className="fs-menu__nav" aria-label="Primary pages">
          <ul className="fs-menu__list">
            {MENU_ITEMS.map((item, idx) => {
              const isActive = activeRoute === item.route
              return (
                <li
                  key={item.route}
                  className="fs-menu__item"
                  onMouseEnter={() => setHoveredRoute(item.route)}
                  onMouseLeave={() => setHoveredRoute(null)}
                >
                  <a
                    href={item.route}
                    className="fs-menu__link"
                    style={{ '--i': idx } as CSSProperties}
                    aria-current={isActive ? 'page' : undefined}
                    data-cursor-interactive="true"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.route)
                    }}
                  >
                    {isActive && <span className="fs-menu__dot" aria-hidden="true" />}
                    <TextRoll center>{item.label}</TextRoll>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="fs-menu__preview" aria-hidden="true">
          <div className="fs-menu__frame">
            {MENU_ITEMS.map((item) => (
              <img
                key={item.route}
                src={item.previewSrc}
                alt={item.previewAlt}
                className={`fs-menu__img${previewRoute === item.route ? ' is-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="fs-menu__footer">
        <div className="fs-menu__socials">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="fs-menu__social"
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
              data-cursor-interactive="true"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="fs-menu__credits">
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
            <rect x="5" y="2" width="2" height="2" fill="#1c1b1a" />
            <rect x="9" y="2" width="2" height="2" fill="#1c1b1a" />
          </svg>
        </p>
      </div>
    </div>
  )
}
