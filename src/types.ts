export type QuestionType = 'mcq' | 'predict-output' | 'fill-blank' | 'bug-hunt'

export interface QuizQuestion {
  id: string
  type: QuestionType
  prompt: string
  code?: string
  options?: string[]
  correctIndex?: number
  blankAnswer?: string
  buggyLineIndex?: number
  explanation: string
}

export interface Quiz {
  id: string
  title: string
  questions: QuizQuestion[]
  passThreshold: number
  xpReward: number
}

export interface LessonMeta {
  id: string
  moduleId: string
  title: string
  hook: string
  estimatedMinutes: number
  available: boolean
}

export interface ModuleMeta {
  id: string
  title: string
  description: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
}

export interface ProgressState {
  completedLessons: string[]
  checkpointQuizScores: Record<string, number>
  moduleQuizScores: Record<string, number>
  xp: number
  streakDays: number
  lastActiveDate: string | null
  practiceDates: string[]
  weeklyGoalLessons: number
  earnedBadges: string[]
}
