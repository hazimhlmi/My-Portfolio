import { useState } from 'react'
import { profile } from '../data/content.js'
import { copyToClipboard, useToast } from '../lib/toast.jsx'
import Page from '../components/Page.jsx'
import PageHero from '../components/PageHero.jsx'
import PageNav from '../components/PageNav.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'

const SUBJECTS = ['Internship', 'Full-time job', 'Freelance project', 'Just saying hi']
const MAX_MESSAGE = 500
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || 'https://formspree.io/f/mgaywnal'
const initial = { name: '', email: '', subject: SUBJECTS[0], message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

export default function Contact() {
  const toast = useToast()
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')

  const errors = validate(values)
  const showError = (f) => touched[f] && errors[f]
  const fieldState = (f) => (showError(f) ? 'has-error' : touched[f] ? 'is-valid' : '')

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errors).length) {
      const first = ['name', 'email', 'message'].find((f) => errors[f])
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    const { name, email, subject, message } = values
    setStatus('sending')
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(), email: email.trim(), subject, message: message.trim(),
        }),
      })
      if (!response.ok) throw new Error('Contact submission failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(initial)
    setTouched({})
    setStatus('idle')
  }

  return (
    <Page className="contact">
      <PageHero
        index="05"
        label="Contact"
        title={
          <>
            Let’s build something <em>together</em>.
          </>
        }
        intro="Looking for an intern, a teammate or help with a project? Send a message — I usually reply within 24 hours."
      >
        <p className="availability" data-reveal>
          <span className="pulse" aria-hidden="true" /> {profile.availability}
        </p>
      </PageHero>

      <section className="container contact-grid">
        <div className="form-card" data-reveal>
          {status === 'sent' ? (
            <div className="form-success" role="status">
              <span className="form-success__icon">
                <Icon name="check" />
              </span>
              <h2>Message sent!</h2>
              <p>Thanks, {values.name.split(' ')[0]}. I’ll get back to you at {values.email} soon.</p>
              <Button onClick={reset} variant="outline" icon={null}>Send another message</Button>
            </div>
          ) : (
            <form className="form" noValidate onSubmit={submit}>
              <div className="form__row">
                <div className={`field ${fieldState('name')}`}>
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="e.g. Aisyah Rahman"
                    value={values.name}
                    onChange={update}
                    onBlur={blur}
                    aria-invalid={!!showError('name')}
                    aria-describedby="contact-name-error"
                  />
                  <p id="contact-name-error" className="field__error">
                    {showError('name') && (<><Icon name="alert" /> {errors.name}</>)}
                  </p>
                </div>
                <div className={`field ${fieldState('email')}`}>
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={update}
                    onBlur={blur}
                    aria-invalid={!!showError('email')}
                    aria-describedby="contact-email-error"
                  />
                  <p id="contact-email-error" className="field__error">
                    {showError('email') && (<><Icon name="alert" /> {errors.email}</>)}
                  </p>
                </div>
              </div>

              <fieldset className="field">
                <legend>What’s this about?</legend>
                <div className="chips">
                  {SUBJECTS.map((s) => (
                    <label key={s} className="chip">
                      <input type="radio" name="subject" value={s} checked={values.subject === s} onChange={update} />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className={`field ${fieldState('message')}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE}
                  placeholder="Tell me a little about the role or project…"
                  value={values.message}
                  onChange={update}
                  onBlur={blur}
                  aria-invalid={!!showError('message')}
                  aria-describedby="contact-message-error contact-message-count"
                  data-lenis-prevent
                />
                <div className="field__foot">
                  <p id="contact-message-error" className="field__error">
                    {showError('message') && (<><Icon name="alert" /> {errors.message}</>)}
                  </p>
                  <span id="contact-message-count" className="field__hint">
                    {values.message.length}/{MAX_MESSAGE}
                  </span>
                </div>
              </div>

              <div className="form__footer">
                {status === 'error' && (
                  <p role="alert">Could not send your message. Try again or email <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.</p>
                )}
                <Button type="submit" disabled={status === 'sending'} icon={status === 'sending' ? null : 'arrow-right'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </Button>
              </div>
            </form>
          )}
        </div>

        <aside className="contact-info" aria-label="Contact details">
          <div className="info-card" data-reveal>
            <span className="info-card__icon"><Icon name="mail" /></span>
            <div>
              <small>Email</small>
              <a href={`mailto:${profile.email}`}><strong>{profile.email}</strong></a>
            </div>
            <button
              type="button"
              className="info-card__action"
              onClick={() => copyToClipboard(profile.email, toast, 'Email copied!')}
              aria-label="Copy email address"
              title="Copy email"
            >
              <Icon name="copy" />
            </button>
          </div>
          <div className="info-card" data-reveal>
            <span className="info-card__icon"><Icon name="phone" /></span>
            <div>
              <small>Phone / WhatsApp</small>
              <a href={`tel:${profile.phone.replace(/\s|-/g, '')}`}><strong>{profile.phone}</strong></a>
            </div>
          </div>
          <div className="info-card" data-reveal>
            <span className="info-card__icon"><Icon name="pin" /></span>
            <div>
              <small>Location</small>
              <strong>{profile.location}</strong>
            </div>
          </div>
          <div className="info-card info-card--socials" data-reveal>
            <small>Find me online</small>
            <div className="socials">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social" aria-label={s.label} title={s.label}>
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <PageNav />
    </Page>
  )
}
