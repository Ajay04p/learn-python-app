import { useState } from 'react'
import { CodeRunner } from './CodeRunner'
import { PredictOutput } from './PredictOutput'
import { Stepper } from './Stepper'
import { Quiz } from './Quiz'
import { useProgress } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { renderInline } from '../lib/text'
import type { LessonContent, Quiz as QuizType } from '../types'

export function LessonView({ content, quiz }: { content: LessonContent; quiz: QuizType }) {
  const { completeLesson, recordCheckpointQuiz, state } = useProgress()
  const [phase, setPhase] = useState<'lesson' | 'quiz' | 'done'>(
    state.completedLessons.includes(content.id) ? 'done' : 'lesson',
  )
  const [quizPassed, setQuizPassed] = useState(false)

  const handleQuizComplete = (score: number, passed: boolean) => {
    recordCheckpointQuiz(content.id, score, passed, quiz.xpReward)
    setQuizPassed(passed)
    if (passed) {
      completeLesson(content.id, content.completeXp)
      celebrate()
    }
  }

  if (phase === 'quiz') {
    return (
      <div className="max-w-2xl">
        <Quiz
          quiz={quiz}
          onComplete={handleQuizComplete}
          onContinue={quizPassed ? () => setPhase('done') : () => setPhase('lesson')}
          continueLabel={quizPassed ? 'Continue →' : 'Review lesson →'}
        />
        <button
          onClick={() => setPhase('lesson')}
          className="mt-3 text-sm text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
        >
          ← Back to lesson
        </button>
      </div>
    )
  }

  if (phase === 'done') {
    const score = state.checkpointQuizScores[content.id] ?? 0
    return (
      <div className="max-w-2xl rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950 p-6 flex flex-col gap-2">
        <div className="text-3xl">✅</div>
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Lesson complete: {content.title}
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Checkpoint quiz score: {Math.round(score * 100)}%.
        </p>
        <button
          onClick={() => setPhase('quiz')}
          className="self-start mt-2 text-sm text-emerald-700 dark:text-emerald-300 underline"
        >
          Retake checkpoint quiz
        </button>
      </div>
    )
  }

  const steps = [
    {
      label: 'Intro',
      content: (
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
            {content.title}
          </h1>
          {content.intro.map((p, i) => (
            <p key={i} className="text-neutral-600 dark:text-neutral-300">
              {renderInline(p)}
            </p>
          ))}
        </div>
      ),
    },
    {
      label: 'Try it yourself',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            {renderInline(content.tryIt.description)}
          </p>
          <CodeRunner initialCode={content.tryIt.code} packages={content.tryIt.packages} />
        </div>
      ),
    },
    {
      label: 'Predict the output',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            {renderInline(content.predict.description)}
          </p>
          <PredictOutput
            code={content.predict.code}
            options={content.predict.options}
            correctIndex={content.predict.correctIndex}
          />
        </div>
      ),
    },
    {
      label: 'Business scenario',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            {renderInline(content.scenario.description)}
          </p>
          <CodeRunner
            initialCode={content.scenario.initialCode}
            expectedOutput={content.scenario.expectedOutput}
            packages={content.scenario.packages}
          />
        </div>
      ),
    },
    {
      label: 'Recap',
      content: (
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
            You learned:
          </h2>
          <ul className="list-disc list-inside text-neutral-600 dark:text-neutral-300 text-sm flex flex-col gap-1">
            {content.recap.map((item, i) => (
              <li key={i}>{renderInline(item)}</li>
            ))}
          </ul>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            Ready for the checkpoint quiz? {quiz.questions.length} questions, mixed formats.
          </p>
        </div>
      ),
    },
  ]

  return (
    <div className="max-w-2xl">
      <Stepper steps={steps} onFinish={() => setPhase('quiz')} />
    </div>
  )
}
