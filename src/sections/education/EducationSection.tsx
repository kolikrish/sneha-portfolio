import { useEffect, useRef, useState } from 'react'
import '@/sections/education/EducationSection.scss'

export function EducationSection() {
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
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`edu${entered ? ' in' : ''}`}
      aria-label="Education"
    >
      <div className="edu-inner">
        <p className="edu-kicker">EDUCATION</p>
        <h2 className="edu-degree" data-cursor-tone="purple">
          BACHELOR OF TECHNOLOGY
        </h2>
        <p className="edu-school">
          Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore
        </p>
        <p className="edu-note">
          Computer science &amp; engineering foundations paired with coding club initiatives
          (@abhyudayacodingclub &middot; #IndoriX), visual design, and content creation.
        </p>
      </div>
    </section>
  )
}
