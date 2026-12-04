export default function SectionLabel({ index, children, className = '' }) {
  return (
    <p className={`section-label ${className}`}>
      <span className="section-label__line" />
      {index && <span className="section-label__index">{index}</span>}
      <span>{children}</span>
    </p>
  )
}
