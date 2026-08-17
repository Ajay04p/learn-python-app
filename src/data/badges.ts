import type { Badge, ProgressState } from '../types'

export const BADGES: (Badge & { check: (state: ProgressState) => boolean })[] = [
  {
    id: 'first-steps',
    name: 'First Steps',
    description: 'Completed your first lesson',
    icon: '🌱',
    check: (state) => state.completedLessons.length >= 1,
  },
  {
    id: 'quiz-whiz',
    name: 'Quiz Whiz',
    description: 'Scored 100% on a checkpoint quiz',
    icon: '🎯',
    check: (state) => Object.values(state.checkpointQuizScores).some((s) => s >= 1),
  },
  {
    id: 'on-a-roll',
    name: 'On a Roll',
    description: '3-day practice streak',
    icon: '🔥',
    check: (state) => state.streakDays >= 3,
  },
  {
    id: 'module-master-1',
    name: 'Core Python Master',
    description: 'Passed the Module 1 quiz',
    icon: '🏆',
    check: (state) => (state.moduleQuizScores['module-1'] ?? 0) >= 0.7,
  },
]
