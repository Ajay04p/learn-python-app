export type ThemePref = 'light' | 'dark' | 'system'

const KEY = 'pypath-theme'

export function getStoredTheme(): ThemePref {
  return (localStorage.getItem(KEY) as ThemePref) || 'system'
}

export function applyTheme(pref: ThemePref) {
  const isDark =
    pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', isDark)
}

export function setTheme(pref: ThemePref) {
  localStorage.setItem(KEY, pref)
  applyTheme(pref)
}
