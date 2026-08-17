import { useProgress } from '../lib/progress'

const XP_PER_LEVEL = 100

export function XPBar() {
  const { state } = useProgress()
  const level = Math.floor(state.xp / XP_PER_LEVEL) + 1
  const intoLevel = state.xp % XP_PER_LEVEL
  return (
    <div className="flex items-center gap-2 text-sm" title={`${state.xp} total XP`}>
      <span className="font-medium text-neutral-700 dark:text-neutral-200">Lv {level}</span>
      <div className="h-1.5 w-20 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
        <div
          className="h-full rounded-full bg-sky-500"
          style={{ width: `${intoLevel}%` }}
        />
      </div>
      <span className="text-neutral-400 hidden sm:inline">{state.xp} XP</span>
    </div>
  )
}
