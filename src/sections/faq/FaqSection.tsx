import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/faq/FaqSection.scss'

interface FaqItem {
  num: string
  question: string[]
  answer: string
}

// Q&A copy and line breaks
const FAQS: FaqItem[] = [
  {
    num: '01',
    question: ['HOW SOON ARE YOU', 'READY TO START?'],
    answer: 'yesterday.',
  },
  {
    num: '02',
    question: ['HOW LONG HAVE YOU BEEN', 'IN THE SHOW BIZ?'],
    answer:
      'long enough to empathize “business decisions” but short enough to take no shit.',
  },
  {
    num: '03',
    question: ['WHO SHOULD NOT HIRE YOU?'],
    answer:
      'if you want a yes-person or someone who “just” follows orders, i’m not your person. i also can’t work with folks without a backbone.',
  },
  {
    num: '04',
    question: ['WHAT’S THE FASTEST WAY', 'TO GET YOUR BEST WORK?'],
    answer:
      'i work best with a coach and very specific feedback. i have this innate urge to learn that one can exploit. teach me and let me run.',
  },
  {
    num: '05',
    question: ['WHAT MAKES YOU DANGEROUS?'],
    answer: 'agency + obsession.',
  },
  {
    num: '06',
    question: ['WHAT DO YOU STILL', 'SUCK AT?'],
    answer:
      'i’m easily excited and easily bored. as dangerous as gasoline parked next to scented candles.',
  },
]

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="faqs"
      ref={sectionRef}
      className={`faq${entered ? ' in' : ''}`}
      aria-label="before you ask..."
    >
      <h2
        className="faq-head-title"
        data-cursor-tone="purple"
        style={{ '--i': 0 } as CSSProperties}
      >
        BEFORE
        <span className="faq-head-title__space"> </span>
        <br className="faq-head-title__br" />
        YOU
        <span className="faq-head-title__space"> </span>
        <br className="faq-head-title__br" />
        ASK...
      </h2>

      <ul className="faq-list">
        {FAQS.map((item, idx) => (
          <li
            key={item.num}
            className="faq-card"
            style={{ '--i': idx + 1 } as CSSProperties}
          >
            <p className="faq-idx">{item.num}</p>
            <p className="faq-q">
              {item.question.map((line, lineIdx) => (
                <span key={lineIdx} className="faq-q-line">
                  {line}
                </span>
              ))}
            </p>
            <p className="faq-a">{item.answer}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
