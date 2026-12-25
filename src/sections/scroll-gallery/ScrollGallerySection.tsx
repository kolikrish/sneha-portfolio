import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from '@/lib/lenis'
import '@/sections/scroll-gallery/ScrollGallerySection.scss'

gsap.registerPlugin(ScrollTrigger)

// Sneha Yadav's real photos from public/assets/images/portfolio/
const PORTFOLIO_IMAGES = [
  {
    src: '/assets/images/portfolio/1.jpeg',
    alt: 'SVVV Indore campus fest night',
  },
  {
    src: '/assets/images/portfolio/2.jpeg',
    alt: 'Abhyudaya Coding Club and IndoriX whiteboard planning session',
  },
  {
    src: '/assets/images/portfolio/3.jpeg',
    alt: 'Sneha Yadav creative workspace portrait',
  },
  {
    src: '/assets/images/portfolio/4.jpeg',
    alt: 'Sneha Yadav behind Nikon DSLR camera',
  },
  {
    src: '/assets/images/portfolio/5.jpeg',
    alt: 'Sneha Yadav candid moment',
  },
  {
    src: '/assets/images/portfolio/6.jpeg',
    alt: 'Sneha Yadav portrait',
  },
  {
    src: '/assets/images/portfolio/7.jpeg',
    alt: 'Mumbai transit frames',
  },
]

interface CardState {
  element: HTMLElement
  centerX: number
  centerY: number
}

const CONFIG = {
  cardCount: 8,
  cardWidth: 250,
  cardHeight: 300,
  animationDuration: 0.75,
  animationOverlap: 0.5,
  headingFadeDuration: 0.4,
  headings: [
    'Collecting moments, one frame at a time',
    'Memories shuffle like cards in an endless deck',
    'Each moment scatters as another takes its place',
    'The scroll continues, the memory remains',
  ],
}

