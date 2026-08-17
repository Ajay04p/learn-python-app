import { useProgress } from '../lib/progress'
import { BADGES } from '../data/badges'

export function BadgeShelf() {
  const { state } = useProgress()
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-medium text-neutral-900 dark:text-neutral-100">Badges</h3>
      <div className="flex flex-wrap gap-3">
        {BADGES.map((badge) => {
          const earned = state.earnedBadges.includes(badge.id)
          return (
            <div
              key={badge.id}
              title={`${badge.name} — ${badge.description}`}
              className={`flex flex-col items-center gap-1 w-20 text-center ${earned ? '' : 'opacity-30 grayscale'}`}
            >
              <div className="text-2xl">{badge.icon}</div>
              <div className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-tight">
                {badge.name}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
