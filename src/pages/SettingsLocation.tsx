import { useState } from 'react'
import { Card, CardBody } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { NigeriaLocationFields } from '../components/location/NigeriaLocationFields'
import { getSavedLocation, saveLocation } from '../utils/savedLocation'

export default function SettingsLocation() {
  const [initialLocation] = useState(getSavedLocation)
  const [stateCode, setStateCode] = useState(initialLocation?.stateCode || '')
  const [error, setError] = useState(''); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(false)
  const [lgaCode, setLgaCode] = useState(initialLocation?.lgaCode || '')
  const [stateName, setStateName] = useState(initialLocation?.stateName || '')
  function save() {
    if (!stateCode || !lgaCode || !stateName) { setError('Choose a state and LGA first.'); return }
    setBusy(true)
    setError('')
    try { saveLocation({ stateCode, stateName, lgaCode }); setSaved(true) }
    catch { setError('Your location could not be saved on this device. Please retry.') }
    finally { setBusy(false) }
  }
  return <main className="page"><header className="page-heading"><h1>Location</h1><p>Choose your Nigerian state and LGA manually. You do not need to grant GPS access. This preference is saved on this device.</p></header><Card><CardBody><NigeriaLocationFields stateCode={stateCode} lgaCode={lgaCode} onChange={(location) => { setStateCode(location.stateCode); setLgaCode(location.lgaCode); setStateName(location.stateName || ''); setSaved(false) }} /><Button onClick={save} disabled={busy || !stateCode || !lgaCode}>{busy ? 'Saving…' : 'Save location'}</Button>{saved && <p role="status">Location saved on this device.</p>}{error && <p role="alert" className="account-page__alert account-page__alert--err">{error}</p>}</CardBody></Card></main>
}
