import Lenis from 'lenis'

/**
 * Shared Lenis smooth-scroll instance.
 *
 * The portfolio already drives Lenis from App.tsx. Instead of creating a
 * second (conflicting) scroller inside this section, both App and the
 * scroll-gallery section reuse this singleton. The section registers
 * `ScrollTrigger.update` on Lenis' scroll event so GSAP stays in sync with
 * the existing smooth-scroll (mirrors the PolyApp ScrollAnimation setup).
 */
let lenisInstance: Lenis | null = null

export function getLenis(): Lenis {
  if (!lenisInstance) {
    lenisInstance = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
  }
  return lenisInstance
}
