import { useProgress } from '../lib/progress'

const WEEKS = 12

export function Heatmap() {
  const { state } = useProgress()
  const practiceSet = new Set(state.practiceDates)

  const today = new Date()
  const days: { date: string; active: boolean }[] = []
  for (let i = WEEKS * 7 - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000)
    const key = d.toISOString().slice(0, 10)
    days.push({ date: key, active: practiceSet.has(key) })
  }

  // group into weeks (columns), 7 rows each, aligned to end
  const columns: { date: string; active: boolean }[][] = []
  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7))
  }

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-medium text-neutral-900 dark:text-neutral-100">Practice history</h3>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {columns.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.date}${day.active ? ' — practiced' : ''}`}
                className={`h-3 w-3 rounded-sm ${
                  day.active
                    ? 'bg-emerald-500'
                    : 'bg-neutral-200 dark:bg-neutral-800'
                }`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-400">Last {WEEKS} weeks</p>
    </div>
  )
}
