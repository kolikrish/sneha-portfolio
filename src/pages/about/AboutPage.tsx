import type { PageRoute } from '@/app/routes/routes'
import '@/pages/shared/SubPage.scss'

const DISCIPLINES = [
  'SOFTWARE ENGINEERING',
  'AI AUTOMATION',
  'QUANT RESEARCH',
  'UI/UX DESIGN',
  'CONTENT CREATION',
  'SOCIAL MEDIA',
  'BRANDING',
]

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <section className="subpage" aria-label="About Sneha Yadav">
      <p className="subpage-kicker">02 — ABOUT</p>
      <h1 className="subpage-title" data-cursor-tone="purple">
        MEET SNEHA YADAV.
      </h1>

      <div className="about-grid">
        <img
          src="/assets/images/portfolio/6.jpeg"
          alt="Sneha Yadav portrait"
          className="about-photo"
          data-cursor-tone="photo"
        />

        <div className="about-copy">
          <p>
            I&rsquo;m <strong>Sneha Yadav</strong> &mdash; a Software Engineer, Designer, Content
            Creator, and Social Media strategist. I graduated with a <strong>B.Tech</strong> from{' '}
            <strong>Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore</strong>, where I also led
            tech and creative initiatives around <strong>@abhyudayacodingclub</strong> and{' '}
            <strong>#IndoriX</strong>.
          </p>
          <p>
            On the engineering &amp; research side, I&rsquo;ve worked as an{' '}
            <strong>AI Automation Intern at Groww</strong> building automated AI workflows, and as
            a <strong>Quantitative Research Consultant at WorldQuant</strong> modeling statistical
            alpha signals.
          </p>
          <p>
            Off the terminal, you&rsquo;ll find me behind a Nikon DSLR, designing visual identities,
            and curating feeds at{' '}
            <a
              href="https://www.instagram.com/sneha_031?cnvx=MWgxdTllODd2Zm5wdw=="
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--purple)' }}
            >
              @sneha_031
            </a>{' '}
            and{' '}
            <a
              href="https://www.instagram.com/sneha.ze?dmpr=NzM3Y204M2xxM2Fn"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--purple)' }}
            >
              @sneha.ze
            </a>
            .
          </p>

          <div className="about-tags">
            {DISCIPLINES.map((tag) => (
              <span key={tag} className="about-tag">
                {tag}
              </span>
            ))}
          </div>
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
