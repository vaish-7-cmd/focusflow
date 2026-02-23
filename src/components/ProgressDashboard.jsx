import { useRef, useEffect, useState } from 'react'
import styles from './ProgressDashboard.module.css'

const RADIUS = 50
const CIRC = 2 * Math.PI * RADIUS

export default function ProgressDashboard({ total, completed, progress, totalMinutes }) {
  const [animatedProgress, setAnimatedProgress] = useState(0)

  // Animate the ring when progress changes
  useEffect(() => {
    const t = setTimeout(() => setAnimatedProgress(progress), 100)
    return () => clearTimeout(t)
  }, [progress])

  const offset = CIRC * (1 - animatedProgress / 100)

  const stats = [
    { label: 'Tasks Today',  value: total,        icon: '📋', color: 'var(--indigo-500)' },
    { label: 'Completed',    value: completed,    icon: '✅', color: '#10b981' },
    { label: 'Mins Studied', value: totalMinutes, icon: '⏱️', color: 'var(--violet-500)' },
  ]

  return (
    <section className={`${styles.dashboard} animate-fade-up`} aria-label="Daily progress">
      {/* Ring */}
      <div className={styles.ringSection}>
        <svg width="120" height="120" viewBox="0 0 120 120" className={styles.ringSvg}>
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#38bdf8" />
              <stop offset="40%"  stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <filter id="ringGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {/* Track */}
          <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="rgba(199,210,254,0.55)" strokeWidth="9" />
          {/* Fill arc */}
          <circle
            cx="60" cy="60" r={RADIUS}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
            filter="url(#ringGlow)"
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)' }}
          />
          <text x="60" y="54" textAnchor="middle" className={styles.ringPct}>{animatedProgress}%</text>
          <text x="60" y="70" textAnchor="middle" className={styles.ringLabel}>complete</text>
        </svg>

        <div className={styles.ringCaption}>
          <p className={styles.ringTitle}>Daily Goal</p>
          <p className={styles.ringSubtitle}>
            {completed} of {total} task{total !== 1 ? 's' : ''} done
          </p>
        </div>
      </div>

      <div className={styles.divider} />

      {/* Stats */}
      <div className={styles.statsSection}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`${styles.statCard} animate-fade-up`}
            style={{ animationDelay: `${0.1 + i * 0.07}s` }}
          >
            <span className={styles.statIcon}>{s.icon}</span>
            <div>
              <div className={styles.statValue} style={{ color: s.color }}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className={styles.barSection}>
        <div className={styles.barBg}>
          <div
            className={styles.barFill}
            style={{ width: `${animatedProgress}%` }}
            role="progressbar"
            aria-valuenow={animatedProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>
    </section>
  )
}
