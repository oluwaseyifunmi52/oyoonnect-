import { BriefcaseBusiness, Ellipsis, House, Moon, Sun, Monitor, Users, Wrench, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTheme, type Theme } from '../../context/ThemeContext'
import './MobileBottomNav.css'

const destinations = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Services', to: '/services', icon: Wrench },
  { label: 'Jobs', to: '/jobs', icon: BriefcaseBusiness },
  { label: 'Community', to: '/community', icon: Users },
  { label: 'More', to: '/more', icon: Ellipsis },
] as const

function MoreMenu() {
  const { theme, setTheme } = useTheme()
  const choices: { value: Theme; icon: typeof Sun; label: string }[] = [
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'dark', icon: Moon, label: 'Dark' },
    { value: 'system', icon: Monitor, label: 'System' },
  ]
  return <section className="site-more-menu" aria-label="More DAMYRA pages">
    <header><h2>More from DAMYRA</h2><button type="button" className="site-more-close" aria-label="Close More menu"><X size={20} aria-hidden="true" /></button></header>
    <div>{[
    ['Businesses', '/businesses'], ['Watch', '/watch'], ['Messages', '/messages'], ['Wallet', '/wallet'], ['Marketplace', '/marketplace'], ['Profile', '/profile'], ['Settings', '/settings'], ['Notifications', '/notifications'],
    ].map(([label, href]) => <Link key={label} to={href}>{label}</Link>)}</div>
    <div className="site-more-theme" role="group" aria-label="Choose theme">{choices.map(({ value, icon: Icon, label }) => <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}><Icon size={17} aria-hidden="true" />{label}</button>)}</div>
    <Link className="site-more-get-started" to="/signup">Get started</Link>
  </section>
}

export function MobileBottomNav() {
  const { pathname } = useLocation()
  const [moreOpen, setMoreOpen] = useState(false)

  useEffect(() => { setMoreOpen(false) }, [pathname])

  if (pathname.startsWith('/admin')) return null

  return (
    <>
    <nav className={`site-mobile-nav${pathname === '/' ? ' site-mobile-nav--home' : ''}`} aria-label="Mobile navigation">
      {destinations.map(({ label, to, icon: Icon }) => {
        const active = label === 'More' ? ['/businesses','/business','/watch','/wallet','/profile','/settings','/messages','/marketplace','/notifications'].some((route) => pathname.startsWith(route)) : to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)
        return (
          <Link key={label} to={to} onClick={label === 'More' ? (event) => { event.preventDefault(); setMoreOpen((open) => !open) } : () => setMoreOpen(false)} className={active || (label === 'More' && moreOpen) ? 'is-active' : undefined} aria-current={active ? 'page' : undefined} aria-expanded={label === 'More' ? moreOpen : undefined}>
            <span className="site-mobile-nav__icon"><Icon size={20} aria-hidden="true" />
            </span>
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
    {moreOpen && <><button className="site-more-scrim" aria-label="Close more menu" onClick={() => setMoreOpen(false)} /><div className="site-more-menu-container" onClick={(event) => { if ((event.target as HTMLElement).closest('.site-more-close')) setMoreOpen(false) }}><MoreMenu /></div></>}
    </>
  )
}

export default MobileBottomNav
