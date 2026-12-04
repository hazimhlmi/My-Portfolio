import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel.jsx'
import RevealText from './RevealText.jsx'

// Shared header for inner pages: breadcrumb → label → title → intro (consistent structure).
export default function PageHero({ index, label, title, intro, children }) {
  return (
    <section className="page-hero container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{label}</span>
      </nav>
      <SectionLabel index={index}>{label}</SectionLabel>
      <RevealText as="h1" className="page-hero__title" delay={0.3}>
        {title}
      </RevealText>
      {intro && (
        <p className="page-hero__intro body-lg" data-reveal>
          {intro}
        </p>
      )}
      {children}
    </section>
  )
}
