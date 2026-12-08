export const SAVED_STATE_KEY = 'damyra-home-state'

export function getSavedState(): string {
  try { return localStorage.getItem(SAVED_STATE_KEY) || 'All Nigeria' } catch { return 'All Nigeria' }
}

export function saveState(state: string): void {
  try { localStorage.setItem(SAVED_STATE_KEY, state) } catch { /* Keep the selection for this page. */ }
}
