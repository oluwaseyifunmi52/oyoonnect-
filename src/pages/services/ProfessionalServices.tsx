import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BriefcaseBusiness, MapPin, Search } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card, CardBody } from '../../components/ui/Card'
import { NigeriaLocationFields } from '../../components/location/NigeriaLocationFields'
import { discoverProfessionalServices, getProfessionalCategories, type ProviderService, type ServiceCategory } from '../../services/professionalServices'

export default function ProfessionalServices() {
  const [items, setItems] = useState<ProviderService[]>([])
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [category, setCategory] = useState('')
  const [stateCode, setStateCode] = useState('')
  const [lgaCode, setLgaCode] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => { getProfessionalCategories().then(setCategories).catch(() => setCategories([])) }, [])
  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    const timer = window.setTimeout(() => {
      discoverProfessionalServices({ page: '1', limit: '24', ...(category ? { category } : {}), ...(stateCode ? { stateCode } : {}), ...(lgaCode ? { lgaCode } : {}) })
        .then((result) => { if (active) setItems(result.items || []) })
        .catch(() => { if (active) { setItems([]); setError('Professional services could not be loaded. Please try again.') } })
        .finally(() => { if (active) setLoading(false) })
    }, 180)
    return () => { active = false; window.clearTimeout(timer) }
  }, [category, stateCode, lgaCode])

  const filtered = items.filter((item) => `${item.name} ${item.description} ${item.providerId?.businessName || ''}`.toLowerCase().includes(search.trim().toLowerCase()))

  return <main className="page services-page">
    <header className="services-hero services-hero--compact"><span className="services-hero__eyebrow">PROFESSIONAL MARKETPLACE</span><h1 className="services-hero__title">Find a trusted service provider</h1><p className="services-hero__subtitle">Browse real provider listings by service and location across Nigeria.</p><Link to="/provider/onboarding" className="btn btn--primary">Offer a professional service</Link></header>
    <Card><CardBody>
      <div className="form-grid">
        <label className="form-field"><span>Service category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item._id} value={item.slug}>{item.name}</option>)}</select></label>
        <label className="form-field"><span>Search listings</span><div className="search-input"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Service or provider name" /></div></label>
      </div>
      <NigeriaLocationFields stateCode={stateCode} lgaCode={lgaCode} onChange={(location) => { setStateCode(location.stateCode); setLgaCode(location.lgaCode) }} required={false} />
    </CardBody></Card>
    {error && <p className="account-page__alert account-page__alert--err" role="alert">{error}</p>}
    {loading ? <p role="status">Loading provider listings…</p> : filtered.length === 0 ? <Card><CardBody><div className="empty-state"><BriefcaseBusiness /><h2>No listings available here yet</h2><p>There are no published provider listings matching this search. No sample providers are shown.</p></div></CardBody></Card> : <section className="service-provider-grid" aria-label="Professional service listings">{filtered.map((item) => <Card key={item._id}><CardBody><div className="service-provider-card__title"><BriefcaseBusiness size={18} /><h2>{item.name}</h2></div><p>{item.description}</p><p className="service-provider-card__meta"><MapPin size={15} /> {item.providerId?.businessName || 'Provider'}{item.providerId?.profileStatus === 'approved' && item.providerId.isVerified ? ' · Verified' : ' · Not credential verified'}</p><strong>{item.pricingType === 'negotiable' ? 'Price on request' : `₦${item.price.toLocaleString()}${item.pricingType === 'hourly' ? ' / hour' : item.pricingType === 'daily' ? ' / day' : ''}`}</strong><Link to={`/services/professional/${encodeURIComponent(item._id)}`} className="btn btn--outline">View and request</Link></CardBody></Card>)}</section>}
  </main>
}
