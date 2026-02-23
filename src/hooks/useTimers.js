import { useState, useRef, useCallback } from 'react'

export function useTimers(tasks, onTimerComplete) {
  const [timeLeft, setTimeLeft]     = useState({})
  const [activeTimer, setActiveTimer] = useState(null)
  const [paused, setPaused]         = useState({})
  const intervals = useRef({})

  const clearTaskInterval = (id) => {
    if (intervals.current[id]) {
      clearInterval(intervals.current[id])
      delete intervals.current[id]
    }
  }

  const startTimer = useCallback((taskId, totalSeconds) => {
    clearTaskInterval(taskId)

    // Initialize timeLeft only if not already set (resuming)
    setTimeLeft(prev => ({
      ...prev,
      [taskId]: prev[taskId] ?? totalSeconds,
    }))
    setActiveTimer(taskId)
    setPaused(prev => ({ ...prev, [taskId]: false }))

    intervals.current[taskId] = setInterval(() => {
      setTimeLeft(prev => {
        const current = prev[taskId] ?? totalSeconds
        const next = current - 1

        if (next <= 0) {
          clearTaskInterval(taskId)
          setActiveTimer(null)
          onTimerComplete(taskId)
          return { ...prev, [taskId]: 0 }
        }
        return { ...prev, [taskId]: next }
      })
    }, 1000)
  }, [onTimerComplete])

  const pauseTimer = useCallback((taskId) => {
    clearTaskInterval(taskId)
    setPaused(prev => ({ ...prev, [taskId]: true }))
  }, [])

  const resumeTimer = useCallback((taskId) => {
    const task = { id: taskId }
    setPaused(prev => ({ ...prev, [taskId]: false }))

    intervals.current[taskId] = setInterval(() => {
      setTimeLeft(prev => {
        const current = prev[taskId] ?? 0
        const next = current - 1

        if (next <= 0) {
          clearTaskInterval(taskId)
          setActiveTimer(null)
          onTimerComplete(taskId)
          return { ...prev, [taskId]: 0 }
        }
        return { ...prev, [taskId]: next }
      })
    }, 1000)
  }, [onTimerComplete])

  const stopTimer = useCallback((taskId) => {
    clearTaskInterval(taskId)
    setActiveTimer(prev => prev === taskId ? null : prev)
    setPaused(prev => {
      const updated = { ...prev }
      delete updated[taskId]
      return updated
    })
    setTimeLeft(prev => {
      const updated = { ...prev }
      delete updated[taskId]
      return updated
    })
  }, [])

  return { timeLeft, activeTimer, paused, startTimer, pauseTimer, resumeTimer, stopTimer }
}
