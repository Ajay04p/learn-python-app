import type { ReactNode } from 'react'

export function renderInline(text: string): ReactNode {
  const parts = text.split(/`([^`]+)`/g)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="text-[0.85em] px-1 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800">
        {part}
      </code>
    ) : (
      part
    ),
  )
}
