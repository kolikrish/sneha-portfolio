import { useCallback, useEffect, useRef, useState } from 'react'
import type Lenis from 'lenis'
import { getLenis } from '@/lib/lenis'
import { MusicToggle } from '@/components/controls/MusicToggle'
import { ContentSection } from '@/sections/content/ContentSection'
import { EducationSection } from '@/sections/education/EducationSection'
import { ExperienceSection } from '@/sections/experience/ExperienceSection'
import { FaqSection } from '@/sections/faq/FaqSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { FullScreenMenu } from '@/components/layout/FullScreenMenu'
import { HeroSection } from '@/sections/hero/HeroSection'
import { HireSection } from '@/sections/hire/HireSection'
import { Preloader } from '@/components/animations/Preloader'
import { QuoteSection } from '@/sections/quote/QuoteSection'
import { ScrollGallerySection } from '@/sections/scroll-gallery/ScrollGallerySection'
import { ServicesSection } from '@/sections/services/ServicesSection'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { TrailingCursor } from '@/components/animations/TrailingCursor'
import { WorkStripSection } from '@/sections/work-strip/WorkStripSection'
import { AboutPage } from '@/pages/about/AboutPage'
import { BRollPage } from '@/pages/b-roll/BRollPage'
import { PlaygroundPage } from '@/pages/playground/PlaygroundPage'
import { WorkPage } from '@/pages/work/WorkPage'
import { normalizeRoute, type PageRoute } from '@/app/routes/routes'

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

    const lenis = getLenis()

    lenisRef.current = lenis

    return () => {
      // lenis is a shared singleton — do not destroy it here.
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
          <ExperienceSection />
          <EducationSection />
          <WorkStripSection />
          <ScrollGallerySection />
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
