import { useEffect, useRef, useState, type CSSProperties } from 'react'
import '@/sections/content/ContentSection.scss'

interface ContentFrame {
  src: string
  alt: string
  caption: string
}

const FRAMES: ContentFrame[] = [
  {
    src: '/assets/images/portfolio/4.jpeg',
    alt: 'Sneha holding a Nikon DSLR camera in mirror',
    caption: '01 / DSLR & VISUAL STORYTELLING',
  },
  {
    src: '/assets/images/portfolio/2.jpeg',
    alt: 'Sneha writing @abhyudayacodingclub and #IndoriX on whiteboard',
    caption: '02 / @ABHYUDAYACODINGCLUB · #INDORIX',
  },
  {
    src: '/assets/images/portfolio/7.jpeg',
    alt: 'Sneha in Mumbai street transit',
    caption: '03 / MUMBAI TRANSIT FRAMES',
  },
  {
    src: '/assets/images/portfolio/5.jpeg',
    alt: 'Sneha moody mirror Nikon shot',
    caption: '04 / @SNEHA.ZE VISUALS',
  },
  {
    src: '/assets/images/portfolio/1.jpeg',
    alt: 'Sneha giving thumbs up at SVVV campus night event',
    caption: '05 / SVVV INDORE CAMPUS NIGHTS',
  },
  {
    src: '/assets/images/portfolio/3.jpeg',
    alt: 'Sneha with event crew in monochrome',
    caption: '06 / CREW & EVENT DIRECTION',
  },
  {
    src: '/assets/images/portfolio/6.jpeg',
    alt: 'Sneha portrait by window light',
    caption: '07 / @SNEHA_031 PORTRAITS',
  },
  {
    src: '/assets/images/portfolio/8.jpeg',
    alt: 'Sneha by the sea in striped shirt',
    caption: '08 / COASTAL B-ROLL',
  },
]

export function ContentSection() {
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
      { threshold: 0.12 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="content"
      ref={sectionRef}
      className={`content-sec${entered ? ' in' : ''}`}
      aria-label="Content creation and visual frames"
    >
      <div className="content-top">
        <p className="content-kicker">CONTENT CREATION &amp; SOCIALS</p>
        <div className="content-header-row">
          <h2 className="content-title" data-cursor-tone="purple">
            BEHIND THE LENS
            <br />
            &amp; FEED.
          </h2>
          <div className="content-handles">
            <a
              className="content-handle"
              href="https://www.instagram.com/sneha_031?cnvx=MWgxdTllODd2Zm5wdw=="
              target="_blank"
              rel="noreferrer"
              data-cursor-interactive="true"
            >
              [ @SNEHA_031 ]
            </a>
            <a
              className="content-handle"
              href="https://www.instagram.com/sneha.ze?dmpr=NzM3Y204M2xxM2Fn"
              target="_blank"
              rel="noreferrer"
              data-cursor-interactive="true"
            >
              [ @SNEHA.ZE ]
            </a>
          </div>
        </div>
      </div>

      <div className="content-grid">
        {FRAMES.map((frame, idx) => (
          <figure
            key={frame.src}
            className="content-tile"
            style={{ '--i': idx } as CSSProperties}
          >
            <div className="content-frame" data-cursor-tone="photo">
              <img src={frame.src} alt={frame.alt} loading="lazy" />
            </div>
            <figcaption className="content-cap">{frame.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
