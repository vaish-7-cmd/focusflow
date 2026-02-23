import { useState, useEffect, useReducer, useCallback } from 'react'
import Header from './components/Header.jsx'
import WelcomeHero from './components/WelcomeHero.jsx'
import ProgressDashboard from './components/ProgressDashboard.jsx'
import TaskGrid from './components/TaskGrid.jsx'
import AddTaskModal from './components/AddTaskModal.jsx'
import FilterBar from './components/FilterBar.jsx'
import EmptyState from './components/EmptyState.jsx'
import ThemePanel from './components/ThemePanel.jsx'
import TabTimerBanner from './components/TabTimerBanner.jsx'
import CompletionModal from './components/CompletionModal.jsx'
import AuthPage from './components/AuthPage.jsx'
import { useTimers } from './hooks/useTimers.js'
import { useTheme } from './hooks/useTheme.js'
import { useAuth } from './hooks/useAuth.js'
import { useDocumentTitle } from './hooks/useDocumentTitle.js'
import { getTodayStr } from './utils/dateUtils.js'
import styles from './App.module.css'

const STORAGE_KEY = 'focusflow_v2_tasks'

function loadTasks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}

function tasksReducer(state, action) {
  switch (action.type) {
    case 'ADD':        return [action.task, ...state]
    case 'DELETE':     return state.filter(t => t.id !== action.id)
    case 'COMPLETE':   return state.map(t => t.id === action.id ? { ...t, completed: true,  completedDate: getTodayStr() } : t)
    case 'UNCOMPLETE': return state.map(t => t.id === action.id ? { ...t, completed: false, completedDate: null } : t)
    default: return state
  }
}

export default function App() {
  // ---- Auth ----
  const { user, error: authError, loading: authLoading, signUp, signIn, signOut, clearError } = useAuth()

  // ---- Tasks ----
  const [tasks, dispatch]         = useReducer(tasksReducer, [], loadTasks)
  const [showModal, setShowModal]  = useState(false)
  const [showTheme, setShowTheme]  = useState(false)
  const [filter, setFilter]        = useState('all')
  const [completionTask, setCompletionTask] = useState(null)

  const {
    timeLeft, activeTimer, paused,
    startTimer, pauseTimer, resumeTimer, stopTimer,
  } = useTimers(tasks, (taskId) => {
    dispatch({ type: 'COMPLETE', id: taskId })
    setCompletionTask(taskId)
  })

  const { theme, updateTheme, bgStyle, cardBg, cardBorder, cardIsDark, BG_PRESETS, CARD_PRESETS } = useTheme()

  useDocumentTitle(activeTimer, timeLeft, tasks, paused)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)) } catch {}
  }, [tasks])

  const handleAddTask = useCallback((taskData) => {
    dispatch({ type: 'ADD', task: { id: Date.now().toString(), ...taskData, completed: false, createdDate: getTodayStr(), completedDate: null } })
    setShowModal(false)
  }, [])

  const handleDelete     = useCallback((id) => { stopTimer(id); dispatch({ type: 'DELETE', id }) }, [stopTimer])
  const handleComplete   = useCallback((id) => { stopTimer(id); dispatch({ type: 'COMPLETE', id }); setCompletionTask(id) }, [stopTimer])
  const handleUncomplete = useCallback((id) => dispatch({ type: 'UNCOMPLETE', id }), [])

  const filteredTasks = tasks.filter(t =>
    filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true
  )

  const today          = getTodayStr()
  const todayTasks     = tasks.filter(t => t.createdDate === today)
  const completedToday = todayTasks.filter(t => t.completed && t.completedDate === today)
  const totalMinutes   = completedToday.reduce((acc, t) => acc + t.duration, 0)
  const progress       = todayTasks.length > 0 ? Math.round((completedToday.length / todayTasks.length) * 100) : 0
  const completionTaskObj = completionTask ? tasks.find(t => t.id === completionTask) : null

  // ---- Not signed in → show auth ----
  if (!user) {
    return (
      <AuthPage
        onSignUp={signUp}
        onSignIn={signIn}
        error={authError}
        loading={authLoading}
        clearError={clearError}
      />
    )
  }

  // ---- Signed in → show app ----
  return (
    <div className={styles.app} style={{ background: bgStyle, backgroundAttachment: 'fixed' }}>
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />
      <div className={styles.blob3} aria-hidden="true" />

      <Header
        onAddTask={() => setShowModal(true)}
        onOpenTheme={() => setShowTheme(true)}
        user={user}
        onSignOut={signOut}
      />

      <main className={styles.main}>
        <WelcomeHero userName={user.name} />

        <ProgressDashboard
          total={todayTasks.length}
          completed={completedToday.length}
          progress={progress}
          totalMinutes={totalMinutes}
        />

        <FilterBar filter={filter} onChange={setFilter} counts={{
          all:       tasks.length,
          active:    tasks.filter(t => !t.completed).length,
          completed: tasks.filter(t =>  t.completed).length,
        }} />

        {filteredTasks.length === 0 ? (
          <EmptyState filter={filter} onAdd={() => setShowModal(true)} />
        ) : (
          <TaskGrid
            tasks={filteredTasks}
            timeLeft={timeLeft}
            activeTimer={activeTimer}
            paused={paused}
            onStart={startTimer}
            onPause={pauseTimer}
            onResume={resumeTimer}
            onStop={stopTimer}
            onComplete={handleComplete}
            onUncomplete={handleUncomplete}
            onDelete={handleDelete}
            cardBg={cardBg}
            cardBorder={cardBorder}
            cardIsDark={cardIsDark}
          />
        )}
      </main>

      <TabTimerBanner activeTimer={activeTimer} timeLeft={timeLeft} tasks={tasks} paused={paused}
        onPause={pauseTimer} onResume={resumeTimer} onStop={stopTimer} />

      {showTheme && (
        <>
          <div className={styles.themeOverlay} onClick={() => setShowTheme(false)} />
          <ThemePanel theme={theme} updateTheme={updateTheme} BG_PRESETS={BG_PRESETS} CARD_PRESETS={CARD_PRESETS} onClose={() => setShowTheme(false)} />
        </>
      )}

      {showModal && <AddTaskModal onAdd={handleAddTask} onClose={() => setShowModal(false)} />}

      {completionTaskObj && (
        <CompletionModal
          task={completionTaskObj}
          completedCount={completedToday.length}
          onClose={() => setCompletionTask(null)}
          onNext={() => { setCompletionTask(null); setShowModal(true) }}
        />
      )}
    </div>
  )
}
