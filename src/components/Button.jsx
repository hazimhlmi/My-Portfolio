import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// One button component = consistent shape, colour and hover feedback everywhere.
export default function Button({ to, href, variant = 'primary', icon = 'arrow-right', size, children, className = '', ...rest }) {
  const cls = [
    'btn',
    `btn--${variant}`,
    size && `btn--${size}`,
    !icon && 'btn--no-icon',
    icon === 'arrow-right' && 'btn--arrow',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon && (
        <span className="btn__icon">
          <Icon name={icon} />
        </span>
      )}
    </>
  )

  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button type="button" className={cls} {...rest}>{inner}</button>
}
