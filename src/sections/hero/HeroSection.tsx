import { useEffect, useState, type CSSProperties } from 'react'
import { NameSlot } from '@/components/ui/NameSlot'
import { TypewriterByline } from '@/components/animations/TypewriterByline'
import { TextAnimation } from '@/components/ui/TextAnimation'
import '@/sections/hero/HeroSection.scss'

const BYLINE_TEXT = 'A ENGINEER/MARKETER/DESIGNER/ARTIST WITH MAGIC.'

interface HeroSectionProps {
  ready?: boolean
}

export function HeroSection({ ready = true }: HeroSectionProps) {
  const [isEntered, setIsEntered] = useState(false)

  useEffect(() => {
    if (!ready) return
    // Wait two animation frames so initial translateY(130%) paints cleanly before popping up
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsEntered(true)
      })
    })

    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [ready])

  return (
    <section
      id="top"
      className={`hero is-live${isEntered ? ' in' : ''}`}
      aria-label="Meet Sneha hero section"
    >
      <div className="hero-stage">
        <div className="hero-word hero-word--hello" data-cursor-tone="purple">
          <span className="hero-word__txt" style={{ '--i': 0 } as CSSProperties}>
            HELLO
          </span>
        </div>

        <div className="hero-word hero-word--stranger">
          <span className="hero-word__txt" style={{ '--i': 1 } as CSSProperties}>
            <NameSlot />
          </span>
        </div>

        <img
          className="hero-photo"
          src="/assets/images/hero-w900.webp"
          alt="Hero portrait cutout"
          data-cursor-tone="photo"
        />

        <div className="hero-word hero-word--meet" data-cursor-tone="purple">
          <span className="hero-word__txt" style={{ '--i': 2 } as CSSProperties}>
            MEET
          </span>
        </div>

        <TypewriterByline text={BYLINE_TEXT} />

        <h1 className="hero-word hero-word--sneha hero-word--sneha-sig" data-cursor-tone="purple">
          <span className="sr-only">Sneha</span>
          {ready && (
            <TextAnimation
              text="Sneha"
              description=""
              showReplayHint={false}
              color="var(--purple)"
              fontSize={96}
              duration={1.35}
              delay={0.22}
              containerClassName="hero-sig-wrap"
              className="hero-sig-svg"
            />
          )}
        </h1>
      </div>
    </section>
  )
}
