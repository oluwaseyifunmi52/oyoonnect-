import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin, Navigation, Search, ShoppingBag, Sparkles } from 'lucide-react'


import './HomeBrowsePages.css'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { getSavedState } from '../utils/savedState'
import type { HomeEvent } from '../data/homeDashboard'

type BrowseVariant = 'nearby' | 'marketplace' | 'events'
type Coordinates = { latitude: number; longitude: number }

function distanceKm(from: Coordinates, to: Coordinates) {
  const radians = (value: number) => (value * Math.PI) / 180
  const deltaLat = radians(to.latitude - from.latitude)
  const deltaLon = radians(to.longitude - from.longitude)
  const a = Math.sin(deltaLat / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(deltaLon / 2) ** 2
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function eventDate(event: HomeEvent) {
  const date = new Date(event.startsAt)
  return { day: date.toLocaleDateString('en-NG', { day: '2-digit' }), month: date.toLocaleDateString('en-NG', { month: 'short' }).toUpperCase(), full: date.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) }
}

function eventTime(event: HomeEvent) {
  const format = (value: string) => new Date(value).toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' })
  return `${format(event.startsAt)} – ${format(event.endsAt)}`
}

export default function HomeBrowsePages({ variant }: { variant: BrowseVariant }) {
  const { id } = useParams()
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [locationState, setLocationState] = useState<'asking' | 'ready' | 'denied'>('asking')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const selectedLocation = getSavedState()
  const events: HomeEvent[] = []
  const activeEvent = events.find((event) => event.id === id)

  useEffect(() => {
    if (variant !== 'nearby') return
    if (!navigator.geolocation) { setLocationState('denied'); return }
    navigator.geolocation.getCurrentPosition(
      (position) => { setCoordinates({ latitude: position.coords.latitude, longitude: position.coords.longitude }); setLocationState('ready') },
      () => setLocationState('denied'),
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 300_000 },
    )
  }, [variant])

  if (variant === 'events' && id) return <main className="home-browse-page"><header className="home-browse-header"><Link to="/"><span>O</span> DAMYRA</Link><Link to="/community/events">All events</Link></header>{activeEvent ? <article className="home-event-detail"><Link to="/community/events" className="home-browse-back"><ArrowLeft size={15} /> Events</Link><div className="home-event-detail-hero"><img src="/images/Nigeria.jpeg" alt="Nigeria landscape" /><div><span className="home-browse-tag"><Sparkles size={12} /> UPCOMING EVENT</span><h1>{activeEvent.title}</h1><p>Meet neighbors, learn together and make a difference in Nigeria.</p></div></div><div className="home-event-detail-content"><section><h2>About this event</h2><p>{activeEvent.title} brings local people together for a welcoming and useful community gathering. Everyone in the DAMYRA community is invited.</p><h2>Event details</h2><p><MapPin size={16} /> {activeEvent.venue}, {activeEvent.location}, Nigeria</p><p><CalendarDays size={16} /> {eventDate(activeEvent).full}</p><p><Clock3 size={16} /> {eventTime(activeEvent)}</p></section><aside><strong>Save your spot</strong><p>Interested in joining your community?</p><button onClick={(event) => { event.currentTarget.textContent = 'You’re on the list!' }}>I’m interested <ArrowRight size={15} /></button><small>This is a local preview interaction.</small></aside></div></article> : <div className="home-browse-empty"><h1>Event not found</h1><Link to="/community/events">Browse upcoming events</Link></div>}</main>

  const page = (
    <main className="home-browse-page">
      <header className="home-browse-header">
        <Link to="/"><span>O</span> DAMYRA</Link>
        <Link to={variant === 'events' ? '/community/events' : '/'}><ArrowLeft size={14} /> Home</Link>
      </header>
      {variant === 'events' && id ? (
        activeEvent ? (
          <article className="home-event-detail">
            <Link to="/community/events" className="home-browse-back"><ArrowLeft size={15} /> Events</Link>
            <div className="home-event-detail-hero">
              <img src="/images/Nigeria.jpeg" alt="Nigeria landscape" />
              <div><span className="home-browse-tag"><Sparkles size={12} /> UPCOMING EVENT</span><h1>{activeEvent.title}</h1><p>Meet neighbors, learn together and make a difference in Nigeria.</p></div>
            </div>
            <div className="home-event-detail-content">
              <section><h2>About this event</h2><p>{activeEvent.title} brings local people together for a welcoming and useful community gathering. Everyone in the DAMYRA community is invited.</p><h2>Event details</h2><p><MapPin size={16} /> {activeEvent.venue}, {activeEvent.location}, Nigeria</p><p><CalendarDays size={16} /> {eventDate(activeEvent).full}</p><p><Clock3 size={16} /> {eventTime(activeEvent)}</p></section>
              <aside><strong>Save your spot</strong><p>Interested in joining your community?</p><button onClick={(event) => { event.currentTarget.textContent = 'You’re on the list!' }}>I’m interested <ArrowRight size={15} /></button><small>This is a local preview interaction.</small></aside>
            </div>
          </article>
        ) : <div className="home-browse-empty"><h1>Event not found</h1><Link to="/community/events">Browse upcoming events</Link></div>
      ) : (
        <div className="home-browse-content">
          {variant === 'nearby' && <>
            <div className="home-browse-title"><span className="home-browse-tag"><MapPin size={12} /> DISCOVER NIGERIA</span><h1>Nearby places</h1><p>Find useful services, local businesses and places around you.</p></div>
            <div className="home-location-status">{locationState === 'asking' ? <><Navigation size={16} /> Checking your location. You can allow access in your browser.</> : locationState === 'ready' ? <><Navigation size={16} /> Showing places nearest to your current location.</> : <><MapPin size={16} /> Location access unavailable. Showing places near {selectedLocation} instead.</>}</div>
            <div className="home-browse-empty"><strong>Nearby places are not available yet.</strong><p>Choose a state to see what is available in your area.</p></div>
          </>}
          {variant === 'marketplace' && <>
            <div className="home-browse-title"><span className="home-browse-tag"><ShoppingBag size={12} /> MADE CLOSE TO HOME</span><h1>Nigeria marketplace</h1><p>Find useful goods and services from people across Nigeria.</p></div>
            <div className="home-market-controls"><label><Search size={16} /><input aria-label="Search marketplace" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search local goods and services..." /></label><div>{['All', 'Fashion', 'Food', 'Services'].map((item) => <button key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
            <div className="home-browse-empty"><strong>Marketplace listings are not available yet.</strong><p>Check back when people start sharing items and services.</p></div>
          </>}
          {variant === 'events' && <>
            <div className="home-browse-title"><span className="home-browse-tag"><CalendarDays size={12} /> CONNECT LOCALLY</span><h1>Upcoming events</h1><p>Meet, learn and make good things happen across Nigeria.</p></div>
            {events.length ? <div className="home-event-calendar">{events.map((event) => { const date = eventDate(event); return <Link className="home-calendar-row" to={event.href} key={event.id}><span className="home-calendar-date"><small>{date.month}</small><strong>{date.day}</strong></span><span><small>{date.full}</small><strong>{event.title}</strong><em><MapPin size={13} /> {event.venue}, {event.location}</em><em><Clock3 size={13} /> {eventTime(event)}</em></span><ArrowRight size={17} /></Link> })}</div> : <div className="home-browse-empty"><CalendarDays size={24} /><strong>No upcoming events yet</strong><p>Check back soon for more local gatherings.</p></div>}
          </>}
        </div>
      )}
    </main>
  )

  return variant === 'events' ? page : <DashboardLayout>{page}</DashboardLayout>
}





