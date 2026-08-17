import { highlightPython } from '../lib/highlight'

interface CodeBlockProps {
  code: string
  onLineClick?: (lineIndex: number) => void
  highlightedLine?: number
  wrongLine?: number
}

export function CodeBlock({ code, onLineClick, highlightedLine, wrongLine }: CodeBlockProps) {
  const lines = code.split('\n')
  return (
    <pre className="rounded-md bg-neutral-950 text-neutral-100 font-mono text-sm p-3 overflow-x-auto">
      {lines.map((line, i) => (
        <div
          key={i}
          onClick={onLineClick ? () => onLineClick(i) : undefined}
          className={`px-1 -mx-1 rounded ${onLineClick ? 'cursor-pointer hover:bg-neutral-800' : ''} ${
            highlightedLine === i ? 'bg-emerald-900/50 outline outline-1 outline-emerald-500' : ''
          } ${wrongLine === i ? 'bg-red-900/50 outline outline-1 outline-red-500' : ''}`}
        >
          {line.length === 0 ? ' ' : highlightPython(line)}
        </div>
      ))}
    </pre>
  )
}
