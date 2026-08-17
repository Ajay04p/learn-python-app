import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { ProgressState } from '../types'
import { BADGES } from '../data/badges'

const STORAGE_KEY = 'pypath-progress-v1'

const defaultState: ProgressState = {
  completedLessons: [],
  checkpointQuizScores: {},
  moduleQuizScores: {},
  xp: 0,
  streakDays: 0,
  lastActiveDate: null,
  practiceDates: [],
  weeklyGoalLessons: 3,
  earnedBadges: [],
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

interface ProgressContextValue {
  state: ProgressState
  addXp: (amount: number) => void
  recordActivity: () => void
  completeLesson: (lessonId: string, xp: number) => void
  recordCheckpointQuiz: (lessonId: string, score: number, passed: boolean, xp: number) => void
  recordModuleQuiz: (moduleId: string, score: number, passed: boolean, xp: number) => void
  setWeeklyGoal: (n: number) => void
  weeklyProgress: number
  newlyEarnedBadge: string | null
  clearNewBadge: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState)
  const [newlyEarnedBadge, setNewlyEarnedBadge] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const checkBadges = (next: ProgressState): ProgressState => {
    const earned = new Set(next.earnedBadges)
    let firstNew: string | null = null
    for (const badge of BADGES) {
      if (earned.has(badge.id)) continue
      if (badge.check(next)) {
        earned.add(badge.id)
        firstNew = firstNew ?? badge.id
      }
    }
    if (firstNew) setNewlyEarnedBadge(firstNew)
    return { ...next, earnedBadges: Array.from(earned) }
  }

  const recordActivity = () => {
    setState((prev) => {
      const today = todayStr()
      if (prev.lastActiveDate === today) return prev
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      const streakDays = prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1
      const practiceDates = prev.practiceDates.includes(today)
        ? prev.practiceDates
        : [...prev.practiceDates, today]
      return checkBadges({ ...prev, lastActiveDate: today, streakDays, practiceDates })
    })
  }

  const addXp = (amount: number) => {
    setState((prev) => checkBadges({ ...prev, xp: prev.xp + amount }))
  }

  const completeLesson = (lessonId: string, xp: number) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev
      const today = todayStr()
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      const streakDays =
        prev.lastActiveDate === today
          ? prev.streakDays
          : prev.lastActiveDate === yesterday
            ? prev.streakDays + 1
            : 1
      const practiceDates = prev.practiceDates.includes(today)
        ? prev.practiceDates
        : [...prev.practiceDates, today]
      return checkBadges({
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + xp,
        lastActiveDate: today,
        streakDays,
        practiceDates,
      })
    })
  }

  const recordCheckpointQuiz = (lessonId: string, score: number, passed: boolean, xp: number) => {
    setState((prev) =>
      checkBadges({
        ...prev,
        checkpointQuizScores: { ...prev.checkpointQuizScores, [lessonId]: score },
        xp: passed ? prev.xp + xp : prev.xp,
      }),
    )
    recordActivity()
  }

  const recordModuleQuiz = (moduleId: string, score: number, passed: boolean, xp: number) => {
    setState((prev) =>
      checkBadges({
        ...prev,
        moduleQuizScores: { ...prev.moduleQuizScores, [moduleId]: score },
        xp: passed ? prev.xp + xp : prev.xp,
      }),
    )
    recordActivity()
  }

  const setWeeklyGoal = (n: number) => {
    setState((prev) => ({ ...prev, weeklyGoalLessons: Math.max(1, n) }))
  }

  const weeklyProgress = useMemo(() => {
    const oneWeekAgo = Date.now() - 7 * 86400000
    return state.practiceDates.filter((d) => new Date(d).getTime() >= oneWeekAgo).length
  }, [state.practiceDates])

  const clearNewBadge = () => setNewlyEarnedBadge(null)

  return (
    <ProgressContext.Provider
      value={{
        state,
        addXp,
        recordActivity,
        completeLesson,
        recordCheckpointQuiz,
        recordModuleQuiz,
        setWeeklyGoal,
        weeklyProgress,
        newlyEarnedBadge,
        clearNewBadge,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
