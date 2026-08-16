import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Lesson1 } from './lessons/Lesson1'
import { curriculum } from './data/curriculum'

const lessonComponents: Record<string, () => React.ReactElement> = {
  variables: Lesson1,
}

function App() {
  const [activeId, setActiveId] = useState('variables')
  const ActiveLesson = lessonComponents[activeId]
  const activeMeta = curriculum.find((l) => l.id === activeId)

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <header className="border-b border-neutral-200 dark:border-neutral-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐍</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">PyPath</span>
        </div>
        <div className="text-sm text-neutral-500 dark:text-neutral-400">
          🔥 0-day streak · {activeMeta ? `Lesson: ${activeMeta.title}` : ''}
        </div>
      </header>
      <div className="flex flex-col md:flex-row">
        <Sidebar activeId={activeId} onSelect={setActiveId} />
        <main className="flex-1 p-6">
          {ActiveLesson ? <ActiveLesson /> : <p>Lesson coming soon.</p>}
        </main>
      </div>
    </div>
  )
}

export default App
