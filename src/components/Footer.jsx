import { Link } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { navLinks, profile } from '../data/content.js'
import { copyToClipboard, useToast } from '../lib/toast.jsx'
import SectionLabel from './SectionLabel.jsx'
import Icon from './Icon.jsx'

export default function Footer() {
  const lenis = useLenis()
  const toast = useToast()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <SectionLabel>Have a project or internship in mind?</SectionLabel>
          <Link to="/contact" className="footer__big" data-cursor="Say hi">
            Let’s build something <em>great</em>
            <Icon name="arrow-up-right" />
          </Link>
        </div>

        <div className="footer__grid">
          <div>
            <h2 className="footer__heading">Navigate</h2>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer__link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">Contact</h2>
            <ul>
              <li>
                <button type="button" className="footer__link" onClick={() => copyToClipboard(profile.email, toast, 'Email copied!')}>
                  {profile.email} <Icon name="copy" />
                </button>
              </li>
              <li>
                <a href={`tel:${profile.phone.replace(/\s|-/g, '')}`} className="footer__link">{profile.phone}</a>
              </li>
              <li className="footer__muted">{profile.location}</li>
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">Socials</h2>
            <ul>
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="footer__link">
                    <Icon name={s.icon} /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer__heading">Shortcut</h2>
            <p className="footer__muted">
              Press <kbd>1</kbd> – <kbd>6</kbd> on your keyboard to jump between pages.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}.</span>
          <button type="button" className="footer__top" onClick={() => lenis?.scrollTo(0)}>
            Back to top <Icon name="arrow-up" />
          </button>
        </div>
      </div>
    </footer>
  )
}
