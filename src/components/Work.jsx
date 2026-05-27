import { useState } from 'react'
import { useFadeUp } from '../hooks/useFadeUp'
import styles from './Work.module.css'

const FILTERS = [
  { key: 'all',     label: 'All work' },
  { key: 'blog',    label: 'Blog Posts' },
  { key: 'article', label: 'Articles' },
  { key: 'social',  label: 'Social Content' },
  { key: 'gaming',  label: 'Gaming' },
]

const WORKS = [
  {
    type: 'blog',
    typeLabel: 'Blog Post',
    title: 'Why Every Brand Needs a Voice Before It Needs a Logo',
    excerpt: 'Design gets the attention, but voice is what makes people stay. This piece explores why messaging strategy should come before the mood board — with examples from brands that got it right.',
    linkLabel: 'Read piece',
  },
  {
    type: 'gaming',
    typeLabel: 'Gaming',
    title: 'The Lore Behind the Loading Screen: Storytelling in Modern Games',
    excerpt: 'From Hollow Knight and Baldur\'s Gate 3 to silent world-building — a deep dive into how today\'s best games tell stories without pausing gameplay to do it.',
    linkLabel: 'Read piece',
  },
  {
    type: 'social',
    typeLabel: 'Social Content',
    title: 'Thread Series: Things They Don\'t Tell You About Starting a Business',
    excerpt: 'A 10-part X thread series written for a founder audience — raw, real, and built to spark conversation. Each thread averaged 3x above-average engagement.',
    linkLabel: 'View threads',
  },
  {
    type: 'article',
    typeLabel: 'Article',
    title: 'The Quiet Burnout: When Productivity Culture Goes Too Far',
    excerpt: 'A long-form piece examining how hustle culture has been repackaged as self-improvement — and why recognising the difference could save your health before you even notice the problem.',
    linkLabel: 'Read article',
  },
  {
    type: 'gaming',
    typeLabel: 'Gaming',
    title: 'Is the Battle Pass Broken? A Player\'s Honest Breakdown',
    excerpt: 'From Fortnite to Halo Infinite — an opinionated, player-first review of the battle pass model: what works, what\'s predatory, and what gaming companies keep getting wrong.',
    linkLabel: 'Read piece',
  },
  {
    type: 'blog',
    typeLabel: 'Blog Post',
    title: '5 Reasons Your Content Strategy Is Costing You Readers',
    excerpt: 'Posting consistently but not growing? This practical blog post diagnoses the most common content mistakes — and explains exactly what to fix and in what order, without the jargon.',
    linkLabel: 'Read piece',
  },
  {
    type: 'social',
    typeLabel: 'Social Content',
    title: 'Brand Voice Document: Startup SaaS Client',
    excerpt: 'Full social content package for a SaaS startup — including LinkedIn posts, X threads, and a brand voice guide that their team could follow post-handoff. Tone: smart, approachable, human.',
    linkLabel: 'View samples',
  },
  {
    type: 'article',
    typeLabel: 'Article',
    title: "What Web3 Gets Right About Ownership — and What It Still Gets Wrong",
    excerpt: "A balanced, well-researched look at digital ownership models — written for a general audience who's curious but skeptical. No hype, no FUD. Just clear thinking on a complicated topic.",
    linkLabel: 'Read article',
  },
  {
    type: 'blog',
    typeLabel: 'Blog Post',
    title: 'How to Write About Money Without Boring Your Audience to Death',
    excerpt: "Finance content doesn't have to feel like a tax return. A guide to writing about money topics in a way that's engaging, accessible, and totally accurate — with real before/after examples.",
    linkLabel: 'Read piece',
  },
]

const TYPE_CLASS = {
  blog:    styles.typeBlog,
  article: styles.typeArticle,
  social:  styles.typeSocial,
  gaming:  styles.typeGaming,
}

export default function Work() {
  const [active, setActive] = useState('all')
  const ref = useFadeUp()

  const visible = active === 'all' ? WORKS : WORKS.filter((w) => w.type === active)

  return (
    <section id="work" className={styles.section} ref={ref}>
      <div className="container">
        <div className="section__header fade-up">
          <p className="section-label">Portfolio</p>
          <h2 className="section__title">Writing that speaks for itself</h2>
          <p className="section__subtitle">
            A selection of blog posts, articles, social pieces, and gaming content.
            Filter by type or browse them all.
          </p>
        </div>

        <div className={`${styles.filters} fade-up`}>
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.chip} ${active === key ? styles.chipActive : ''}`}
              onClick={() => setActive(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((w, i) => (
            <WorkCard key={i} {...w} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkCard({ type, typeLabel, title, excerpt, linkLabel }) {
  const scrollTo = () => {
    const el = document.getElementById('proof')
    if (!el) return
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
  }

  return (
    <article className={`${styles.card} fade-up`}>
      <span className={`${styles.typeTag} ${TYPE_CLASS[type]}`}>
        <Dot /> {typeLabel}
      </span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.excerpt}>{excerpt}</p>
      <button className={styles.cardLink} onClick={scrollTo}>
        {linkLabel}
        <ArrowRight />
      </button>
    </article>
  )
}

function Dot() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10">
      <circle cx="5" cy="5" r="4" fill="currentColor" opacity=".4" />
      <circle cx="5" cy="5" r="2" fill="currentColor" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
