import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/site'



interface LogoProps {
  to?: string
  subtitle?: boolean
  link?: boolean
}

export function Logo({
  to = '/',
  subtitle = false,
  link = true,
}: LogoProps) {
  const ariaLabel = `${siteConfig.name} home`

  if (!link) {
    return (
      <span className="logo" aria-hidden="true">
        <span className="logo__mark" aria-hidden="true">D</span>
        <span className="logo__text">
          <span className="logo__name">{siteConfig.name}</span>
          {subtitle ? <span className="logo__subtitle">{siteConfig.tagline}</span> : null}
        </span>
      </span>
    )
  }

  return (
    <Link to={to} className="logo" aria-label={ariaLabel}>
      <span className="logo__mark" aria-hidden="true">D</span>
      <span className="logo__text">
        <span className="logo__name">{siteConfig.name}</span>
        {subtitle ? <span className="logo__subtitle">{siteConfig.tagline}</span> : null}
      </span>
    </Link>
  )
}
