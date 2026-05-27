import { useState, useEffect } from 'react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import styles from './Nav.module.css'

const NAV_LINKS = [
  { id: 'home',    label: 'Home' },
  { id: 'about',   label: 'About' },
  { id: 'work',    label: 'Work' },
  { id: 'proof',   label: 'Proof' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled,     setScrolled]     = useState(false)
  const [drawerOpen,   setDrawerOpen]   = useState(false)
  const active = useScrollSpy(NAV_LINKS.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
    ) || 72
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
    setDrawerOpen(false)
  }

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <button className={styles.logo} onClick={() => scrollTo('home')}>
            Bella<span>.</span>
          </button>

          <ul className={styles.links}>
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <button
                  className={active === id ? styles.active : ''}
                  onClick={() => scrollTo(id)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <button className={`btn btn-primary ${styles.cta}`} onClick={() => scrollTo('contact')}>
            Let's talk
          </button>

          <button
            className={styles.hamburger}
            aria-label="Toggle menu"
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <span className={drawerOpen ? styles.open : ''} />
            <span className={drawerOpen ? styles.open : ''} />
            <span className={drawerOpen ? styles.open : ''} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ''}`}>
        {NAV_LINKS.map(({ id, label }) => (
          <button key={id} onClick={() => scrollTo(id)}>
            {label}
          </button>
        ))}
      </div>
    </>
  )
}
