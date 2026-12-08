export interface GeographicDirectoryItem {
  id?: number | string
  _id?: string
  code: string
  name: string
  level: string
  type?: string
  parentId?: string
  parentCode?: string
  stateCode?: string
  coordinates?: { latitude: number; longitude: number }
}

interface DirectoryResponse {
  success?: boolean
  data?: { items?: GeographicDirectoryItem[] }
  message?: string
  error?: string
}

const apiBase = (import.meta.env.VITE_GEOGRAPHY_API_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '')

async function getItems(path: string): Promise<GeographicDirectoryItem[]> {
  const response = await fetch(`${apiBase}${path}`, { headers: { Accept: 'application/json' } })
  const body = await response.json() as DirectoryResponse
  if (!response.ok || body.success === false) {
    throw new Error(body.message || body.error || 'Geographic directory request failed.')
  }
  return Array.isArray(body.data?.items) ? body.data.items : []
}

export function getGeographyStates(): Promise<GeographicDirectoryItem[]> {
  return getItems('/locations/states?countryCode=NG')
}

export function getGeographyChildren(parentCode: string): Promise<GeographicDirectoryItem[]> {
  return getItems(`/locations/children?parentCode=${encodeURIComponent(parentCode)}`)
}
