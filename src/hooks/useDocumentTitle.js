import { useEffect, useRef } from 'react'
import { formatTime } from '../utils/dateUtils.js'

const DEFAULT_TITLE = 'FocusFlow — Study Smarter'

export function useDocumentTitle(activeTimer, timeLeft, tasks, paused) {
  const frameRef = useRef(null)

  useEffect(() => {
    if (!activeTimer || paused[activeTimer]) {
      // Restore original title when not running
      document.title = DEFAULT_TITLE
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      return
    }

    const task = tasks.find(t => t.id === activeTimer)
    const remaining = timeLeft[activeTimer]

    if (remaining === undefined || remaining <= 0) {
      document.title = DEFAULT_TITLE
      return
    }

    const subject = task?.subject ?? 'Study'
    const time = formatTime(remaining)
    
    // Pulsing ⏱ indicator so it's noticeable in the tab
    const tick = (remaining % 2 === 0) ? '⏱' : '▶'
    document.title = `${tick} ${time} — ${subject} | FocusFlow`

    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [activeTimer, timeLeft, tasks, paused])
}
