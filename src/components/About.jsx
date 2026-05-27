import { useFadeUp } from '../hooks/useFadeUp'
import styles from './About.module.css'

const TAGS = [
  '✍️ Blog Posts',
  '📰 Articles',
  '📱 Social Content',
  '🎮 Gaming Writing',
  '✉️ Email Copy',
  '📖 Long-form',
]

export default function About() {
  const ref = useFadeUp()

  return (
    <section id="about" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.grid}>

          {/* Image */}
          <div className={`${styles.imageCol} fade-up`}>
            <div className={styles.imageFrame}>
              <img src="/bella-pfp.jpg" alt="Bella" loading="lazy" />
            </div>
            <div className={styles.imageCard}>
              <strong>@its0xBella</strong>
              Content Writer · X
            </div>
          </div>

          {/* Text */}
          <div className="fade-up">
            <p className="section-label">About me</p>
            <h2 className={styles.title}>
              Accounting student.<br />
              Writer at <em>heart</em>.
            </h2>

            <p className={styles.text}>
              I'm Bella — someone who found that numbers and words aren't as different
              as they seem. Both tell stories. Both need precision. I just happen to love
              the word kind more.
            </p>
            <p className={styles.text}>
              I write blog posts, social content, long-form articles, and gaming pieces
              for brands, blogs, and individuals who want their ideas communicated clearly
              and engagingly. My writing is warm without being fluffy, professional without
              being stiff.
            </p>
            <p className={styles.text}>
              Whether you need a piece that ranks, content that converts, or writing that
              simply sounds like a real human wrote it — I'm your person.
            </p>

            <div className={styles.tags}>
              {TAGS.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
