import type { PageRoute } from '../routes'
import { MenuButton } from './MenuButton'

interface SiteHeaderProps {
  menuOpen: boolean
  onToggleMenu: () => void
  onNavigate: (route: PageRoute) => void
}

export function SiteHeader({ menuOpen, onToggleMenu, onNavigate }: SiteHeaderProps) {
  return (
    <header className="site-nav" aria-label="Header">
      <a
        href="/"
        className="nav-brand"
        data-cursor-tone="purple"
        onClick={(e) => {
          e.preventDefault()
          onNavigate('/')
        }}
      >
        Sneha
      </a>
      <MenuButton open={menuOpen} onToggle={onToggleMenu} />
    </header>
  )
}
