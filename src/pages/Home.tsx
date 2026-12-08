import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Bell, BriefcaseBusiness, Building2, ChevronDown, ChevronRight,
  CreditCard, FileWarning, HeartHandshake, Home as HomeIcon, KeyRound, LogOut, MapPin,
  MessageCircle, Search, Share2, ShoppingBag, Users, Wallet, Clapperboard,
  Zap, Gamepad2, Smartphone, Wifi, GraduationCap, X, Monitor, type LucideIcon,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { PublicLayout } from '../components/Layout'
import { AppLayout } from '../components/layout/AppShell'
import { useAuth } from '../context/AuthContext'
import { useTheme, type Theme } from '../context/ThemeContext'
import { nigerianStates } from '../data/nigeriaLocations'
import { getSavedState, saveState } from '../utils/savedState'
import { relativeTime } from '../data/homeDashboard'
import type { HomeEvent, HomeNotification, HomeUpdate, HomeUser } from '../data/homeDashboard'
import { communityReportsService } from '../services/communityReportsService'
import { siteConfig } from '../config/site'
import { categories } from '../data/categories'
import './HomeDashboard.css'

const problemChips = [['My pipe is leaking', 'Plumber'], ['My wiring is faulty', 'Electrician'], ['My inverter stopped', 'Solar and inverter'], ['I need furniture', 'Carpenter'], ['My gate is broken', 'Welder'], ['My clothes need washing', 'Laundry']]

const primaryLinks: { label: string; to: string; icon: LucideIcon }[] = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Jobs', to: '/jobs', icon: BriefcaseBusiness },
  { label: 'Businesses', to: '/businesses', icon: Building2 },
  { label: 'Community', to: '/community', icon: Users },
  { label: 'Watch', to: '/watch', icon: Clapperboard },
  { label: 'Messages', to: '/messages', icon: MessageCircle },
  { label: 'Services', to: '/services', icon: CreditCard },
  { label: 'Wallet', to: '/wallet', icon: Wallet },
]

const homeServices: { label: string; description: string; to: string; icon: LucideIcon }[] = [
  { label: 'Data Bundles', description: 'Browse network plans', to: '/services/data', icon: Wifi },
  { label: 'Airtime', description: 'Top up a mobile line', to: '/services/airtime', icon: Smartphone },
  { label: 'Electricity', description: 'Utility payments', to: '/services/electricity', icon: Zap },
  { label: 'TV Subscriptions', description: 'Explore TV services', to: '/services/tv', icon: Clapperboard },
  { label: 'Education', description: 'Education services', to: '/services/education', icon: GraduationCap },
  { label: 'Recharge PIN', description: 'PIN products', to: '/services/recharge-pin', icon: KeyRound },
  { label: 'Digital Products', description: 'Browse digital items', to: '/services/digital-products', icon: Monitor },
  { label: 'Games', description: 'Games and entertainment', to: '/services/games', icon: Gamepad2 },
  { label: 'Social Media', description: 'Social media services', to: '/services/social-media', icon: Share2 },
  { label: 'Wallet', description: 'Wallet and transactions', to: '/wallet', icon: Wallet },
]

const homeDestinations: { title: string; description: string; to: string; icon: LucideIcon; tint: 'green' | 'teal' | 'orange' | 'red' | 'purple' }[] = [
  { title: 'Nearby places', description: 'Find trusted services and places around you.', to: '/nearby', icon: MapPin, tint: 'green' },
  { title: 'Jobs & careers', description: 'Explore local openings and career opportunities.', to: '/jobs', icon: BriefcaseBusiness, tint: 'teal' },
  { title: 'Local marketplace', description: 'Buy and sell products and services nearby.', to: '/marketplace', icon: ShoppingBag, tint: 'orange' },
  { title: 'Community reports', description: 'See local issues and community updates.', to: '/community', icon: FileWarning, tint: 'red' },
  { title: 'Get help', description: 'Find support and helpful local resources.', to: '/community/help', icon: HeartHandshake, tint: 'teal' },
  { title: 'Games & community', description: 'Play, chat and connect with neighbors.', to: '/messages', icon: Gamepad2, tint: 'purple' },
]

const quickActions: { label: string; to: string; icon: LucideIcon; tint: 'green' | 'teal' | 'orange'; protected?: boolean }[] = [
  { label: 'Post a Job', to: '/jobs/post', icon: BriefcaseBusiness, tint: 'green', protected: true },
  { label: 'List a Business', to: '/business/register', icon: Building2, tint: 'teal', protected: true },
  { label: 'Report an Issue', to: '/community/report', icon: FileWarning, tint: 'orange', protected: true },
]

const footerExploreLinks = [
  { label: 'Jobs', to: '/jobs' },
  { label: 'Businesses', to: '/businesses' },
  { label: 'Community', to: '/community' },
  { label: 'Services', to: '/services' },
]

