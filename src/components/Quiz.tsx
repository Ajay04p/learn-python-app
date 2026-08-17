import { useState } from 'react'
import type { Quiz as QuizType, QuizQuestion } from '../types'
import { CodeBlock } from './CodeBlock'

interface QuizProps {
  quiz: QuizType
  onComplete: (score: number, passed: boolean) => void
  onContinue?: () => void
  continueLabel?: string
}

function QuestionCard({
  question,
  onAnswered,
}: {
  question: QuizQuestion
  onAnswered: (correct: boolean) => void
}) {
  const [answered, setAnswered] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [textAnswer, setTextAnswer] = useState('')
  const [chosenIndex, setChosenIndex] = useState<number | null>(null)
  const [chosenLine, setChosenLine] = useState<number | null>(null)

  const submit = (isCorrect: boolean) => {
    setAnswered(true)
    setCorrect(isCorrect)
    onAnswered(isCorrect)
  }

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 p-4 flex flex-col gap-3">
      <p className="font-medium text-neutral-900 dark:text-neutral-100">{question.prompt}</p>

      {question.code && (question.type === 'predict-output' || question.type === 'bug-hunt') && (
        <CodeBlock
          code={question.code}
          onLineClick={
            question.type === 'bug-hunt' && !answered
              ? (i) => {
                  setChosenLine(i)
                  submit(i === question.buggyLineIndex)
                }
              : undefined
          }
          highlightedLine={
            question.type === 'bug-hunt' && answered ? question.buggyLineIndex : undefined
          }
          wrongLine={
            question.type === 'bug-hunt' && answered && chosenLine !== question.buggyLineIndex
              ? chosenLine ?? undefined
              : undefined
          }
        />
      )}

      {(question.type === 'mcq' || question.type === 'predict-output') && question.options && (
        <div className="flex flex-col gap-2">
          {question.options.map((opt, i) => {
            const showState = answered
            const isChosen = chosenIndex === i
            const isCorrectOpt = i === question.correctIndex
            return (
              <button
                key={i}
                disabled={answered}
                onClick={() => {
                  setChosenIndex(i)
                  submit(i === question.correctIndex)
                }}
                className={`text-left whitespace-pre-line font-mono text-sm rounded-md border px-3 py-2 transition-colors ${
                  showState && isCorrectOpt
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : showState && isChosen && !isCorrectOpt
                      ? 'border-red-500 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300'
                      : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500'
                }`}
              >
                {opt}
              </button>
            )
          })}
        </div>
      )}

      {question.type === 'fill-blank' && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (answered) return
            const isCorrect =
              textAnswer.trim().toLowerCase() === (question.blankAnswer ?? '').trim().toLowerCase()
            submit(isCorrect)
          }}
          className="flex gap-2"
        >
          <input
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            disabled={answered}
            placeholder="Type your answer"
            className="flex-1 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 font-mono text-sm outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={answered}
            className="rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-medium px-4"
          >
            Check
          </button>
        </form>
      )}

      {answered && (
        <p
          className={`text-sm ${correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}
        >
          {correct ? '✓ Correct — ' : '✗ Not quite — '}
          {question.explanation}
        </p>
      )}
    </div>
  )
}

export function Quiz({ quiz, onComplete, onContinue, continueLabel = 'Continue →' }: QuizProps) {
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [awaitingNext, setAwaitingNext] = useState(false)
  const [finished, setFinished] = useState(false)

  const question = quiz.questions[index]
  const isLast = index === quiz.questions.length - 1

  const handleAnswered = (correct: boolean) => {
    if (correct) setCorrectCount((c) => c + 1)
    setAwaitingNext(true)
  }

  const handleNext = () => {
    if (isLast) {
      const finalCorrect = correctCount
      const score = finalCorrect / quiz.questions.length
      setFinished(true)
      onComplete(score, score >= quiz.passThreshold)
    } else {
      setIndex((i) => i + 1)
      setAwaitingNext(false)
    }
  }

  if (finished) {
    const score = correctCount / quiz.questions.length
    const passed = score >= quiz.passThreshold
    return (
      <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 p-6 text-center flex flex-col gap-2">
        <div className="text-3xl">{passed ? '🎉' : '💪'}</div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {passed ? 'Quiz passed!' : 'Almost there'}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm">
          You scored {correctCount}/{quiz.questions.length} ({Math.round(score * 100)}%)
          {passed ? ` — +${quiz.xpReward} XP` : ' — review the lesson and try again anytime.'}
        </p>
        {onContinue && (
          <button
            onClick={onContinue}
            className="self-center mt-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2"
          >
            {continueLabel}
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs text-neutral-400">
        <span>{quiz.title}</span>
        <span>
          Question {index + 1} / {quiz.questions.length}
        </span>
      </div>
      <QuestionCard key={question.id} question={question} onAnswered={handleAnswered} />
      {awaitingNext && (
        <button
          onClick={handleNext}
          className="self-end rounded-md bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-medium px-4 py-2"
        >
          {isLast ? 'See results' : 'Next question →'}
        </button>
      )}
    </div>
  )
}
