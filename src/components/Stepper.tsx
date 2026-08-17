import { useState } from 'react'
import type { ReactNode } from 'react'

interface StepperProps {
  steps: { label: string; content: ReactNode }[]
  onFinish: () => void
  finishLabel?: string
}

export function Stepper({ steps, onFinish, finishLabel = 'Take the checkpoint quiz →' }: StepperProps) {
  const [index, setIndex] = useState(0)
  const isLast = index === steps.length - 1

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= index ? 'bg-emerald-500' : 'bg-neutral-200 dark:bg-neutral-700'
            }`}
            aria-label={`Go to step ${i + 1}: ${step.label}`}
          />
        ))}
      </div>
      <p className="text-xs font-medium uppercase tracking-wide text-neutral-400">
        Step {index + 1} of {steps.length} · {steps[index].label}
      </p>

      <div>{steps[index].content}</div>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="rounded-md border border-neutral-200 dark:border-neutral-700 text-sm font-medium px-4 py-2 disabled:opacity-40 text-neutral-700 dark:text-neutral-200"
        >
          ← Back
        </button>
        {isLast ? (
          <button
            onClick={onFinish}
            className="rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2"
          >
            {finishLabel}
          </button>
        ) : (
          <button
            onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
            className="rounded-md bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-medium px-4 py-2"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
