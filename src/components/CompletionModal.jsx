import { useState, useEffect } from 'react'
import styles from './CompletionModal.module.css'

// Pool of reflective, motivating prompts
const QUESTION_POOL = [
  { emoji: '💡', q: "What's your biggest takeaway from this session?" },
  { emoji: '🔥', q: "What's one thing you understood better today than yesterday?" },
  { emoji: '🎯', q: "Which concept do you feel most confident about right now?" },
  { emoji: '🧩', q: "What's one question this session sparked that you want to explore next? "},
  { emoji: '⚡', q: "Describe what you just learned in one sentence, as if explaining to a friend." },
  { emoji: '🌱', q: "What's something that was confusing before that now makes sense?"},
  { emoji: '🏆', q: "What's the single most important thing you want to remember from this session?" },
  { emoji: '🔍', q: "What topic do you want to dive deeper into next time?" },
  { emoji: '💪', q: "How does what you learned connect to something you already knew?" },
  { emoji: '🚀', q: "What will you do differently in your next study session because of today?" },
]

function pickQuestions(count = 2) {
  const shuffled = [...QUESTION_POOL].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

// Motivational messages based on streak / completion count
const CHEER_MESSAGES = [
  { headline: 'Session Complete! 🎉', sub: "You showed up and did the work. That's everything." },
  { headline: 'Nailed it! 🔥',        sub: "Consistency is the compound interest of learning." },
  { headline: 'You crushed it! 💪',   sub: "Every session is a deposit in your future self's bank." },
  { headline: 'Outstanding! ⚡',       sub: "The fact that you finished puts you ahead of most." },
  { headline: 'Growth mode ON! 🌱',   sub: "Small daily actions create extraordinary results." },
  { headline: 'Look at you go! 🚀',   sub: "Discipline is choosing your future self over your present self." },
]

export default function CompletionModal({ task, completedCount, onClose, onNext }) {
  const [questions]   = useState(() => pickQuestions(2))
  const [answers, setAnswers] = useState({ 0: '', 1: '' })
  const [step, setStep] = useState('reflect') // 'reflect' | 'celebrate'
  const [cheer]       = useState(() => CHEER_MESSAGES[Math.floor(Math.random() * CHEER_MESSAGES.length)])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30)
    return () => clearTimeout(t)
  }, [])

  // Escape key closes
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const filledCount = Object.values(answers).filter(v => v.trim().length > 0).length
  const allAnswered = filledCount === questions.length

  const handleContinue = () => {
    if (step === 'reflect') setStep('celebrate')
    else handleClose()
  }

  const handleClose = () => {
    setVisible(false)
    setTimeout(onClose, 280)
  }

  const handleAddAnother = () => {
    setVisible(false)
    setTimeout(onNext, 280)
  }

  return (
    <div
      className={`${styles.overlay} ${visible ? styles.overlayVisible : ''}`}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Session complete"
    >
      <div className={`${styles.modal} ${visible ? styles.modalVisible : ''}`}>

        {/* ---- REFLECT STEP ---- */}
        {step === 'reflect' && (
          <>
            {/* Header */}
            <div className={styles.modalTop}>
              <div className={styles.subjectChip} style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--indigo-600)' }}>
                ✅ {task.subject} · {task.duration} min
              </div>
              <button className={styles.skipBtn} onClick={handleClose} aria-label="Skip reflection">Skip ›</button>
            </div>

            <div className={styles.heroSection}>
              <div className={styles.heroIcon}>🧠</div>
              <h2 className={styles.heroTitle}>Reflect & Reinforce</h2>
              <p className={styles.heroSub}>
                Research shows that quick reflection after studying boosts retention by up to <strong>40%</strong>. Answer at least one question below!
              </p>
            </div>

            {/* Questions */}
            <div className={styles.questions}>
              {questions.map((q, i) => (
                <div key={i} className={styles.questionBlock}>
                  <label className={styles.questionLabel}>
                    <span className={styles.questionEmoji}>{q.emoji}</span>
                    <span>{q.q}</span>
                  </label>
                  <textarea
                    className={styles.answerInput}
                    placeholder="Type your thoughts... (or skip)"
                    value={answers[i]}
                    onChange={e => setAnswers(prev => ({ ...prev, [i]: e.target.value }))}
                    rows={2}
                    maxLength={300}
                  />
                  {answers[i].trim().length > 0 && (
                    <div className={styles.charCount}>{answers[i].trim().length}/300</div>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.modalFooter}>
              <button className={styles.skipTextBtn} onClick={handleClose}>Maybe later</button>
              <button
                className={`${styles.continueBtn} ${filledCount > 0 ? styles.continueBtnActive : ''}`}
                onClick={handleContinue}
              >
                {filledCount === 0 ? 'Continue →' : `Save & Continue ✓`}
              </button>
            </div>
          </>
        )}

        {/* ---- CELEBRATE STEP ---- */}
        {step === 'celebrate' && (
          <>
            {/* Confetti particles */}
            <div className={styles.confettiWrap} aria-hidden="true">
              {[...Array(18)].map((_, i) => (
                <div key={i} className={styles.confetti} style={{ '--i': i, '--color': ['#818cf8','#38bdf8','#a78bfa','#4ade80','#fb923c'][i % 5] }} />
              ))}
            </div>

            <div className={styles.celebrateInner}>
              <div className={styles.celebrateEmoji}>🏆</div>
              <h2 className={styles.celebrateTitle}>{cheer.headline}</h2>
              <p className={styles.celebrateSub}>{cheer.sub}</p>

              {/* Stats */}
              <div className={styles.statsRow}>
                <div className={styles.statPill}>
                  <span className={styles.statPillNum}>{completedCount}</span>
                  <span className={styles.statPillLabel}>Tasks today</span>
                </div>
                <div className={styles.statPill}>
                  <span className={styles.statPillNum}>{task.duration}m</span>
                  <span className={styles.statPillLabel}>Just focused</span>
                </div>
              </div>

              {/* Saved reflections preview */}
              {Object.values(answers).some(a => a.trim()) && (
                <div className={styles.savedReflect}>
                  <div className={styles.savedTitle}>📝 Your reflections saved</div>
                  {questions.map((q, i) => answers[i].trim() ? (
                    <div key={i} className={styles.savedEntry}>
                      <span className={styles.savedEmoji}>{q.emoji}</span>
                      <span className={styles.savedText}>{answers[i].trim()}</span>
                    </div>
                  ) : null)}
                </div>
              )}

              <div className={styles.celebrateActions}>
                <button className={styles.addMoreBtn} onClick={handleAddAnother}>
                  ➕ Add Another Task
                </button>
                <button className={styles.doneBtn} onClick={handleClose}>
                  I'm done for now
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
