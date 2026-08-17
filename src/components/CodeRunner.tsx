import { useState } from 'react'
import { runPython } from '../lib/pyodide'

interface CodeRunnerProps {
  initialCode: string
  expectedOutput?: string
  packages?: string[]
  loadingLabel?: string
}

export function CodeRunner({ initialCode, expectedOutput, packages, loadingLabel }: CodeRunnerProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState<string | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [running, setRunning] = useState(false)
  const [loadingRuntime, setLoadingRuntime] = useState(false)

  const handleRun = async () => {
    setRunning(true)
    setLoadingRuntime(true)
    const result = await runPython(code, packages)
    setLoadingRuntime(false)
    setOutput(result.stdout)
    setImages(result.images)
    setError(result.error)
    setRunning(false)
  }

  const passed =
    expectedOutput !== undefined &&
    output !== null &&
    error === null &&
    output.trim() === expectedOutput.trim()

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden">
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={code.split('\n').length + 1}
        className="w-full font-mono text-sm p-3 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 outline-none resize-none"
      />
      <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2">
        <button
          onClick={handleRun}
          disabled={running}
          className="rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-medium px-3 py-1.5"
        >
          {loadingRuntime ? (loadingLabel ?? 'Loading Python…') : running ? 'Running…' : '▶ Run'}
        </button>
        {expectedOutput !== undefined && output !== null && (
          <span
            className={`text-sm font-medium ${passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}
          >
            {passed ? '✓ Correct!' : 'Not quite — try again'}
          </span>
        )}
      </div>
      {(output !== null || error) && (
        <div className="border-t border-neutral-200 dark:border-neutral-700 bg-neutral-950 text-neutral-100 px-3 py-2 font-mono text-sm whitespace-pre-wrap">
          {error ? <span className="text-red-400">{error}</span> : output || (images.length === 0 && <span className="text-neutral-500">(no output)</span>)}
        </div>
      )}
      {images.length > 0 && (
        <div className="border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-3 flex flex-col gap-2">
          {images.map((src, i) => (
            <img key={i} src={src} alt="Chart output" className="max-w-full rounded border border-neutral-200 dark:border-neutral-700" />
          ))}
        </div>
      )}
    </div>
  )
}
