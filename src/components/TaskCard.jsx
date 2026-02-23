import { useState } from 'react'
import { formatTime } from '../utils/dateUtils.js'
import { getSubject } from '../utils/subjects.js'
import styles from './TaskCard.module.css'

const RING_R = 34
const RING_CIRC = 2 * Math.PI * RING_R

export default function TaskCard({
  task, timeLeft, isActive, isPaused,
  onStart, onPause, onResume, onStop,
  onComplete, onUncomplete, onDelete,
  cardBg, cardBorder, cardIsDark,
}) {
  const [justCompleted, setJustCompleted] = useState(false)
  const subject = getSubject(task.subject)
  const totalSeconds = task.duration * 60
  const remaining = timeLeft ?? totalSeconds
  const timerPct = 1 - remaining / totalSeconds
  const ringOffset = RING_CIRC * (1 - timerPct)
  const displayTime = formatTime(remaining)

  const timerStatus = isActive && !isPaused ? 'running'
    : isPaused || timeLeft !== undefined ? 'paused'
    : 'idle'

  const ringColor = isActive && !isPaused ? 'url(#cardGrad)'
    : isPaused ? '#f59e0b'
    : task.completed ? '#10b981'
    : 'rgba(199,210,254,0.9)'

  // Dark card text overrides
  const textColor      = cardIsDark ? 'rgba(255,255,255,0.92)' : undefined
  const subTextColor   = cardIsDark ? 'rgba(255,255,255,0.5)'  : undefined
  const timerMainColor = isActive && !isPaused
    ? (cardIsDark ? '#a5b4fc' : 'var(--indigo-600)')
    : isPaused ? '#d97706'
    : task.completed ? '#16a34a'
    : (cardIsDark ? 'rgba(255,255,255,0.9)' : 'var(--indigo-900)')

  const handleComplete = () => {
    setJustCompleted(true)
    onComplete()
  }

  return (
    <article
      className={`
        ${styles.card}
        ${task.completed ? styles.completed : ''}
        ${isActive ? styles.active : ''}
        animate-task-enter
      `}
      style={{
        background: cardBg,
        borderColor: cardBorder,
        ...(cardIsDark ? { boxShadow: '0 4px 24px rgba(0,0,0,0.35)' } : {}),
      }}
    >
      <div className={styles.topAccent} />

      {task.completed && (
        <div className={styles.sparkles} aria-hidden="true">
          {[...Array(6)].map((_, i) => <div key={i} className={styles.sparkle} style={{ '--i': i }} />)}
        </div>
      )}

      {/* Top bar */}
      <div className={styles.topBar}>
        <div className={styles.subjectBadge} style={{ background: subject.bg, color: subject.color }}>
          <span className={styles.subjectEmoji}>{subject.emoji}</span>
          <span className={styles.subjectName}>{task.subject}</span>
        </div>
        <button className={styles.deleteBtn} onClick={onDelete} aria-label={`Delete ${task.subject}`} title="Delete">×</button>
      </div>

      {/* Timer */}
      <div className={styles.timerRow}>
        <div className={styles.timerLeft}>
          <div
            className={`${styles.timerDigits} ${isActive && !isPaused ? styles.timerRunning : ''}`}
            style={{ color: timerMainColor }}
          >
            {task.completed ? '✓ Done' : displayTime}
          </div>
          <div className={styles.timerStatus} style={{ color: subTextColor }}>
            {timerStatus === 'running' && <><span className={styles.dot} />Focusing</>}
            {timerStatus === 'paused'  && <><span className={`${styles.dot} ${styles.dotYellow}`} />Paused</>}
            {timerStatus === 'idle' && !task.completed && `${task.duration} min session`}
          </div>
        </div>

        <div className={styles.timerRing}>
          <svg width="82" height="82" viewBox="0 0 82 82">
            <defs>
              <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
            </defs>
            <circle cx="41" cy="41" r={RING_R} fill="none" stroke={cardIsDark ? 'rgba(255,255,255,0.1)' : 'rgba(199,210,254,0.55)'} strokeWidth="7" />
            <circle
              cx="41" cy="41" r={RING_R}
              fill="none" stroke={ringColor} strokeWidth="7" strokeLinecap="round"
              strokeDasharray={RING_CIRC} strokeDashoffset={ringOffset}
              transform="rotate(-90 41 41)"
              style={{ transition: 'stroke-dashoffset 0.6s linear, stroke 0.3s' }}
            />
            {isActive && !isPaused && (
              <circle cx="41" cy="41" r="16" fill="rgba(99,102,241,0.06)">
                <animate attributeName="r" values="10;18;10" dur="2.2s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite"/>
              </circle>
            )}
            <text x="41" y="45" textAnchor="middle"
              style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", fontWeight: 600,
                fill: isActive && !isPaused ? '#818cf8' : task.completed ? '#16a34a' : (cardIsDark ? 'rgba(255,255,255,0.4)' : 'var(--indigo-300)') }}
            >
              {task.completed ? '✓' : `${Math.round(timerPct * 100)}%`}
            </text>
          </svg>
        </div>
      </div>

      {task.notes && !task.completed && (
        <p className={styles.notes} style={{ color: subTextColor, borderLeftColor: cardIsDark ? 'rgba(129,140,248,0.5)' : undefined, background: cardIsDark ? 'rgba(255,255,255,0.06)' : undefined }}>
          {task.notes}
        </p>
      )}

      {!task.completed && (
        <div className={styles.actions}>
          {timerStatus === 'idle' && (
            <>
              <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onStart}>▶ Start</button>
              <button className={`${styles.btn} ${styles.btnGhost}`} style={cardIsDark ? { background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.8)' } : {}} onClick={handleComplete}>✓ Done</button>
            </>
          )}
          {timerStatus === 'running' && (
            <>
              <button className={`${styles.btn} ${styles.btnYellow}`} onClick={onPause}>⏸ Pause</button>
              <button className={`${styles.btn} ${styles.btnGhost}`} style={cardIsDark ? { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' } : {}} onClick={onStop}>■ Reset</button>
              <button className={`${styles.btn} ${styles.btnGreen}`} onClick={handleComplete}>✓ Done</button>
            </>
          )}
          {timerStatus === 'paused' && (
            <>
              <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onResume}>▶ Resume</button>
              <button className={`${styles.btn} ${styles.btnGhost}`} style={cardIsDark ? { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' } : {}} onClick={onStop}>■ Reset</button>
              <button className={`${styles.btn} ${styles.btnGreen}`} onClick={handleComplete}>✓ Done</button>
            </>
          )}
        </div>
      )}

      {task.completed && (
        <div className={styles.completedFooter}>
          <div className={styles.completedPill}>🎉 Completed!</div>
          <button className={styles.undoBtn} onClick={onUncomplete}>Undo</button>
        </div>
      )}
    </article>
  )
}
