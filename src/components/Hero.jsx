import { useFadeUp } from '../hooks/useFadeUp'
import styles from './Hero.module.css'

export default function Hero() {
  const ref = useFadeUp()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
    ) || 72
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
  }

  return (
    <section id="home" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.grid}>

          {/* ── Copy ── */}
          <div className={`${styles.content} fade-up`}>
            <p className={styles.greeting}>
              <span className={styles.greetingLine} />
              Content Writer &amp; Storyteller
            </p>

            <h1 className={styles.title}>
              Words that<br />
              <em>work as hard</em><br />
              as you do.
            </h1>

            <p className={styles.tagline}>
              Hi, I'm Bella — a content writer who turns ideas into blog posts,
              articles, social content, and gaming pieces that actually connect.
              I write for brands, blogs, and everywhere in between.
            </p>

            <div className={styles.actions}>
              <button className="btn btn-primary" onClick={() => scrollTo('work')}>
                <ArrowIcon />
                Read my work
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
                Get in touch
              </button>
            </div>

            <div className={styles.stats}>
              <Stat num="10+" label="Pieces published" />
              <Stat num="4"   label="Content formats" />
              <Stat num="100%" label="On brief, always" />
            </div>
          </div>

          {/* ── Image ── */}
          <div className={`${styles.imageWrap} fade-up`}>
            <div className={styles.imageFrame}>
              <img
                src="/bella-pfp.jpg"
                alt="Bella — Content Writer"
                loading="eager"
              />
              <div className={styles.badge}>
                <span className={styles.dot} />
                Available for projects
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function Stat({ num, label }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', fontWeight: 700, lineHeight: 1 }}>{num}</div>
      <div style={{ fontSize: '.78rem', color: 'var(--text-muted)', marginTop: 4 }}>{label}</div>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
