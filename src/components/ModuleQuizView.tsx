import { useState } from 'react'
import { Quiz } from './Quiz'
import { useProgress } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { module1Quiz } from '../data/quizzes'

const quizzesByModule: Record<string, typeof module1Quiz> = {
  'module-1': module1Quiz,
}

export function ModuleQuizView({ moduleId }: { moduleId: string }) {
  const { recordModuleQuiz, state } = useProgress()
  const quiz = quizzesByModule[moduleId]
  const [done, setDone] = useState(false)
  const [lastPassed, setLastPassed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  // Captured once at mount so a fresh pass this session doesn't skip the Quiz's own results screen.
  const [alreadyPassedOnEntry] = useState(
    () => (state.moduleQuizScores[moduleId] ?? 0) >= (quiz?.passThreshold ?? 1),
  )

  if (!quiz) return <p className="text-neutral-500">No quiz available for this module yet.</p>

  if (done || alreadyPassedOnEntry) {
    return (
      <div className="max-w-2xl rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950 p-6 flex flex-col gap-2">
        <div className="text-3xl">🏆</div>
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Module quiz passed!
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Score: {Math.round((state.moduleQuizScores[moduleId] ?? 0) * 100)}%
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <Quiz
        key={attempt}
        quiz={quiz}
        onComplete={(score, passed) => {
          recordModuleQuiz(moduleId, score, passed, quiz.xpReward)
          setLastPassed(passed)
          if (passed) celebrate()
        }}
        onContinue={lastPassed ? () => setDone(true) : () => setAttempt((a) => a + 1)}
        continueLabel={lastPassed ? 'Continue →' : 'Try again →'}
      />
    </div>
  )
}