export function ScrollGallerySection() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const lenis = getLenis()
    const gallery = galleryRef.current
    const galleryHeading = headingRef.current
    if (!gallery || !galleryHeading) return

    // Narrow to non-null for the closures below.
    const galleryEl = gallery
    const headingEl = galleryHeading

    // Keep GSAP ScrollTrigger in sync with the portfolio's Lenis smooth scroll.
    lenis.on('scroll', ScrollTrigger.update)

    let viewport = {
      centerX: window.innerWidth / 2,
      centerY: window.innerHeight / 2,
      rangeMin: Math.min(window.innerWidth, window.innerHeight) * 0.35,
      rangeMax: Math.min(window.innerWidth, window.innerHeight) * 0.7,
    }

    let state = {
      activeCards: [] as CardState[],
      currentSection: 0,
      isAnimating: false,
    }

    function updateViewport() {
      viewport.centerX = window.innerWidth / 2
      viewport.centerY = window.innerHeight / 2
      viewport.rangeMin = Math.min(window.innerWidth, window.innerHeight) * 0.35
      viewport.rangeMax = Math.min(window.innerWidth, window.innerHeight) * 0.7
    }

    function getEdgePosition(centerX: number, centerY: number) {
      const distances = {
        left: centerX,
        right: window.innerWidth - centerX,
        top: centerY,
        bottom: window.innerHeight - centerY,
      }

      const minDistance = Math.min(...Object.values(distances))
      const offset = () => (Math.random() - 0.5) * 400

      if (minDistance === distances.left)
        return { x: -300, y: centerY + offset() }
      if (minDistance === distances.right)
        return { x: window.innerWidth + 300, y: centerY + offset() }
      if (minDistance === distances.top)
        return { x: centerX + offset(), y: -300 }

      return { x: centerX + offset(), y: window.innerHeight + 300 }
    }

    function createCards() {
      const cards: CardState[] = []

      for (let i = 0; i < CONFIG.cardCount; i++) {
        const card = document.createElement('div')
        card.className = 'sg-card'

        const img = document.createElement('img')
        const asset = PORTFOLIO_IMAGES[i % PORTFOLIO_IMAGES.length]
        img.src = asset.src
        img.alt = asset.alt
        img.loading = 'lazy'
        card.appendChild(img)

        const angle = Math.random() * Math.PI * 2
        const radius =
          viewport.rangeMin +
          Math.random() * (viewport.rangeMax - viewport.rangeMin)

        const centerX = viewport.centerX + Math.cos(angle) * radius
        const centerY = viewport.centerY + Math.sin(angle) * radius

        gsap.set(card, {
          left: centerX - CONFIG.cardWidth / 2,
          top: centerY - CONFIG.cardHeight / 2,
          rotation: Math.random() * 50 - 25,
        })

        galleryEl.appendChild(card)
        cards.push({ element: card, centerX, centerY })
      }

      return cards
    }

    function animateHeading(newText: string) {
      return gsap.timeline()
        .to(headingEl, {
          opacity: 0,
          duration: CONFIG.headingFadeDuration,
          ease: 'power2.inOut',
        })
        .call(() => {
          headingEl.textContent = newText
        })
        .to(headingEl, {
          opacity: 1,
          duration: CONFIG.headingFadeDuration,
          ease: 'power2.inOut',
        })
    }

    function animateCards(exitingCards: CardState[], enteringCards: CardState[]) {
      const tl = gsap.timeline()

      exitingCards.forEach(({ element, centerX, centerY }) => {
        const targetEdge = getEdgePosition(centerX, centerY)
        tl.to(element, {
          left: targetEdge.x,
          top: targetEdge.y,
          rotation: Math.random() * 180 - 90,
          duration: CONFIG.animationDuration,
          ease: 'power2.in',
          onComplete: () => element.remove(),
        }, 0)
      })

      enteringCards.forEach(({ element, centerX, centerY }) => {
        const targetEdge = getEdgePosition(centerX, centerY)
        gsap.set(element, {
          left: targetEdge.x,
          top: targetEdge.y,
          rotation: Math.random() * 180 - 90,
        })

        tl.to(element, {
          left: centerX - CONFIG.cardWidth / 2,
          top: centerY - CONFIG.cardHeight / 2,
          rotation: Math.random() * 50 - 25,
          duration: CONFIG.animationDuration,
          ease: 'power2.out',
        }, CONFIG.animationOverlap)
      })

      return tl
    }

    function getSectionIndex(progress: number) {
      if (progress < 0.25) return 0
      if (progress < 0.5) return 1
      if (progress < 0.75) return 2
      return 3
    }

    function reinitialize() {
      state.activeCards.forEach(({ element }) => element.remove())
      updateViewport()
      state.activeCards = createCards()
      headingEl.textContent = CONFIG.headings[state.currentSection]
    }

    updateViewport()
    state.activeCards = createCards()
    headingEl.textContent = CONFIG.headings[0]
    gsap.set(headingEl, { opacity: 1 })

    const scrollTrigger = ScrollTrigger.create({
      trigger: galleryEl,
      start: 'top top',
      end: () => `+=${window.innerHeight * 5}`,
      pin: true,
      pinSpacing: true,
      onUpdate: ({ progress }) => {
        if (state.isAnimating) return

        const targetSection = getSectionIndex(progress)
        if (targetSection === state.currentSection) return

        state.isAnimating = true
        const newCards = createCards()

        Promise.all([
          animateCards(state.activeCards, newCards),
          animateHeading(CONFIG.headings[targetSection]),
        ]).then(() => {
          state.activeCards = newCards
          state.currentSection = targetSection
          state.isAnimating = false
        })
      },
    })

    const onResize = () => {
      reinitialize()
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)

    return () => {
      scrollTrigger.kill()
      window.removeEventListener('resize', onResize)
      lenis.off('scroll', ScrollTrigger.update)
      state.activeCards.forEach(({ element }) => element.remove())
    }
  }, [])

  return (
    <section className="scroll-gallery" aria-label="A little more of Sneha — scroll photo gallery">

      <div ref={galleryRef} className="sg-gallery">
        <h1 ref={headingRef} className="sg-heading">
          {CONFIG.headings[0]}
        </h1>
      </div>

    </section>
  )
}
