import { useEffect, useState } from 'react'
import { getLocationChildren, getNigeriaStates, type GeographicLocation } from '../../services/professionalServices'

interface Props {
  stateCode: string
  lgaCode: string
  onChange: (location: { stateCode: string; lgaCode: string; stateName?: string; lgaName?: string }) => void
  required?: boolean
}

export function NigeriaLocationFields({ stateCode, lgaCode, onChange, required = true }: Props) {
  const [states, setStates] = useState<GeographicLocation[]>([])
  const [lgas, setLgas] = useState<GeographicLocation[]>([])
  const [error, setError] = useState('')

  useEffect(() => { let live = true; getNigeriaStates().then((items) => { if (live) setStates(items) }).catch(() => { if (live) setError('Location directory is unavailable. Try again shortly.') }); return () => { live = false } }, [])
  useEffect(() => { let live = true; setLgas([]); if (!stateCode) return () => { live = false }; getLocationChildren(stateCode).then((items) => { if (live) setLgas(items) }).catch(() => { if (live) setError('Could not load LGAs for this state.') }); return () => { live = false } }, [stateCode])

  const stateName = states.find((item) => item.code === stateCode)?.name
  const lgaName = lgas.find((item) => item.code === lgaCode)?.name
  return <div className="form-grid">
    <label className="form-field"><span>State / FCT</span><select required={required} value={stateCode} onChange={(event) => onChange({ stateCode: event.target.value, lgaCode: '', stateName: states.find((item) => item.code === event.target.value)?.name })}><option value="">Select state or FCT</option>{states.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
    <label className="form-field"><span>LGA / Area Council</span><select required={required} disabled={!stateCode || !lgas.length} value={lgaCode} onChange={(event) => onChange({ stateCode, lgaCode: event.target.value, stateName, lgaName: lgas.find((item) => item.code === event.target.value)?.name })}><option value="">{stateCode ? 'Select LGA or Area Council' : 'Select a state first'}</option>{lgas.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
    {error && <p role="alert" className="form-error">{error}</p>}
  </div>
}
