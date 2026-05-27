import { useFadeUp } from '../hooks/useFadeUp'
import styles from './Proof.module.css'

const PROOFS = [
  {
    href: 'https://x.com/MDeeBoss03/status/2053903433200250913/video/1?s=46',
    gradFrom: '#2D9B8F',
    gradTo: '#1a6e66',
    emoji: '✍️',
    title: 'Content Writing Live — Piece #1',
    desc: 'Watch the writing process, research, and drafting captured in real time.',
  },
  {
    href: 'https://x.com/MDeeBoss03/status/2056377440977510516/video/1?s=46',
    gradFrom: '#c4843e',
    gradTo: '#7a5230',
    emoji: '📰',
    title: 'Article Draft — Research to Final Copy',
    desc: 'From outline to polished article — the full writing workflow on screen.',
  },
  {
    href: 'https://x.com/MDeeBoss03/status/2050804705811460335/video/1?s=46',
    gradFrom: '#4c6bb4',
    gradTo: '#6b88d4',
    emoji: '📱',
    title: 'Social Content Creation — Thread Writing',
    desc: 'Building an engaging X thread from scratch — hooks, structure, and flow.',
  },
  {
    href: 'https://x.com/MDeeBoss03/status/2045137678337818761/video/1?s=46',
    gradFrom: '#823ca0',
    gradTo: '#a855c8',
    emoji: '🎮',
    title: 'Gaming Content — In-Depth Review Writing',
    desc: 'A gaming piece being written — structure, voice, and review methodology.',
  },
]

const FEATURED = {
  href: 'https://x.com/mdeeboss03/status/2050080597691777041?s=46&t=s7CL6LopixAut_DIOUeKYQ',
  title: 'Featured Post — Full Writing Showcase',
  desc: 'A featured content piece showing end-to-end writing quality — from the opening hook through to the final call to action. This is the kind of writing you can expect on every brief, every time.',
}

export default function Proof() {
  const ref = useFadeUp()

  return (
    <section id="proof" className={styles.section} ref={ref}>
      <div className="container">
        <div className="section__header fade-up">
          <p className="section-label">Proof of Work</p>
          <h2 className="section__title">See it in action</h2>
          <p className="section__subtitle">
            Live content, threads, and writing captured in the wild —
            click any card to watch or read on X.
          </p>
        </div>

        <div className={styles.grid}>
          {PROOFS.map((p) => (
            <ProofCard key={p.href} {...p} />
          ))}

          {/* Wide featured card */}
          <a
            href={FEATURED.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.card} ${styles.cardWide} fade-up`}
          >
            <div className={styles.thumb} style={{ background: 'linear-gradient(135deg, rgba(45,155,143,.2), rgba(76,107,180,.15), rgba(130,60,160,.2))' }}>
              <PlayOverlay />
              <span className={styles.thumbEmoji}>✍️</span>
            </div>
            <div className={styles.wideBody}>
              <p className={styles.platform}><XIcon /> X (Twitter) · Featured</p>
              <h3 className={`${styles.title} ${styles.titleLg}`}>{FEATURED.title}</h3>
              <p className={`${styles.desc} ${styles.descLg}`}>{FEATURED.desc}</p>
              <span className={styles.viewLink}>
                View on X <ArrowRight />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProofCard({ href, gradFrom, gradTo, emoji, title, desc }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} fade-up`}
    >
      <div
        className={styles.thumb}
        style={{ background: `linear-gradient(135deg, ${gradFrom}26, ${gradTo}40)` }}
      >
        <PlayOverlay />
        <span className={styles.thumbEmoji}>{emoji}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.platform}><XIcon /> X (Twitter) · Video</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{desc}</p>
      </div>
    </a>
  )
}

function PlayOverlay() {
  return (
    <div className={styles.playOverlay}>
      <div className={styles.playBtn}>
        <svg viewBox="0 0 24 24" width="20" height="20" style={{ marginLeft: 3 }}>
          <path d="M8 5v14l11-7z" fill="var(--accent)" />
        </svg>
      </div>
    </div>
  )
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.636 5.903-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
