import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/experience/ExperienceSection.scss'

interface ExperienceItem {
  num: string
  org: string
  role: string
  desc: string
}

const EXPERIENCE: ExperienceItem[] = [
  {
    num: '01',
    org: 'GROWW',
    role: 'AI AUTOMATION INTERN',
    desc: 'Built AI-driven automation workflows, LLM tooling, and internal engineering pipelines for fintech operations.',
  },
  {
    num: '02',
    org: 'WORLDQUANT',
    role: 'QUANTITATIVE RESEARCH CONSULTANT',
    desc: 'Researched, formulated, and backtested statistical alpha signals and quantitative market models.',
  },
  {
    num: '03',
    org: 'DESIGN & SOCIAL',
    role: 'DESIGNER · CONTENT CREATOR · SOCIAL MEDIA',
    desc: 'Visual design, DSLR photography, reels, and community storytelling across @sneha_031, @sneha.ze, and @abhyudayacodingclub.',
  },
]

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`exp${entered ? ' in' : ''}`}
      aria-label="Experience"
    >
      <div className="exp-inner">
        <div className="exp-header">
          <p className="exp-kicker">EXPERIENCE</p>
          <h2 className="exp-title" data-cursor-tone="purple">
            WORK HISTORY.
          </h2>
        </div>

        <ul className="exp-list">
          {EXPERIENCE.map((item, idx) => (
            <li
              key={item.num}
              className="exp-row"
              style={{ '--i': idx } as CSSProperties}
            >
              <span className="exp-num">{item.num}</span>
              <div className="exp-main">
                <h3 className="exp-org">{item.org}</h3>
                <p className="exp-role">{item.role}</p>
              </div>
              <p className="exp-desc">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
