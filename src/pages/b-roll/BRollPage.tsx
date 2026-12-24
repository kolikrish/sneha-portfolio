import type { PageRoute } from '@/app/routes/routes'
import '@/pages/shared/SubPage.scss'

const NOTES = [
  {
    num: '01',
    title: 'SVVV INDORE CAMPUS NIGHTS',
    note: 'Late-evening fests, confetti on red carpets, and building memories during B.Tech.',
    img: '/assets/images/portfolio/1.jpeg',
  },
  {
    num: '02',
    title: '@ABHYUDAYACODINGCLUB · #INDORIX',
    note: 'Whiteboard planning, coding club budgets, and shipping student tech events from scratch.',
    img: '/assets/images/portfolio/2.jpeg',
  },
  {
    num: '03',
    title: 'CREW & EVENT DIRECTION',
    note: 'Monochrome team frames — matching shirts, sunglasses, and high-energy execution.',
    img: '/assets/images/portfolio/3.jpeg',
  },
  {
    num: '04',
    title: 'NIKON MIRROR CHECKS',
    note: 'Winter hoodies, DSLR strapped in, and testing light before shooting.',
    img: '/assets/images/portfolio/4.jpeg',
  },
  {
    num: '05',
    title: 'MUMBAI KAALI-PEELI FRAMES',
    note: 'Double-decker buses and city motion during internship days.',
    img: '/assets/images/portfolio/7.jpeg',
  },
  {
    num: '06',
    title: 'COASTAL GOLDEN HOUR',
    note: 'Slowing down by the water between builds, shoots, and edits.',
    img: '/assets/images/portfolio/8.jpeg',
  },
]

interface BRollPageProps {
  onNavigate: (route: PageRoute) => void
}

export function BRollPage({ onNavigate }: BRollPageProps) {
  return (
    <section className="subpage" aria-label="B-Roll">
      <p className="subpage-kicker">03 — B-ROLL</p>
      <h1 className="subpage-title" data-cursor-tone="purple">
        B-ROLL &amp; OUTTAKES.
      </h1>
      <p className="subpage-lead">
        Camera-roll frames, campus nights, Mumbai transit, and behind-the-scenes snapshots from{' '}
        <strong>@sneha_031</strong> and <strong>@sneha.ze</strong>.
      </p>

      <div className="broll-grid">
        {NOTES.map((item) => (
          <article key={item.num} className="broll-card">
            <div
              className="work-card__media"
              style={{ marginBottom: '8px' }}
              data-cursor-tone="photo"
            >
              <img
                src={item.img}
                alt={item.title}
                style={{ objectPosition: 'center 22%' }}
                loading="lazy"
              />
            </div>
            <span className="broll-card__num">{item.num}</span>
            <h2 className="broll-card__title">{item.title}</h2>
            <p className="broll-card__note">{item.note}</p>
          </article>
        ))}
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