const footerCategoryLinks = [
  { label: 'Plumbing', slug: 'plumbing' },
  { label: 'Electrical', slug: 'electrical' },
  { label: 'Solar and inverter', slug: 'solar' },
  { label: 'Carpentry', slug: 'carpentry' },
]

function formatEventDate(value: string) {
  const date = new Date(value)
  return { month: date.toLocaleDateString('en-NG', { month: 'short' }).toUpperCase(), day: date.toLocaleDateString('en-NG', { day: '2-digit' }) }
}

function formatEventTime(start: string, end: string) {
  const format = (value: string) => new Date(value).toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' })
  return `${format(start)} â€“ ${format(end)}`
}

function initials(name?: string) {
  return name?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'U'
}

// Mobile feature cards: same six destinations, relabelled/reordered per the
// wide-screen source of truth. Each maps to an existing route â€” none invented.
const mobileDestinations: { label: string; description: string; to: string; icon: LucideIcon; chip: 'green' | 'teal' | 'orange' | 'red' | 'purple' }[] = [
  { label: 'Nearby places', description: 'Find trusted services and places around you.', to: '/nearby', icon: MapPin, chip: 'green' },
  { label: 'Jobs & careers', description: 'Explore local openings and career opportunities.', to: '/jobs', icon: BriefcaseBusiness, chip: 'teal' },
  { label: 'Local marketplace', description: 'Buy and sell products and services nearby.', to: '/marketplace', icon: ShoppingBag, chip: 'orange' },
  { label: 'Community reports', description: 'See local issues and community updates.', to: '/community', icon: FileWarning, chip: 'red' },
  { label: 'Get help', description: 'Find support and helpful local resources.', to: '/community/help', icon: HeartHandshake, chip: 'teal' },
  { label: 'Games & community', description: 'Play, chat and connect with neighbors.', to: '/messages', icon: Gamepad2, chip: 'purple' },
]

const mobileQuickActions: { label: string; to?: string; icon: LucideIcon; chip: 'green' | 'teal' | 'orange' | 'red' | 'purple'; protected?: boolean; invite?: boolean }[] = [
  { label: 'Post a Job', to: '/jobs/post', icon: BriefcaseBusiness, chip: 'green', protected: true },
  { label: 'List a Business', to: '/business/register', icon: Building2, chip: 'teal', protected: true },
  { label: 'Report an Issue', to: '/community/report', icon: FileWarning, chip: 'orange', protected: true },
  { label: 'Invite Friends', icon: Share2, chip: 'purple', invite: true },
]

