import { FormEvent, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../../components/ui/Button'
import { Card, CardBody } from '../../components/ui/Card'
import { Input, Textarea } from '../../components/ui/Input'
import { NigeriaLocationFields } from '../../components/location/NigeriaLocationFields'
import { getProfessionalService, submitServiceRequest, type ProviderService } from '../../services/professionalServices'

export default function ProfessionalServiceDetail() {
  const { id = '' } = useParams()
  const { user } = useAuth()
  const [service, setService] = useState<ProviderService | null>(null)
  const [stateCode, setStateCode] = useState(''); const [lgaCode, setLgaCode] = useState(''); const [stateName, setStateName] = useState(''); const [lgaName, setLgaName] = useState('')
  const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [town, setTown] = useState(''); const [address, setAddress] = useState(''); const [price, setPrice] = useState('')
  const [busy, setBusy] = useState(false); const [notice, setNotice] = useState(''); const [error, setError] = useState('')

  useEffect(() => { let live = true; getProfessionalService(id).then((item) => { if (live) setService(item) }).catch(() => { if (live) setError('This listing is unavailable or is no longer published.') }); return () => { live = false } }, [id])

  async function sendRequest(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('')
    try {
      if (!service) throw new Error('This listing is unavailable.')
      await submitServiceRequest({ serviceId: service._id, title, description, proposedPrice: Number(price || service.price || 1), location: { state: stateName, lga: lgaName, town, address } }, crypto.randomUUID())
      setNotice('Your request was sent. You can track the provider response in My Requests.')
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Request could not be sent.') }
    finally { setBusy(false) }
  }

  if (error && !service) return <main className="page services-page"><Card><CardBody><p role="alert">{error}</p><Link to="/services/professional">Back to services</Link></CardBody></Card></main>
  if (!service) return <main className="page services-page"><p role="status">Loading listing…</p></main>
  return <main className="page services-page"><Link to="/services/professional">← Professional services</Link><Card><CardBody><h1>{service.name}</h1><p>{service.description}</p><p>{service.providerId?.businessName || 'Service provider'} · {service.providerId?.isVerified ? 'Verified' : 'Not credential verified'}</p><strong>{service.pricingType === 'negotiable' ? 'Price on request' : `₦${service.price.toLocaleString()}`}</strong></CardBody></Card>{user ? <Card><CardBody><h2>Request this service</h2><form onSubmit={sendRequest}><Input label="Request title" value={title} onChange={(event) => setTitle(event.target.value)} required /><Textarea label="What do you need?" value={description} onChange={(event) => setDescription(event.target.value)} required /><NigeriaLocationFields stateCode={stateCode} lgaCode={lgaCode} onChange={(location) => { setStateCode(location.stateCode); setLgaCode(location.lgaCode); setStateName(location.stateName || ''); setLgaName(location.lgaName || '') }} /><Input label="Town or city" value={town} onChange={(event) => setTown(event.target.value)} required /><Input label="Service address (shared only with the provider after request)" value={address} onChange={(event) => setAddress(event.target.value)} required /><Input label="Your proposed budget (NGN)" type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} required /><Button type="submit" disabled={busy || !stateCode || !lgaCode}>{busy ? 'Sending…' : 'Send service request'}</Button>{error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}</form></CardBody></Card> : <p><Link to="/login">Sign in</Link> to request this service.</p>}</main>
}
