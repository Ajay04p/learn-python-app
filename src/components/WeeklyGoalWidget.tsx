import { useProgress } from '../lib/progress'
import { ProgressBar } from './ProgressBar'

export function WeeklyGoalWidget() {
  const { state, weeklyProgress, setWeeklyGoal } = useProgress()

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-neutral-900 dark:text-neutral-100">Weekly goal</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setWeeklyGoal(state.weeklyGoalLessons - 1)}
            className="h-6 w-6 rounded border border-neutral-200 dark:border-neutral-700 text-sm leading-none text-neutral-700 dark:text-neutral-200"
            aria-label="Decrease weekly goal"
          >
            −
          </button>
          <span className="text-sm w-24 text-center text-neutral-600 dark:text-neutral-300">
            {state.weeklyGoalLessons} active days/wk
          </span>
          <button
            onClick={() => setWeeklyGoal(state.weeklyGoalLessons + 1)}
            className="h-6 w-6 rounded border border-neutral-200 dark:border-neutral-700 text-sm leading-none text-neutral-700 dark:text-neutral-200"
            aria-label="Increase weekly goal"
          >
            +
          </button>
        </div>
      </div>
      <ProgressBar
        completed={Math.min(weeklyProgress, state.weeklyGoalLessons)}
        total={state.weeklyGoalLessons}
        label={`This week: ${weeklyProgress} active day${weeklyProgress === 1 ? '' : 's'}`}
      />
      {weeklyProgress >= state.weeklyGoalLessons && (
        <p className="text-xs text-emerald-600 dark:text-emerald-400">
          Goal hit for this week — nice consistency.
        </p>
      )}
    </div>
  )
}
