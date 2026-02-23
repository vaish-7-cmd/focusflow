import styles from './TabTimerBanner.module.css'
import { formatTime } from '../utils/dateUtils.js'

/**
 * A slim sticky banner that shows the active timer even when the page is scrolled
 * or the window is in the background. Works alongside the document title approach.
 */
export default function TabTimerBanner({ activeTimer, timeLeft, tasks, paused, onPause, onResume, onStop }) {
  if (!activeTimer) return null

  const task = tasks.find(t => t.id === activeTimer)
  if (!task) return null

  const remaining = timeLeft[activeTimer] ?? 0
  const isPaused = !!paused[activeTimer]
  const time = formatTime(remaining)

  return (
    <div className={`${styles.banner} ${isPaused ? styles.paused : styles.running}`} role="status" aria-live="polite">
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.pulse} aria-hidden="true" />
          <span className={styles.label}>
            {isPaused ? '⏸ Paused' : '▶ Focusing'}
          </span>
          <span className={styles.subject}>{task.subject}</span>
        </div>

        <div className={styles.center}>
          <span className={styles.time}>{time}</span>
        </div>

        <div className={styles.right}>
          {isPaused ? (
            <button className={styles.bannerBtn} onClick={() => onResume(activeTimer)}>▶ Resume</button>
          ) : (
            <button className={styles.bannerBtn} onClick={() => onPause(activeTimer)}>⏸ Pause</button>
          )}
          <button className={`${styles.bannerBtn} ${styles.bannerBtnStop}`} onClick={() => onStop(activeTimer)}>■ Stop</button>
        </div>
      </div>
    </div>
  )
}