function Home() {
  const { isAuthenticated, user: authUser, logout: authLogout } = useAuth()
  const { theme, setTheme } = useTheme()
  const navigationMode = authUser?.role === 'business_owner'
    ? 'business'
    : authUser?.role === 'service_provider'
      ? 'provider'
      : 'platform'
  const navigate = useNavigate()
  const location = useLocation()
  const [selectedLocation, setSelectedLocation] = useState(getSavedState)
  const [locationFailed, setLocationFailed] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationRequested, setLocationRequested] = useState(false)
  const [query, setQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 760)
  const user = authUser as HomeUser | null
  const [notifications, setNotifications] = useState<HomeNotification[]>([])
  const [updates, setUpdates] = useState<HomeUpdate[]>([])
  const [events] = useState<HomeEvent[]>([])
  const [updatesLoading, setUpdatesLoading] = useState(true)
  const [updatesError, setUpdatesError] = useState(false)
  const [updatesReloading, setUpdatesReloading] = useState(false)
  const loading = { user: false, notifications: false, updates: updatesLoading, events: false }
  const errors: Record<string, boolean> = { updates: updatesError }
  const bellRef = useRef<HTMLDivElement>(null)
  const userRef = useRef<HTMLDivElement>(null)
  const unreadCount = notifications.filter((item) => !item.read).length

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth <= 760)
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  const loadSection = useCallback(async (section?: string, isRetry = false) => {
    if (section && section !== 'updates') return
    if (isRetry) { setUpdatesReloading(true); setUpdatesError(false) }
    else { setUpdatesLoading(true); setUpdatesError(false) }
    try {
      const reports = await communityReportsService.getRecent(3)
      setUpdates(reports.map((report) => ({
        id: report.id,
        category: 'Community',
        title: report.title,
        description: report.excerpt || report.description,
        location: [report.location.town, report.location.state].filter(Boolean).join(', '),
        state: report.location.state,
        createdAt: report.createdAt,
        href: `/community/report/${report.id}`,
        image: report.image || report.images?.[0] || '',
      })))
    } catch {
      setUpdatesError(true)
    } finally {
      setUpdatesLoading(false)
      setUpdatesReloading(false)
    }
  }, [])

  useEffect(() => { void loadSection('updates') }, [loadSection])

  const requestLocation = () => {
    setLocationRequested(true)
    if (!navigator.geolocation) { setLocationFailed(true); return }
    setLocationLoading(true)
    navigator.geolocation.getCurrentPosition(() => { setLocationFailed(false); setLocationLoading(false) }, () => { setLocationFailed(true); setLocationLoading(false) }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 })
  }

  useEffect(() => {
    const closeOnOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (!bellRef.current?.contains(target)) setNotificationsOpen(false)
      if (!userRef.current?.contains(target)) setUserMenuOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNotificationsOpen(false); setUserMenuOpen(false); setInviteOpen(false)
      }
    }
    document.addEventListener('mousedown', closeOnOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => { document.removeEventListener('mousedown', closeOnOutside); document.removeEventListener('keydown', closeOnEscape) }
  }, [])

  const filteredEvents = useMemo(() => events.filter((event) => selectedLocation === 'All Nigeria' || event.state?.toLowerCase() === selectedLocation.toLowerCase()), [events, selectedLocation])
  const filteredUpdates = useMemo(() => updates.filter((item) => selectedLocation === 'All Nigeria' || item.state?.toLowerCase() === selectedLocation.toLowerCase()), [updates, selectedLocation])
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (selectedLocation !== 'All Nigeria') params.set('state', selectedLocation)
    navigate(`/search?${params.toString()}`)
  }

  const updateState = (state: string) => { setSelectedLocation(state); saveState(state) }

  const goTo = (to: string, protectedAction = false) => {
    if (protectedAction && !user) {
      navigate(`/login?redirect=${encodeURIComponent(to)}`)
      return
    }
    navigate(to)
  }

  const markAllRead = () => setNotifications((items) => items.map((item) => ({ ...item, read: true })))
  const logout = async () => { await authLogout(); setUserMenuOpen(false); navigate('/login') }
  const copyReferral = async () => {
    const link = `${window.location.origin}/signup?ref=damyra`
    try { await navigator.clipboard.writeText(link); setCopied(true); window.setTimeout(() => setCopied(false), 1800) } catch { setCopied(false) }
  }

  const renderSkeletons = (count: number, className: string) => <div className={className}>{Array.from({ length: count }, (_, index) => <div className="home-skeleton" key={index} aria-hidden="true" />)}</div>

  // ---------------- Desktop content (existing layout, preserved) ----------------
  const homeDesktop = (
    <div className={'home-app ' + (isAuthenticated ? 'home-app--authenticated' : 'home-app--public')}>
      <header className="home-mobile-header">
        <Link to="/" className="home-mobile-brand" aria-label="DAMYRA home">
          <span className="home-brand-mark" aria-hidden="true">D</span>
          <span><strong>DAMYRA</strong><small>Nigeria, Connected.</small></span>
        </Link>
        {!isAuthenticated && <Link to="/login" className="home-mobile-sign-in">Sign in</Link>}
      </header>

      <aside className="home-sidebar" aria-label="Main navigation">
        <Link to="/" className="home-brand" aria-label="DAMYRA home">
          <span className="home-brand-mark" aria-hidden="true">D</span>
          <span><strong>DAMYRA</strong><small>Nigeria, Connected.</small></span>
        </Link>
        <nav className="home-primary-nav" aria-label="Primary">
          {primaryLinks.map(({ label, to, icon: Icon }) => (
            <Link key={label} to={to} className={'home-nav-link' + (location.pathname === to || (to !== '/' && location.pathname.startsWith(to)) ? ' is-active' : '')} aria-current={location.pathname === to ? 'page' : undefined}>
              <Icon size={21} aria-hidden="true" /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="home-sidebar-spacer" />
        <fieldset className="home-theme-switch" aria-label="Choose colour theme">
          <legend>Theme</legend>
          {(['light', 'dark', 'system'] as Theme[]).map((value) => <button type="button" key={value} aria-pressed={theme === value} onClick={() => setTheme(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}
        </fieldset>
        {isAuthenticated
          ? <div className="home-sidebar-account"><Link to="/profile">My account</Link><button type="button" onClick={() => void logout()}>Sign out</button></div>
          : <div className="home-sidebar-account"><Link to="/login">Sign in</Link><Link className="home-sidebar-join" to="/signup">Get started</Link></div>}
      </aside>

      <div className="home-workspace">
        {isAuthenticated && <header className="home-topbar">
          <form className="home-top-search" onSubmit={submitSearch} role="search">
            <Search size={18} aria-hidden="true" />
            <input aria-label="Search jobs, businesses and community" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search anywhere in Nigeria..." />
            {query && <button type="button" className="home-clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
          </form>
          <div className="home-top-actions">
            <div className="home-popover-anchor" ref={bellRef}>
              <button className="home-icon-button home-notification-button" aria-label={'Notifications, ' + unreadCount + ' unread'} aria-expanded={notificationsOpen} onClick={() => { setNotificationsOpen((value) => !value); setUserMenuOpen(false) }}><Bell size={19} />{unreadCount > 0 && <span className="home-notification-count">{unreadCount}</span>}</button>
              {notificationsOpen && <div className="home-popover home-notification-popover"><div className="home-popover-heading"><strong>Notifications</strong><button type="button" onClick={markAllRead}>Mark all as read</button></div>{notifications.slice(0, 3).map((item) => <Link className={'home-notification-item' + (item.read ? '' : ' is-unread')} key={item.id} to={item.href} onClick={() => setNotifications((rows) => rows.map((row) => row.id === item.id ? { ...row, read: true } : row))}><span className="home-notification-dot" /><span><strong>{item.title}</strong><small>{item.body}</small><em>{relativeTime(item.createdAt)}</em></span></Link>)}<Link className="home-popover-footer" to="/notifications">View all notifications <ChevronRight size={15} /></Link></div>}
            </div>
            <span className="home-top-divider" />
            <div className="home-popover-anchor" ref={userRef}>
              <button className="home-user-trigger" aria-expanded={userMenuOpen} onClick={() => { setUserMenuOpen((value) => !value); setNotificationsOpen(false) }}>{user?.avatar ? <img src={user.avatar} alt="" /> : <span className="home-guest-icon"><Users size={18} aria-hidden="true" /></span>}<span><strong>{user?.name ?? 'Welcome'}</strong><small>{user?.role ?? 'Guest'}</small></span><ChevronDown size={15} /></button>
              {userMenuOpen && <div className="home-popover home-user-popover">{user ? <><Link to="/profile" onClick={() => setUserMenuOpen(false)}>View Profile</Link><Link to="/settings" onClick={() => setUserMenuOpen(false)}>Settings</Link><Link to="/community/wallet" onClick={() => setUserMenuOpen(false)}>Wallet</Link><Button variant="ghost" size="sm" onClick={logout} className="home-user-popover__signout" fullWidth><LogOut size={17} aria-hidden="true" /><span>Sign out</span></Button></> : <Link to="/login" onClick={() => setUserMenuOpen(false)}>Sign in</Link>}</div>}
            </div>
          </div>
        </header>}

        <main className="home-main" id="main-content">
          <div className="home-hero-location">
          <div className="home-center-column">
            <section className="home-hero" aria-label="Find what you need across Nigeria">
              <div className="home-mobile-hero-content">
                <div className="home-hero-location-label"><MapPin size={18} aria-hidden="true" /><span>Nigeria</span></div>
                <h1>Nigeria, Connected.</h1>
                <p className="home-mobile-hero-copy">Discover local services, jobs, businesses and community updates near you.</p>
                <form className="home-mobile-hero-search" role="search" onSubmit={submitSearch}>
                  <label className="home-search-query"><Search size={20} aria-hidden="true" /><input aria-label="Search DAMYRA" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What do you need?" /></label>
                  <span className="home-search-divider" aria-hidden="true" />
                  <label className="home-state-picker"><MapPin size={18} aria-hidden="true" /><span className="sr-only">Choose a state</span><select aria-label="Choose a state" value={selectedLocation} onChange={(event) => updateState(event.target.value)}><option>All Nigeria</option>{nigerianStates.map((state) => <option key={state.id} value={state.name}>{state.name === 'Federal Capital Territory' ? 'Abuja (FCT)' : state.name}</option>)}</select></label>
                  <button type="submit">Search</button>
                </form>
              </div>
            </section>

            <div className={'home-location-notice' + (locationFailed ? ' is-error' : '')} role="status">
              <p>{locationFailed ? "We couldn't get your live location, so some places may be missing. Choosing your state helps." : 'Choosing your state helps us show places near you.'}</p>
              <button type="button" onClick={requestLocation} disabled={locationLoading}>{locationLoading ? 'Finding youâ€¦' : locationFailed || locationRequested ? 'Try location again' : 'Use my location'}</button>
            </div>

            <section className="home-needs-section" aria-labelledby="home-needs-title">
              <header className="home-needs-heading"><h2 id="home-needs-title">What brings you here?</h2></header>
              <div className="home-features">
                {homeDestinations.map(({ title, description, to, icon: Icon, tint }) => (
                  <Link key={title} to={to} className={'home-feature-card home-feature-card--' + tint}>
                    <span className={'home-feature-tile home-feature-tile--' + tint} aria-hidden="true"><Icon className="home-feature-icon" size={22} /></span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                    <span className="home-feature-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="home-how-section" aria-labelledby="home-how-title">
              <h2 id="home-how-title">How DAMYRA works</h2>
              <ol>
                <li><span>1</span><div><strong>Say what you need.</strong><p>Type it, or tap what's wrong.</p></div></li>
                <li><span>2</span><div><strong>See people near you.</strong><p>Pick your state to narrow the list.</p></div></li>
                <li><span>3</span><div><strong>Reach out directly.</strong><p>Message them and agree terms yourselves.</p></div></li>
              </ol>
            </section>

            <section className="home-around-section" aria-labelledby="home-around-title">
              <h2 id="home-around-title">Around you</h2>
              <div className="home-lower-grid">
                <section className="home-panel home-updates-panel" aria-labelledby="home-news-title">
                  <header className="home-panel-heading"><div><span className="home-section-eyebrow">AROUND NIGERIA</span><h3 id="home-news-title">Latest Updates</h3></div><Link to="/community">View all <ArrowRight size={15} aria-hidden="true" /></Link></header>
                  {loading.updates || updatesReloading ? renderSkeletons(2, 'home-update-list') : errors.updates ? <div className="home-error-state" role="alert"><p>We can't load updates right now. Please try again.</p><button type="button" onClick={() => void loadSection('updates', true)} disabled={updatesReloading}>{updatesReloading ? 'Loadingâ€¦' : 'Try again'}</button></div> : filteredUpdates.length ? <div className="home-update-list">{filteredUpdates.slice(0, 3).map((item) => <Link className="home-update-row" to={item.href} key={item.id}>{item.image && <img src={item.image} alt="" loading="lazy" />}<span className="home-update-info"><span className="home-category-tag">{item.category}</span><strong>{item.title}</strong><small>{item.description} Â· {item.location}</small></span><time>{relativeTime(item.createdAt)}</time></Link>)}</div> : <div className="home-empty-state"><p>No updates are available for this area yet.</p><Link to="/community">Visit Community</Link></div>}
                </section>
                <section className="home-panel home-events-panel" aria-labelledby="home-gatherings-title">
                  <header className="home-panel-heading"><div><span className="home-section-eyebrow">CONNECT LOCALLY</span><h3 id="home-gatherings-title">Upcoming Events</h3></div><Link to="/community/events">View all <ArrowRight size={15} aria-hidden="true" /></Link></header>
                  {loading.events ? renderSkeletons(2, 'home-event-list') : filteredEvents.length ? <div className="home-event-list">{filteredEvents.map((event) => { const date = formatEventDate(event.startsAt); return <Link className="home-event-row" to={event.href} key={event.id}><span className="home-event-date"><small>{date.month}</small><strong>{date.day}</strong></span><span className="home-event-info"><strong>{event.title}</strong><small><MapPin size={13} aria-hidden="true" /> {event.venue} Â· {event.location}</small><em>{formatEventTime(event.startsAt, event.endsAt)}</em></span><ChevronRight size={18} aria-hidden="true" /></Link> })}</div> : <div className="home-empty-state"><p><strong>No upcoming events yet</strong><span>Check back for local community gatherings.</span></p><Link to="/community/events">Plan a gathering</Link></div>}
                </section>
              </div>
            </section>

            <section className="home-promo-card" aria-labelledby="home-promo-title">
              <span className="home-section-eyebrow">STRONGER TOGETHER</span>
              <h2 id="home-promo-title">A better Nigeria starts here</h2>
              <p>Find opportunities, support local businesses and build a stronger community.</p>
              <Link to="/signup" className="home-promo-join">Be part of DAMYRA <ArrowRight size={17} aria-hidden="true" /></Link>
            </section>
          </div>
          <aside className="home-right-rail home-right-rail--top" aria-label="Your profile and community actions">
            <section className="home-profile-card">
              <span className="home-section-eyebrow">YOUR PROFILE</span>
              <div className="home-profile-content">
                <span className="home-profile-avatar" aria-hidden="true">{user?.avatar ? <img src={user.avatar} alt="" /> : initials(user?.name)}</span>
                <div className="home-profile-copy">
                  <h2>{user?.name ?? 'Welcome to DAMYRA'}</h2>
                  <p>{user ? 'Manage your DAMYRA profile' : 'Sign in to manage your profile'}</p>
                </div>
              </div>
              <Link to={user ? '/profile' : '/login'} className="home-profile-link">View profile <ArrowRight size={17} aria-hidden="true" /></Link>
            </section>
            <section className="home-panel home-actions-panel">
              <span className="home-section-eyebrow">GET THINGS DONE</span>
              <header className="home-panel-heading"><h2>Quick Actions</h2></header>
              <div className="home-actions-list">
                {quickActions.map(({ label, to, icon: Icon, tint, protected: protectedAction }) => <button key={label} type="button" className="home-action-row" onClick={() => goTo(to, protectedAction)}><span className={'home-action-tile home-action-tile--' + tint} aria-hidden="true"><Icon size={19} /></span><span>{label}</span><ChevronRight size={18} aria-hidden="true" /></button>)}
                <button type="button" className="home-action-row" onClick={() => setInviteOpen(true)}><span className="home-action-tile home-action-tile--purple" aria-hidden="true"><Share2 size={19} /></span><span>Invite Friends</span><ChevronRight size={18} aria-hidden="true" /></button>
              </div>
            </section>
            <section className="home-panel home-recent-panel">
              <span className="home-section-eyebrow">YOUR COMMUNITY</span>
              <header className="home-panel-heading"><h2>Recent Activity</h2></header>
              <div className="home-recent-empty"><p>No recent activity yet. Things you do on DAMYRA will show up here.</p></div>
              <Link className="home-recent-link" to="/notifications">View all notifications <ArrowRight size={16} aria-hidden="true" /></Link>
            </section>
          </aside>
          </div>

        </main>

        <footer className="home-footer">
          <div className="home-footer-grid">
            <section className="home-footer-brand-block"><Link to="/" className="home-footer-brand">DAMYRA</Link><p>{siteConfig.description}</p><a href={'mailto:' + siteConfig.email}>{siteConfig.email}</a><a href={'tel:' + siteConfig.phone.replaceAll(' ', '')}>{siteConfig.phone}</a></section>
            <nav aria-label="Explore DAMYRA"><h2>Explore</h2>{footerExploreLinks.map(({ label, to }) => <Link key={label} to={to}>{label}</Link>)}</nav>
            <nav aria-label="Popular services"><h2>Popular services</h2>{footerCategoryLinks.map(({ label, slug }) => {
              const category = categories.find((item) => item.slug === slug)
              return category ? <Link key={slug} to={`/search?category=${category.slug}`}>{label}</Link> : null
            })}</nav>
            <nav aria-label="Popular states"><h2>Popular states</h2>{['Lagos', 'Federal Capital Territory', 'Oyo', 'Rivers'].map((state) => <Link key={state} to={'/search?state=' + encodeURIComponent(state)}>{state === 'Federal Capital Territory' ? 'Abuja (FCT)' : state}</Link>)}<Link to="/search">All 36 states and FCT</Link></nav>
          </div>
          <div className="home-footer-bottom"><span>&copy; 2026 DAMYRA. All rights reserved.</span><nav aria-label="Legal"><Link to="/help">Help</Link><Link to="/terms">Terms of Service</Link><Link to="/privacy">Privacy Policy</Link></nav></div>
        </footer>
      </div>

      {inviteOpen && <div className="home-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setInviteOpen(false) }}><section className="home-invite-modal" role="dialog" aria-modal="true" aria-labelledby="home-invite-title"><button className="home-modal-close" aria-label="Close invite dialog" onClick={() => setInviteOpen(false)}><X size={19} /></button><span className="home-invite-icon"><Share2 size={22} /></span><h2 id="home-invite-title">Invite your people</h2><p>Good things happen when we build Nigeria together. Share your link with friends.</p><div className="home-referral-link"><span>damyra.ng/signup?ref=damyra</span><button onClick={() => void copyReferral()}>{copied ? 'Copied!' : 'Copy link'}</button></div><div className="home-share-buttons"><a href={'https://wa.me/?text=' + encodeURIComponent(window.location.origin + '/signup?ref=damyra')} target="_blank" rel="noreferrer">WhatsApp</a><a href={'https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.origin + '/signup?ref=damyra')} target="_blank" rel="noreferrer">Share on X</a></div></section></div>}
    </div>
  )

  // ---------------- Mobile content (new stacked layout) ----------------
  const homeMobile = (
    <div className="home-app home-app--mobile">
      <header className="home-mobile-header">
        <Link to="/" className="home-mobile-brand" aria-label="DAMYRA home">
          <span className="home-brand-mark" aria-hidden="true">D</span>
          <span><strong>DAMYRA</strong></span>
        </Link>
        {!isAuthenticated && <Link to="/login" className="home-mobile-sign-in">Sign in</Link>}
      </header>

      <main className="home-mobile-main" id="main-content">
        {/* Hero card â€” aerial photo with dark green overlay */}
        <section className="home-mobile-hero" aria-label="Find what you need across Nigeria">
          <div className="hero-media">
            <img src="/images/damyra-hero.jpg" alt="" className="hero-image" aria-hidden="true" />
            <div className="hero-overlay" />
          </div>
          <div className="hero-body">
            <span className="hero-pill"><MapPin size={14} aria-hidden="true" /> Nigeria</span>
            <h1 className="hero-title"><span>Nigeria,</span><span>Connected.</span></h1>
            <p className="hero-copy">Discover local services, jobs, businesses and community updates near you.</p>
            <form className="hero-search" onSubmit={submitSearch} role="search">
              <Search size={18} aria-hidden="true" />
              <input aria-label="Search DAMYRA" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={window.matchMedia('(max-width: 359px)').matches ? 'Search' : 'What do you need?'} />
              <div className="hero-divider" aria-hidden="true" />
              <label className="hero-state-picker"><MapPin size={14} aria-hidden="true" /><select aria-label="Choose a state" value={selectedLocation} onChange={(event) => updateState(event.target.value)}><option>All Nigeria</option>{nigerianStates.map((state) => <option key={state.id} value={state.name}>{state.name === 'Federal Capital Territory' ? 'Abuja (FCT)' : state.name}</option>)}</select></label>
            </form>
          </div>
        </section>

        {/* Profile card â€” directly under the hero */}
        <section className="home-mobile-profile" aria-label="Your profile">
          <div className="profile-header">
            <span className="profile-label">YOUR PROFILE</span>
            {isAuthenticated && user ? (
              <>
                <div className="profile-avatar">
                  {user.avatar ? <img src={user.avatar} alt="" className="profile-image" /> : <span className="profile-initial">{initials(user.name)}</span>}
                </div>
                <div className="profile-info">
                  <strong className="profile-name">{user.name}</strong>
                  <span className="profile-sub">Tap to view and manage your profile</span>
                </div>
                <Link to="/profile" className="profile-link">View <ArrowRight size={15} aria-hidden="true" /></Link>
              </>
            ) : (
              <>
                <div className="profile-avatar profile-guest"><span className="profile-initial">U</span></div>
                <div className="profile-info">
                  <strong className="profile-name">Welcome to DAMYRA</strong>
                  <span className="profile-sub">Sign in to manage your profile</span>
                </div>
                <Link to="/login" className="profile-link">View <ArrowRight size={15} aria-hidden="true" /></Link>
              </>
            )}
          </div>
        </section>

        {/* Feature cards â€” two per row, three rows */}
        <section className="home-mobile-needs" aria-label="Featured destinations">
          <div className="home-mobile-features">
            {mobileDestinations.map(({ label, description, to, icon: Icon, chip }) => (
              <Link key={label} to={to} className="home-mobile-feature-card">
                <span className={`home-mobile-feature-tile home-mobile-feature-tile--${chip}`} aria-hidden="true"><Icon size={20} /></span>
                <strong className="home-mobile-feature-title">{label}</strong>
                <p className="home-mobile-feature-desc">{description}</p>
                <span className="home-mobile-feature-arrow"><ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* STRONGER TOGETHER banner */}
        <section className="home-mobile-promo" aria-labelledby="home-mobile-promo-title">
          <div className="promo-media">
            <img src="/images/damyra-hero.jpg" alt="" className="promo-image" aria-hidden="true" />
            <div className="promo-overlay" />
          </div>
          <div className="promo-body">
            <span className="promo-eyebrow">STRONGER TOGETHER</span>
            <h2 id="home-mobile-promo-title" className="promo-title">A better Nigeria starts here</h2>
            <p className="promo-copy">Find opportunities, support local businesses and build a stronger community.</p>
            {isAuthenticated ? null : (
            <Link to={isAuthenticated ? '/community' : '/signup'} className="promo-button">Be part of DAMYRA <ArrowRight size={17} aria-hidden="true" /></Link>
            )}
          </div>
        </section>

        {/* Around you â€” Latest Updates + Upcoming Events */}
        <section className="home-mobile-around" aria-labelledby="home-mobile-around-title">
          <h2 id="home-mobile-around-title">Around you</h2>
          <div className="home-mobile-section-grid">
            <section className="home-mobile-panel home-mobile-updates" aria-labelledby="home-mobile-news-title">
              <header className="home-mobile-panel-heading"><span className="home-mobile-eyebrow">AROUND NIGERIA</span><h3 id="home-mobile-news-title">Latest Updates</h3><Link to="/community">View all <ArrowRight size={15} aria-hidden="true" /></Link></header>
              {loading.updates ? renderSkeletons(2, 'home-mobile-update-list') : errors.updates ? (
                <div className="home-mobile-empty home-mobile-empty--dashed" role="alert">
                  <p>We can't load updates right now. Please try again.</p>
                  <button type="button" onClick={() => void loadSection('updates', true)} disabled={updatesReloading}>
                    {updatesReloading ? 'Loadingâ€¦' : 'Try again'}
                  </button>
                </div>
              ) : filteredUpdates.length ? (
                <div className="home-mobile-update-list">{filteredUpdates.slice(0, 3).map((item) => <Link className="home-mobile-update-row" to={item.href} key={item.id}>{item.image && <img src={item.image} alt="" loading="lazy" />}<span className="home-mobile-update-info"><span className="home-mobile-category-tag">{item.category}</span><strong>{item.title}</strong><small>{item.description} Â· {item.location}</small></span><time>{relativeTime(item.createdAt)}</time></Link>)}</div>
              ) : (
                <div className="home-mobile-empty home-mobile-empty--dashed"><p>No updates are available for this area yet.</p><Link to="/community">Visit Community</Link></div>
              )}
            </section>

            <section className="home-mobile-panel home-mobile-events" aria-labelledby="home-mobile-gatherings-title">
              <header className="home-mobile-panel-heading"><span className="home-mobile-eyebrow">CONNECT LOCALLY</span><h3 id="home-mobile-gatherings-title">Upcoming Events</h3><Link to="/community/events">View all <ArrowRight size={15} aria-hidden="true" /></Link></header>
              {loading.events ? renderSkeletons(2, 'home-mobile-event-list') : filteredEvents.length ? (
                <div className="home-mobile-event-list">{filteredEvents.map((event) => { const date = formatEventDate(event.startsAt); return <Link className="home-mobile-event-row" to={event.href} key={event.id}><span className="home-mobile-event-date"><small>{date.month}</small><strong>{date.day}</strong></span><span className="home-mobile-event-info"><strong>{event.title}</strong><small><MapPin size={13} aria-hidden="true" /> {event.venue} Â· {event.location}</small><em>{formatEventTime(event.startsAt, event.endsAt)}</em></span><ArrowRight size={16} aria-hidden="true" /></Link> })}</div>
              ) : (
                <div className="home-mobile-empty home-mobile-empty--dashed"><p><strong>No upcoming events yet</strong>Check back for local community gatherings.</p><Link to="/community/events">Plan a gathering</Link></div>
              )}
            </section>
          </div>
        </section>

        {/* Quick actions */}
        <section className="home-mobile-panel home-mobile-quick" aria-labelledby="home-mobile-quick-title">
          <span className="home-mobile-eyebrow">GET THINGS DONE</span>
          <h2 id="home-mobile-quick-title">Quick Actions</h2>
          <div className="home-mobile-actions-list">
            {mobileQuickActions.map(({ label, to, icon: Icon, chip, protected: protectedAction, invite }) => (
              <button key={label} type="button" className="home-mobile-action-row" onClick={() => invite ? setInviteOpen(true) : to && goTo(to, protectedAction)} aria-label={label}>
                <span className={`home-mobile-action-tile home-mobile-action-tile--${chip}`} aria-hidden="true"><Icon size={18} /></span>
                <span className="home-mobile-action-label">{label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>

        {/* Recent activity */}
        <section className="home-mobile-panel home-mobile-recent" aria-labelledby="home-mobile-recent-title">
          <span className="home-mobile-eyebrow">YOUR COMMUNITY</span>
          <h2 id="home-mobile-recent-title">Recent Activity</h2>
          <div className="home-mobile-empty home-mobile-empty--dashed" role="status">
            <p>No recent activity yet. Things you do on DAMYRA will show up here.</p>
          </div>
          <Link to="/notifications" className="home-mobile-recent-link">View all notifications <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>

        {/* Footer line â€” contact details + legal links */}
        <footer className="home-mobile-footer">
          <div className="home-mobile-footer-inner">
            <div className="home-mobile-footer-brand"><Link to="/" className="home-mobile-footer-logo">DAMYRA</Link><p>{siteConfig.description}</p></div>
            <span className="home-mobile-footer-nigeria"><MapPin size={14} aria-hidden="true" /> {siteConfig.state}</span>
            <div className="home-mobile-footer-contact">
              <span><MapPin size={14} aria-hidden="true" /> {siteConfig.state}</span>
              <span><a href={'mailto:' + siteConfig.email}>{siteConfig.email}</a></span>
              <span><a href={'tel:' + siteConfig.phone.replaceAll(' ', '')}>{siteConfig.phone}</a></span>
            </div>
            <nav aria-label="Legal"><Link to="/help">Help</Link><Link to="/terms">Terms of Service</Link><Link to="/privacy">Privacy Policy</Link></nav>
            <span>Â© {new Date().getFullYear()} DAMYRA. All rights reserved.</span>
          </div>
        </footer>
      </main>

      {inviteOpen && <div className="home-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setInviteOpen(false) }}><section className="home-invite-modal" role="dialog" aria-modal="true" aria-labelledby="home-invite-title"><button className="home-modal-close" aria-label="Close invite dialog" onClick={() => setInviteOpen(false)}><X size={19} /></button><span className="home-invite-icon"><Share2 size={22} /></span><h2 id="home-invite-title">Invite your people</h2><p>Good things happen when we build Nigeria together. Share your link with friends.</p><div className="home-referral-link"><span>damyra.ng/signup?ref=damyra</span><button onClick={() => void copyReferral()}>{copied ? 'Copied!' : 'Copy link'}</button></div><div className="home-share-buttons"><a href={'https://wa.me/?text=' + encodeURIComponent(window.location.origin + '/signup?ref=damyra')} target="_blank" rel="noreferrer">WhatsApp</a><a href={'https://twitter.com/intent/tweet?url=' + encodeURIComponent(window.location.origin + '/signup?ref=damyra')} target="_blank" rel="noreferrer">Share on X</a></div></section></div>}
    </div>
  )

  return <>
    {isAuthenticated
      ? <AppLayout navigationMode={navigationMode}>{isMobile ? homeMobile : homeDesktop}</AppLayout>
      : <PublicLayout>{isMobile ? homeMobile : homeDesktop}</PublicLayout>}
  </>
}

export default Home

