import { useProgress } from '../lib/progress'

export function StreakWidget() {
  const { state } = useProgress()
  return (
    <div
      className="flex items-center gap-1 text-sm text-neutral-700 dark:text-neutral-200"
      title="Consecutive days with activity"
    >
      <span>🔥</span>
      <span className="font-medium">{state.streakDays}</span>
      <span className="text-neutral-400 hidden sm:inline">day streak</span>
    </div>
  )
}
