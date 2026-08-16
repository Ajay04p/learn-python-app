import { useState } from 'react'

interface PredictOutputProps {
  code: string
  options: string[]
  correctIndex: number
}

export function PredictOutput({ code, options, correctIndex }: PredictOutputProps) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 p-4">
      <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
        What does this print?
      </p>
      <pre className="rounded-md bg-neutral-950 text-neutral-100 font-mono text-sm p-3 mb-3 overflow-x-auto">
        {code}
      </pre>
      <div className="flex flex-col gap-2">
        {options.map((opt, i) => {
          const isSelected = selected === i
          const isCorrect = i === correctIndex
          const showState = selected !== null
          return (
            <button
              key={i}
              onClick={() => setSelected(i)}
              disabled={selected !== null}
              className={`text-left font-mono text-sm rounded-md border px-3 py-2 transition-colors ${
                showState && isCorrect
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                  : showState && isSelected && !isCorrect
                    ? 'border-red-500 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300'
                    : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500'
              }`}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {selected !== null && (
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
          {selected === correctIndex
            ? 'Nice — that\'s right.'
            : `Not quite. The correct answer is "${options[correctIndex]}".`}
        </p>
      )}
    </div>
  )
}
