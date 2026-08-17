import { useState } from 'react'
import { CodeRunner } from '../components/CodeRunner'
import { PredictOutput } from '../components/PredictOutput'
import { Stepper } from '../components/Stepper'
import { Quiz } from '../components/Quiz'
import { useProgress } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { variablesCheckpointQuiz } from '../data/quizzes'

const LESSON_ID = 'variables'
const LESSON_COMPLETE_XP = 40

export function Lesson1() {
  const { completeLesson, recordCheckpointQuiz, state } = useProgress()
  const [phase, setPhase] = useState<'lesson' | 'quiz' | 'done'>(
    state.completedLessons.includes(LESSON_ID) ? 'done' : 'lesson',
  )

  const [quizPassed, setQuizPassed] = useState(false)

  const handleQuizComplete = (score: number, passed: boolean) => {
    recordCheckpointQuiz(LESSON_ID, score, passed, variablesCheckpointQuiz.xpReward)
    setQuizPassed(passed)
    if (passed) {
      completeLesson(LESSON_ID, LESSON_COMPLETE_XP)
      celebrate()
    }
  }

  if (phase === 'quiz') {
    return (
      <div className="max-w-2xl">
        <Quiz
          quiz={variablesCheckpointQuiz}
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
    const score = state.checkpointQuizScores[LESSON_ID] ?? 0
    return (
      <div className="max-w-2xl rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950 p-6 flex flex-col gap-2">
        <div className="text-3xl">✅</div>
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Lesson complete: Variables & data types
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Checkpoint quiz score: {Math.round(score * 100)}%. Next lesson unlocks soon.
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
            Variables & data types
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300">
            A variable is just a labeled box that holds a piece of data — a customer's
            name, an order total, a region code. Instead of re-typing a value every
            time, you give it a name and reuse it.
          </p>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            You'll use three data types constantly: text (<code>str</code>), whole
            numbers (<code>int</code>), and decimals (<code>float</code>).
          </p>
        </div>
      ),
    },
    {
      label: 'Try it yourself',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            Press Run — first run loads Python in your browser, so it takes a few
            seconds.
          </p>
          <CodeRunner
            initialCode={`customer_name = "Priya Patel"\norder_total = 249.99\nitems_ordered = 3\n\nprint(customer_name)\nprint(order_total)\nprint(items_ordered)`}
          />
        </div>
      ),
    },
    {
      label: 'Predict the output',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            Read the code below — don't run it yet. What do you think it prints?
          </p>
          <PredictOutput
            code={`region = "West"\nregion = "East"\nprint(region)`}
            options={['West', 'East', 'WestEast', 'Error']}
            correctIndex={1}
          />
        </div>
      ),
    },
    {
      label: 'Business scenario',
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            A vendor invoice needs three fields captured. Store the vendor name{' '}
            <code>"Acme Supplies"</code> in a variable called <code>vendor_name</code>,
            the invoice amount <code>1450.50</code> in <code>invoice_amount</code>, and
            print them both, amount second.
          </p>
          <CodeRunner
            initialCode={`# Your code here\nvendor_name = ...\ninvoice_amount = ...\n\nprint(vendor_name)\nprint(invoice_amount)`}
            expectedOutput={'Acme Supplies\n1450.5'}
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
            <li>Variables store data under a reusable name</li>
            <li>
              The three core data types: <code>str</code>, <code>int</code>,{' '}
              <code>float</code>
            </li>
            <li>Reassigning a variable overwrites its previous value</li>
          </ul>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            Ready for the checkpoint quiz? 4 questions, mixed formats.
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
