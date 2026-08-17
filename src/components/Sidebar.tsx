import { modules, lessonsForModule } from '../data/curriculum'
import { useProgress } from '../lib/progress'
import { ProgressBar } from './ProgressBar'

interface SidebarProps {
  activeId: string
  onSelect: (id: string) => void
}

export function Sidebar({ activeId, onSelect }: SidebarProps) {
  const { state } = useProgress()

  return (
    <nav className="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-700 p-4 flex flex-col gap-5">
      {modules.map((mod) => {
        const lessons = lessonsForModule(mod.id)
        const completed = lessons.filter((l) => state.completedLessons.includes(l.id)).length
        const availableLessons = lessons.filter((l) => l.available)
        const moduleQuizId = `${mod.id}-quiz`
        const moduleReady =
          availableLessons.length > 0 &&
          availableLessons.every((l) => state.completedLessons.includes(l.id))
        const moduleQuizPassed = (state.moduleQuizScores[mod.id] ?? 0) >= 0.7
        return (
          <div key={mod.id}>
            <div className="mb-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                {mod.title}
              </p>
              <div className="mt-1">
                <ProgressBar completed={completed} total={lessons.length} />
              </div>
            </div>
            <ul className="flex flex-col gap-1">
              {lessons.map((lesson) => {
                const isDone = state.completedLessons.includes(lesson.id)
                return (
                  <li key={lesson.id}>
                    <button
                      onClick={() => lesson.available && onSelect(lesson.id)}
                      disabled={!lesson.available}
                      className={`w-full text-left rounded-md px-3 py-2 text-sm transition-colors ${
                        activeId === lesson.id
                          ? 'bg-emerald-600 text-white'
                          : lesson.available
                            ? 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200'
                            : 'text-neutral-400 dark:text-neutral-600 cursor-not-allowed'
                      }`}
                    >
                      <div className="font-medium flex items-center gap-1.5">
                        {isDone && <span>✅</span>}
                        <span>{lesson.title}</span>
                      </div>
                      <div
                        className={`text-xs flex items-center justify-between ${activeId === lesson.id ? 'text-emerald-100' : 'text-neutral-400 dark:text-neutral-500'}`}
                      >
                        <span>{lesson.available ? lesson.hook : 'Coming soon'}</span>
                        {lesson.available && <span>~{lesson.estimatedMinutes} min</span>}
                      </div>
                    </button>
                  </li>
                )
              })}
              {moduleReady && (
                <li>
                  <button
                    onClick={() => onSelect(moduleQuizId)}
                    className={`w-full text-left rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      activeId === moduleQuizId
                        ? 'bg-amber-500 text-white'
                        : moduleQuizPassed
                          ? 'text-emerald-600 dark:text-emerald-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950'
                    }`}
                  >
                    {moduleQuizPassed ? '🏆 Module quiz — passed' : '📝 Take module quiz →'}
                  </button>
                </li>
              )}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}
