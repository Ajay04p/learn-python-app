import { curriculum } from '../data/curriculum'

interface SidebarProps {
  activeId: string
  onSelect: (id: string) => void
}

export function Sidebar({ activeId, onSelect }: SidebarProps) {
  return (
    <nav className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-700 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-3">
        Python for BAs
      </p>
      <ul className="flex flex-col gap-1">
        {curriculum.map((lesson) => (
          <li key={lesson.id}>
            <button
              onClick={() => lesson.available && onSelect(lesson.id)}
              disabled={!lesson.available}
              className={`w-full text-left rounded-md px-3 py-2 text-sm transition-colors ${
                activeId === lesson.id
                  ? 'bg-emerald-600 text-white'
                  : lesson.available
                    ? 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200'
                    : 'text-neutral-400 dark:text-neutral-600 cursor-not-allowed'
              }`}
            >
              <div className="font-medium">{lesson.title}</div>
              <div
                className={`text-xs ${activeId === lesson.id ? 'text-emerald-100' : 'text-neutral-400 dark:text-neutral-500'}`}
              >
                {lesson.available ? lesson.hook : 'Coming soon'}
              </div>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
