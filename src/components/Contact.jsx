import { useState } from 'react'
import { useFadeUp } from '../hooks/useFadeUp'
import styles from './Contact.module.css'

export default function Contact() {
  const ref = useFadeUp()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSubmitted(true)
    }, 1400)
  }

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.grid}>

          {/* Info */}
          <div className="fade-up">
            <p className="section-label">Get in touch</p>
            <h2 className={styles.infoTitle}>
              Have a project<br />in <em>mind?</em>
            </h2>
            <p className={styles.infoText}>
              I'd love to hear about it. Whether you need a blog post, an article,
              social content, or something more ongoing — drop me a message and
              I'll get back to you within 24 hours.
            </p>

            <div className={styles.links}>
              <ContactLink
                href="mailto:successdavidpraise99@gmail.com"
                icon={<EmailIcon />}
                label="Email"
                value="successdavidpraise99@gmail.com"
              />
              <ContactLink
                href="https://x.com/its0xBella"
                icon={<XIcon />}
                label="X (Twitter)"
                value="@its0xBella"
                external
              />
              <div className={`${styles.linkItem} ${styles.linkDisabled}`}>
                <div className={styles.linkIcon}><LinkedInIcon /></div>
                <div>
                  <div className={styles.linkLabel}>LinkedIn</div>
                  <div className={styles.linkValue}>Coming soon</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`${styles.formWrap} fade-up`}>
            {submitted ? (
              <div className={styles.success}>
                <p style={{ fontSize: '2.2rem', marginBottom: 12 }}>✉️</p>
                <p className={styles.successTitle}>Message sent!</p>
                <p className={styles.successText}>
                  Thanks for reaching out — I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className={styles.row}>
                  <FormField label="Your name" id="name">
                    <input
                      className={styles.input}
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={onChange}
                      required
                    />
                  </FormField>
                  <FormField label="Email address" id="email">
                    <input
                      className={styles.input}
                      type="email"
                      id="email"
                      name="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={onChange}
                      required
                    />
                  </FormField>
                </div>

                <FormField label="What do you need?" id="subject">
                  <select
                    className={styles.input}
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={onChange}
                  >
                    <option value="">Select a content type…</option>
                    <option>Blog post(s)</option>
                    <option>Article / long-form piece</option>
                    <option>Social content</option>
                    <option>Gaming writing</option>
                    <option>Ongoing collaboration</option>
                    <option>Something else</option>
                  </select>
                </FormField>

                <FormField label="Tell me about the project" id="message">
                  <textarea
                    className={`${styles.input} ${styles.textarea}`}
                    id="message"
                    name="message"
                    placeholder="Give me a sense of the project, the audience, and any deadlines…"
                    value={form.message}
                    onChange={onChange}
                    required
                  />
                </FormField>

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.submit}`}
                  disabled={sending}
                >
                  <SendIcon />
                  {sending ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

function FormField({ label, id, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label htmlFor={id} style={{ display: 'block', fontSize: '.82rem', fontWeight: 500, marginBottom: 8 }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function ContactLink({ href, icon, label, value, external }) {
  return (
    <a
      href={href}
      className={styles.linkItem}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <div className={styles.linkIcon}>{icon}</div>
      <div>
        <div className={styles.linkLabel}>{label}</div>
        <div className={styles.linkValue}>{value}</div>
      </div>
    </a>
  )
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="var(--accent)" width="18" height="18">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" fill="none" stroke="white" strokeWidth="1.5" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="var(--accent)" width="18" height="18">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.636 5.903-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="var(--accent)" width="18" height="18">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M14 2L2 7l5 3 3 5 4-13z" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
