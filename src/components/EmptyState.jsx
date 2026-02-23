import styles from './EmptyState.module.css'

const STATES = {
  all: {
    illustration: (
      <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Desk */}
        <rect x="10" y="72" width="100" height="8" rx="4" fill="url(#deskGrad)" opacity="0.6"/>
        {/* Monitor */}
        <rect x="38" y="30" width="44" height="32" rx="6" fill="url(#monGrad)" opacity="0.85"/>
        <rect x="42" y="34" width="36" height="22" rx="4" fill="white" opacity="0.7"/>
        {/* Screen lines */}
        <rect x="46" y="38" width="20" height="2" rx="1" fill="url(#lineGrad)" opacity="0.6"/>
        <rect x="46" y="43" width="28" height="2" rx="1" fill="url(#lineGrad)" opacity="0.4"/>
        <rect x="46" y="48" width="16" height="2" rx="1" fill="url(#lineGrad)" opacity="0.3"/>
        {/* Stand */}
        <rect x="57" y="62" width="6" height="10" rx="2" fill="url(#deskGrad)" opacity="0.5"/>
        <rect x="50" y="72" width="20" height="3" rx="1.5" fill="url(#deskGrad)" opacity="0.5"/>
        {/* Stars */}
        <circle cx="20" cy="20" r="3" fill="url(#starGrad)" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="100" cy="15" r="2" fill="url(#starGrad)" opacity="0.5">
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur="3.2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="108" cy="40" r="2.5" fill="url(#starGrad)" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2s" repeatCount="indefinite"/>
        </circle>
        <defs>
          <linearGradient id="deskGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818cf8"/>
            <stop offset="100%" stopColor="#a78bfa"/>
          </linearGradient>
          <linearGradient id="monGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1"/>
            <stop offset="100%" stopColor="#8b5cf6"/>
          </linearGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8"/>
            <stop offset="100%" stopColor="#818cf8"/>
          </linearGradient>
          <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8"/>
            <stop offset="100%" stopColor="#a78bfa"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Let's build momentum today 💙",
    subtitle: "Your focused study session starts with a single task. You've got this.",
    showAdd: true,
    addLabel: '+ Add First Task',
  },
  active: {
    illustration: (
      <svg viewBox="0 0 120 100" fill="none">
        <circle cx="60" cy="48" r="30" stroke="url(#checkGrad)" strokeWidth="5" fill="none" opacity="0.3"/>
        <path d="M42 48 L54 60 L78 36" stroke="url(#checkGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="checkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80"/>
            <stop offset="100%" stopColor="#10b981"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'All caught up! 🎉',
    subtitle: 'Every active task is complete. Add more to keep the momentum going.',
    showAdd: true,
    addLabel: '+ Add More Tasks',
  },
  completed: {
    illustration: (
      <svg viewBox="0 0 120 100" fill="none">
        <rect x="30" y="20" width="60" height="70" rx="10" stroke="url(#clipGrad)" strokeWidth="4" fill="none" opacity="0.3"/>
        <rect x="40" y="35" width="40" height="4" rx="2" fill="url(#clipGrad)" opacity="0.4"/>
        <rect x="40" y="47" width="30" height="4" rx="2" fill="url(#clipGrad)" opacity="0.3"/>
        <rect x="40" y="59" width="20" height="4" rx="2" fill="url(#clipGrad)" opacity="0.2"/>
        <defs>
          <linearGradient id="clipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8"/>
            <stop offset="100%" stopColor="#a78bfa"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Nothing completed yet',
    subtitle: 'Finish a task to see your accomplishments here.',
    showAdd: false,
    addLabel: '',
  },
}

export default function EmptyState({ filter, onAdd }) {
  const state = STATES[filter] || STATES.all

  return (
    <div className={styles.wrap}>
      <div className={styles.illustrationWrap}>
        <div className={styles.illustrationGlow} />
        <div className={styles.illustration}>
          {state.illustration}
        </div>
      </div>

      <h3 className={styles.title}>{state.title}</h3>
      <p className={styles.subtitle}>{state.subtitle}</p>

      {state.showAdd && (
        <button className={styles.addBtn} onClick={onAdd}>
          {state.addLabel}
        </button>
      )}

      {/* Floating dots decoration */}
      <div className={styles.dots} aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={styles.floatDot} style={{ '--i': i }} />
        ))}
      </div>
    </div>
  )
}
