import { useEffect, useState } from 'react'
import type { ThemePref } from '../lib/theme'
import { applyTheme, getStoredTheme, setTheme } from '../lib/theme'

const ICONS: Record<ThemePref, string> = { light: '☀️', dark: '🌙', system: '🖥️' }
const ORDER: ThemePref[] = ['system', 'light', 'dark']

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>(getStoredTheme)

  useEffect(() => {
    applyTheme(pref)
  }, [pref])

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length]
    setPref(next)
    setTheme(next)
  }

  return (
    <button
      onClick={cycle}
      title={`Theme: ${pref} (click to change)`}
      className="h-8 w-8 rounded-md border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-sm"
    >
      {ICONS[pref]}
    </button>
  )
}
