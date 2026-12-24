import { useState } from 'react'
import type { PageRoute } from '@/app/routes/routes'
import '@/pages/shared/SubPage.scss'

const HEADLINES = [
  'KILL THE BEIGE. SHIP THE BOLD.',
  'COPY THAT ACTUALLY CONVERTS.',
  'ZERO FLUFF. ALL CHUTZPAH.',
  'BUILT TO STOP THE SCROLL.',
  'MAKE THEM READ EVERY LINE.',
]

interface PlaygroundPageProps {
  onNavigate: (route: PageRoute) => void
}

export function PlaygroundPage({ onNavigate }: PlaygroundPageProps) {
  const [index, setIndex] = useState(0)

  const cycleHeadline = () => {
    setIndex((prev) => (prev + 1) % HEADLINES.length)
  }

  return (
    <section className="subpage" aria-label="Playground">
      <p className="subpage-kicker">04 — PLAYGROUND</p>
      <h1 className="subpage-title" data-cursor-tone="purple">
        PLAYGROUND.
      </h1>
      <p className="subpage-lead">
        Interactive copy experiments, micro-interactions, and creative toys.
      </p>

      <div className="play-box">
        <span className="subpage-kicker">HEADLINE GENERATOR // #{index + 1}</span>
        <p className="play-headline" data-cursor-tone="purple">
          {HEADLINES[index]}
        </p>
        <div className="play-controls">
          <button
            type="button"
            className="play-btn"
            data-cursor-interactive="true"
            onClick={cycleHeadline}
          >
            [ REWRITE HEADLINE ]
          </button>
          <button
            type="button"
            className="play-btn"
            data-cursor-interactive="true"
            onClick={() => onNavigate('/work')}
          >
            [ SEE REAL WORK ]
          </button>
        </div>
      </div>

      <a
        href="/"
        className="subpage-back"
        data-cursor-interactive="true"
        onClick={(e) => {
          e.preventDefault()
          onNavigate('/')
        }}
      >
        [ BACK TO HOME ]
      </a>
    </section>
  )
}
