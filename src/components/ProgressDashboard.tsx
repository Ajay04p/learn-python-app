import { useProgress } from '../lib/progress'
import { curriculum, modules, lessonsForModule } from '../data/curriculum'
import { ProgressBar } from './ProgressBar'
import { WeeklyGoalWidget } from './WeeklyGoalWidget'
import { Heatmap } from './Heatmap'
import { PredictedCompletion } from './PredictedCompletion'
import { BadgeShelf } from './BadgeShelf'
import { XPBar } from './XPBar'
import { StreakWidget } from './StreakWidget'

export function ProgressDashboard() {
  const { state } = useProgress()
  const totalCompleted = state.completedLessons.length

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Your progress
        </h1>
        <div className="mt-2 flex items-center gap-4">
          <StreakWidget />
          <XPBar />
        </div>
      </header>

      <ProgressBar completed={totalCompleted} total={curriculum.length} label="Overall course" />

      <div className="flex flex-col gap-3">
        {modules.map((mod) => {
          const lessons = lessonsForModule(mod.id)
          const completed = lessons.filter((l) => state.completedLessons.includes(l.id)).length
          return (
            <div key={mod.id}>
              <ProgressBar completed={completed} total={lessons.length} label={mod.title} />
            </div>
          )
        })}
      </div>

      <PredictedCompletion />

      <WeeklyGoalWidget />

      <Heatmap />

      <BadgeShelf />
    </div>
  )
}
