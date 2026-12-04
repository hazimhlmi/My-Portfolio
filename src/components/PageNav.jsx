import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/content.js'
import Icon from './Icon.jsx'

// Previous / next page links at the bottom of every inner page.
export default function PageNav() {
  const { pathname } = useLocation()
  const i = navLinks.findIndex((l) => l.to === pathname)
  const prev = navLinks[i - 1]
  const next = navLinks[i + 1] ?? navLinks[0]

  return (
    <nav className="page-nav container" aria-label="Page navigation">
      {prev ? (
        <Link to={prev.to} className="page-nav__link">
          <small>Previous</small>
          <strong>
            <Icon name="arrow-left" /> {prev.label}
          </strong>
        </Link>
      ) : (
        <span />
      )}
      <Link to={next.to} className="page-nav__link page-nav__link--next">
        <small>{next.to === '/' ? 'Back to start' : 'Next page'}</small>
        <strong>
          {next.label} <Icon name="arrow-right" />
        </strong>
      </Link>
    </nav>
  )
}
