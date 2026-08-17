import type { ReactNode } from 'react'

const KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'import', 'from',
  'as', 'class', 'try', 'except', 'finally', 'with', 'pass', 'break', 'continue',
  'and', 'or', 'not', 'is', 'None', 'True', 'False', 'lambda', 'yield',
])

const TOKEN_RE =
  /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\.?\d*\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b(?=\())|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gm

export function highlightPython(line: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0
  TOKEN_RE.lastIndex = 0
  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index))
    }
    const [full, comment, string, number, funcCall, word] = match
    if (comment) {
      nodes.push(
        <span key={key++} className="text-neutral-500">
          {comment}
        </span>,
      )
    } else if (string) {
      nodes.push(
        <span key={key++} className="text-emerald-400">
          {string}
        </span>,
      )
    } else if (number) {
      nodes.push(
        <span key={key++} className="text-amber-400">
          {number}
        </span>,
      )
    } else if (funcCall) {
      nodes.push(
        <span key={key++} className="text-sky-400">
          {funcCall}
        </span>,
      )
    } else if (word && KEYWORDS.has(word)) {
      nodes.push(
        <span key={key++} className="text-fuchsia-400 font-medium">
          {word}
        </span>,
      )
    } else {
      nodes.push(full)
    }
    lastIndex = match.index + full.length
  }
  if (lastIndex < line.length) nodes.push(line.slice(lastIndex))
  return nodes
}
