import { useMemo, type CSSProperties } from 'react'

// Keystroke cadence for typewriter reveal
const CADENCE_MS = [50, 67, 67, 67, 33, 67, 83, 50, 67]
const SPACE_DELAY_MS = 200
const INITIAL_OFFSET_MS = 180

interface TypewriterBylineProps {
  text: string
}

interface CharStep {
  char: string
  timeMs: number
  isLast: boolean
  index: number
}

export function TypewriterByline({ text }: TypewriterBylineProps) {
  const steps = useMemo<CharStep[]>(() => {
    let elapsed = INITIAL_OFFSET_MS
    let cadenceIdx = 0
    return Array.from(text).map((char, index, arr) => {
      const currentTime = elapsed
      if (char === ' ') {
        elapsed += SPACE_DELAY_MS
      } else {
        elapsed += CADENCE_MS[cadenceIdx % CADENCE_MS.length]
        cadenceIdx += 1
      }
      return {
        char,
        timeMs: currentTime,
        isLast: index === arr.length - 1,
        index,
      }
    })
  }, [text])

  return (
    <p className="hero-byline">
      <span className="sr-only">{text}</span>
      <span className="hero-byline__typed" aria-hidden="true">
        {steps.map(({ char, timeMs, isLast, index }) => (
          <span
            key={index}
            className="hero-byline__c"
            data-last={isLast ? 'true' : undefined}
            style={
              {
                '--t': `${timeMs}ms`,
                '--j': index,
              } as CSSProperties
            }
          >
            {char === ' ' ? '\u00a0' : char}
            <span className="hero-byline__caret" aria-hidden="true" />
          </span>
        ))}
      </span>
    </p>
  )
}
