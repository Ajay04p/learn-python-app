import { useEffect } from 'react'
import { useProgress } from '../lib/progress'
import { BADGES } from '../data/badges'

export function BadgeToast() {
  const { newlyEarnedBadge, clearNewBadge } = useProgress()

  useEffect(() => {
    if (!newlyEarnedBadge) return
    const timer = setTimeout(clearNewBadge, 4000)
    return () => clearTimeout(timer)
  }, [newlyEarnedBadge, clearNewBadge])

  if (!newlyEarnedBadge) return null
  const badge = BADGES.find((b) => b.id === newlyEarnedBadge)
  if (!badge) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-neutral-900 shadow-lg px-4 py-3 flex items-center gap-3 toast-in">
      <span className="text-2xl">{badge.icon}</span>
      <div>
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Badge earned: {badge.name}
        </p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{badge.description}</p>
      </div>
    </div>
  )
}
