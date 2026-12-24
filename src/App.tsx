import Lenis from 'lenis'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MusicToggle } from './components/MusicToggle'
import { ContentSection } from './components/ContentSection'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { FaqSection } from './components/FaqSection'
import { FooterSection } from './components/FooterSection'
import { FullScreenMenu } from './components/FullScreenMenu'
import { HeroSection } from './components/HeroSection'
import { HireSection } from './components/HireSection'
import { Preloader } from './components/Preloader'
import { QuoteSection } from './components/QuoteSection'
import { ServicesSection } from './components/ServicesSection'
import { SiteHeader } from './components/SiteHeader'
import { TrailingCursor } from './components/TrailingCursor'
import { WorkStripSection } from './components/WorkStripSection'
import { AboutPage } from './pages/AboutPage'
import { BRollPage } from './pages/BRollPage'
import { PlaygroundPage } from './pages/PlaygroundPage'
import { WorkPage } from './pages/WorkPage'
import { normalizeRoute, type PageRoute } from './routes'

const App = () => {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/',
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [showPreloader, setShowPreloader] = useState<boolean>(() =>
    typeof window !== 'undefined' ? Boolean(window.__plActive) : false,
  )
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (showPreloader || menuOpen) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [menuOpen, showPreloader])

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname))
      setMenuOpen(false)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateTo = useCallback((nextRoute: PageRoute) => {
    setMenuOpen(false)
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute)
    }
    setRoute(nextRoute)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.4 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <main>
      <SiteHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onNavigate={navigateTo}
      />

      <MusicToggle />

      {route === '/' && (
        <>
          <HeroSection ready={!showPreloader} />
          <QuoteSection />
          <ServicesSection onNavigate={navigateTo} />
          <WorkStripSection />
          <ExperienceSection />
          <EducationSection />
          <ContentSection />
          <FaqSection />
          <HireSection />
        </>
      )}

      {route === '/work' && <WorkPage onNavigate={navigateTo} />}
      {route === '/about' && <AboutPage onNavigate={navigateTo} />}
      {route === '/b-roll' && <BRollPage onNavigate={navigateTo} />}
      {route === '/playground' && <PlaygroundPage onNavigate={navigateTo} />}

      <FooterSection onNavigate={navigateTo} onScrollToTop={scrollToTop} />

      <FullScreenMenu
        open={menuOpen}
        activeRoute={route}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
      />

      {showPreloader ? (
        <Preloader onComplete={() => setShowPreloader(false)} />
      ) : (
        <TrailingCursor />
      )}
    </main>
  )
}

export default App
