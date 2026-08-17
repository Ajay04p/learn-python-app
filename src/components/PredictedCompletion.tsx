import { useProgress } from '../lib/progress'
import { curriculum } from '../data/curriculum'

export function PredictedCompletion() {
  const { state } = useProgress()
  const total = curriculum.length
  const remaining = Math.max(0, total - state.completedLessons.length)

  if (remaining === 0) {
    return (
      <p className="text-sm text-emerald-600 dark:text-emerald-400">
        🎉 Full curriculum complete!
      </p>
    )
  }

  const weeksNeeded = Math.ceil(remaining / state.weeklyGoalLessons)
  const predictedDate = new Date(Date.now() + weeksNeeded * 7 * 86400000)
  const formatted = predictedDate.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="text-sm text-neutral-600 dark:text-neutral-300">
      <span className="text-neutral-400">At your weekly goal pace: </span>
      <span className="font-medium text-neutral-900 dark:text-neutral-100">
        finish by {formatted}
      </span>
      <span className="text-neutral-400"> ({remaining} lessons left)</span>
    </div>
  )
}
