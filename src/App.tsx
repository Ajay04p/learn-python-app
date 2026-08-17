import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { LessonView } from './components/LessonView'
import { ModuleQuizView } from './components/ModuleQuizView'
import { ProgressDashboard } from './components/ProgressDashboard'
import { StreakWidget } from './components/StreakWidget'
import { XPBar } from './components/XPBar'
import { ThemeToggle } from './components/ThemeToggle'
import { BadgeToast } from './components/BadgeToast'
import { ProgressProvider } from './lib/progress'
import { curriculum } from './data/curriculum'
import { lessonContentById } from './data/lessons'
import { checkpointQuizById } from './data/quizzes'

function AppShell() {
  const [view, setView] = useState('variables')

  const activeMeta = curriculum.find((l) => l.id === view)
  const activeLessonContent = lessonContentById[view]
  const activeQuiz = checkpointQuizById[view]
  const isModuleQuiz = view.endsWith('-quiz')

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <header className="border-b border-neutral-200 dark:border-neutral-700 px-6 py-4 flex items-center justify-between gap-4">
        <button
          onClick={() => setView('variables')}
          className="flex items-center gap-2 shrink-0"
        >
          <span className="text-xl">🐍</span>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">PyPath</span>
        </button>
        <div className="flex items-center gap-4">
          <StreakWidget />
          <XPBar />
          <button
            onClick={() => setView('progress')}
            className={`text-sm font-medium rounded-md px-3 py-1.5 ${
              view === 'progress'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900'
                : 'border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
            }`}
          >
            📊 Progress
          </button>
          <ThemeToggle />
        </div>
      </header>
      <div className="flex flex-col md:flex-row">
        <Sidebar activeId={view} onSelect={setView} />
        <main className="flex-1 p-6">
          {view === 'progress' ? (
            <ProgressDashboard />
          ) : isModuleQuiz ? (
            <ModuleQuizView key={view} moduleId={view.replace('-quiz', '')} />
          ) : activeLessonContent && activeQuiz ? (
            <LessonView key={activeLessonContent.id} content={activeLessonContent} quiz={activeQuiz} />
          ) : (
            <p className="text-neutral-500">{activeMeta ? 'Coming soon.' : 'Select a lesson.'}</p>
          )}
        </main>
      </div>
      <BadgeToast />
    </div>
  )
}

function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  )
}

export default App
