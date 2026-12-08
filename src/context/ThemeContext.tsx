import { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'system'
export const THEME_STORAGE_KEY = 'damyra.theme'
const LEGACY_THEME_KEYS = ['oyoconnect', 'oyoPreferredTheme', 'oyoconnect.theme', 'oyoconnect_theme'] as const

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'system'
  try {
    let saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (!saved) {
      for (const oldKey of LEGACY_THEME_KEYS) {
        const legacy = localStorage.getItem(oldKey)
        if (legacy) {
          saved = legacy
          if (!localStorage.getItem(THEME_STORAGE_KEY)) localStorage.setItem(THEME_STORAGE_KEY, legacy)
          localStorage.removeItem(oldKey)
        }
      }
      if (!saved) {
        saved = 'system'
        localStorage.setItem(THEME_STORAGE_KEY, saved)
      }
    } else {
      LEGACY_THEME_KEYS.forEach((oldKey) => localStorage.removeItem(oldKey))
    }
    return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
  } catch {
    return 'system'
  }
}

function applyTheme(theme: Theme, prefersDark: boolean): 'light' | 'dark' {
  const resolved = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme
  document.documentElement.dataset.theme = resolved
  document.documentElement.classList.toggle('dark', resolved === 'dark')
  return resolved
}

const ThemeContext = createContext<{ theme: Theme; resolved: 'light' | 'dark'; setTheme: (_theme: Theme) => void } | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readTheme)
  const [resolved, setResolved] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const current = document.documentElement.dataset.theme
    if (current === 'light' || current === 'dark') return current
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const setTheme = (value: Theme) => {
    setThemeState(value)
    try { localStorage.setItem(THEME_STORAGE_KEY, value) } catch { /* Theme remains active for this session. */ }
    try {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      setResolved(applyTheme(value, media.matches))
    } catch { /* The selected theme still applies when the provider effect runs. */ }
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => setResolved(applyTheme(theme, media.matches))
    apply()
    if (theme !== 'system') return
    if (media.addEventListener) {
      media.addEventListener('change', apply)
      return () => media.removeEventListener('change', apply)
    }
    media.addListener(apply)
    return () => media.removeListener(apply)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, resolved, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
