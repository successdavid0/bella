import styles from './Footer.module.css'

const NAV = ['Home', 'About', 'Work', 'Proof', 'Contact']

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase())
    if (!el) return
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.logo}>Bella<span>.</span></div>

          <ul className={styles.nav}>
            {NAV.map((n) => (
              <li key={n}>
                <button onClick={() => scrollTo(n)}>{n}</button>
              </li>
            ))}
          </ul>

          <div className={styles.social}>
            <a href="https://x.com/its0xBella" target="_blank" rel="noopener" aria-label="X">
              <XIcon />
            </a>
            <a href="mailto:successdavidpraise99@gmail.com" aria-label="Email">
              <EmailIcon />
            </a>
          </div>
        </div>

        <p className={styles.copy}>
          © 2025 Bella · Content Writer · Built with ♥ and good typography
        </p>
      </div>
    </footer>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#fff">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.636 5.903-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="#fff" />
      <polyline points="22,6 12,13 2,6" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" />
    </svg>
  )
}
