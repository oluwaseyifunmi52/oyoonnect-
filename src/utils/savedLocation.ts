import { saveState } from './savedState'

const SAVED_LOCATION_KEY = 'damyra.user-location'

export interface SavedLocation {
  stateCode: string
  stateName: string
  lgaCode: string
}

export function getSavedLocation(): SavedLocation | null {
  try {
    const stored = localStorage.getItem(SAVED_LOCATION_KEY)
    if (!stored) return null
    const location = JSON.parse(stored) as Partial<SavedLocation>
    if (!location.stateCode || !location.stateName || !location.lgaCode) return null
    return { stateCode: location.stateCode, stateName: location.stateName, lgaCode: location.lgaCode }
  } catch {
    return null
  }
}

export function saveLocation(location: SavedLocation): void {
  localStorage.setItem(SAVED_LOCATION_KEY, JSON.stringify(location))
  saveState(location.stateName)
}
