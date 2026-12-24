import type { PageRoute } from '@/app/routes/routes'
import '@/pages/shared/SubPage.scss'

interface ProjectCase {
  num: string
  category: string
  title: string
  summary: string
  img: string
  alt: string
}

const PROJECTS: ProjectCase[] = [
  {
    num: '01',
    category: 'GROWW // AI AUTOMATION',
    title: 'AI WORKFLOW & LLM AUTOMATION',
    summary:
      'Engineered automated AI pipelines and internal tooling during my AI Automation Internship at Groww — cutting repetitive manual ops and speeding up team delivery.',
    img: '/assets/images/portfolio/7.jpeg',
    alt: 'AI automation engineering showcase',
  },
  {
    num: '02',
    category: 'WORLDQUANT // QUANT RESEARCH',
    title: 'STATISTICAL ALPHA MODELING',
    summary:
      'Formulated, tested, and refined quantitative alpha expressions and signal research across market datasets as a Quantitative Research Consultant.',
    img: '/assets/images/portfolio/8.jpeg',
    alt: 'Quantitative research showcase',
  },
  {
    num: '03',
    category: 'DESIGN & SOCIAL // @ABHYUDAYACODINGCLUB',
    title: '#INDORIX & COMMUNITY CAMPAIGNS',
    summary:
      'Led visual design, social media handling, and event storytelling — turning campus tech initiatives into high-engagement digital moments.',
    img: '/assets/images/portfolio/2.jpeg',
    alt: 'Design and social campaign showcase',
  },
  {
    num: '04',
    category: 'CONTENT CREATION // @SNEHA_031 & @SNEHA.ZE',
    title: 'PHOTOGRAPHY, REELS & VISUAL FEED',
    summary:
      'Shot on Nikon DSLR and mobile — blending candid street frames, editorial portraits, and sharp visual direction across personal and brand channels.',
    img: '/assets/images/portfolio/4.jpeg',
    alt: 'Content creation showcase',
  },
]

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  return (
    <section className="subpage" aria-label="Selected work">
      <p className="subpage-kicker">01 — SELECTED WORK</p>
      <h1 className="subpage-title" data-cursor-tone="purple">
        WORK I&apos;M SUPER PROUD OF.
      </h1>
      <p className="subpage-lead">
        Software engineering, AI automation, quantitative research, design systems, and content
        creation — built for impact and clarity.
      </p>

      <div className="work-grid">
        {PROJECTS.map((project) => (
          <article key={project.num} className="work-card">
            <div className="work-card__media" data-cursor-tone="photo">
              <img src={project.img} alt={project.alt} loading="lazy" />
            </div>
            <div className="work-card__meta">
              <span>{project.num}</span>
              <span>{project.category}</span>
            </div>
            <h2 className="work-card__title">{project.title}</h2>
            <p className="work-card__desc">{project.summary}</p>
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
