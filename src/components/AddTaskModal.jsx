import { useState, useEffect, useRef } from 'react'
import { SUBJECTS } from '../utils/subjects.js'
import styles from './AddTaskModal.module.css'

const QUICK_DURATIONS = [15, 25, 30, 45, 60, 90]

export default function AddTaskModal({ onAdd, onClose }) {
  const [subject, setSubject]       = useState('')
  const [customName, setCustomName] = useState('')
  const [duration, setDuration]     = useState(25)
  const [notes, setNotes]           = useState('')
  const [errors, setErrors]         = useState({})
  const firstInputRef = useRef(null)

  useEffect(() => {
    // Focus first input on mount
    firstInputRef.current?.focus()

    // Trap Escape key
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const validate = () => {
    const errs = {}
    const finalSubject = subject === 'Other' ? customName.trim() : subject
    if (!finalSubject) errs.subject = 'Please select a subject'
    if (subject === 'Other' && !customName.trim()) errs.customName = 'Enter a subject name'
    if (!duration || duration < 1) errs.duration = 'Duration must be at least 1 minute'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const finalSubject = subject === 'Other' ? customName.trim() : subject
    onAdd({ subject: finalSubject, duration: Number(duration), notes: notes.trim() })
  }

  const selectedMeta = SUBJECTS.find(s => s.name === subject)

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Add new study task"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <span className={styles.modalIcon}>
              {selectedMeta ? selectedMeta.emoji : '📝'}
            </span>
            <div>
              <h2 className={styles.title}>New Study Task</h2>
              <p className={styles.subtitle}>Plan your next focus session</p>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Subject picker */}
          <div className={styles.field}>
            <label className={styles.label}>Subject</label>
            <div className={styles.subjectGrid}>
              {SUBJECTS.map(s => (
                <button
                  key={s.name}
                  type="button"
                  className={`${styles.subjectChip} ${subject === s.name ? styles.chipActive : ''}`}
                  style={subject === s.name ? { background: s.bg, color: s.color, borderColor: s.color } : {}}
                  onClick={() => { setSubject(s.name); setErrors(e => ({ ...e, subject: '' })) }}
                >
                  <span>{s.emoji}</span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
            {errors.subject && <p className={styles.error}>{errors.subject}</p>}
          </div>

          {/* Custom subject name */}
          {subject === 'Other' && (
            <div className={styles.field}>
              <label className={styles.label} htmlFor="customName">Subject Name</label>
              <input
                id="customName"
                type="text"
                ref={firstInputRef}
                value={customName}
                onChange={e => { setCustomName(e.target.value); setErrors(err => ({ ...err, customName: '' })) }}
                placeholder="e.g. Calculus II, Spanish, Drawing…"
                className={`${styles.input} ${errors.customName ? styles.inputError : ''}`}
                maxLength={40}
              />
              {errors.customName && <p className={styles.error}>{errors.customName}</p>}
            </div>
          )}

          {/* Duration */}
          <div className={styles.field}>
            <label className={styles.label}>Session Duration</label>
            <div className={styles.quickDurations}>
              {QUICK_DURATIONS.map(d => (
                <button
                  key={d}
                  type="button"
                  className={`${styles.durationBtn} ${duration === d ? styles.durationActive : ''}`}
                  onClick={() => setDuration(d)}
                >
                  {d}m
                </button>
              ))}
            </div>
            <div className={styles.customDuration}>
              <span className={styles.customDurationLabel}>Custom:</span>
              <input
                type="number"
                value={duration}
                onChange={e => setDuration(Math.max(1, Math.min(300, Number(e.target.value) || 1)))}
                min={1} max={300}
                className={`${styles.input} ${styles.durationInput} ${errors.duration ? styles.inputError : ''}`}
              />
              <span className={styles.customDurationLabel}>min</span>
            </div>
            {errors.duration && <p className={styles.error}>{errors.duration}</p>}
          </div>

          {/* Optional notes */}
          <div className={styles.field}>
            <label className={styles.label} htmlFor="notes">
              Notes <span className={styles.optional}>(optional)</span>
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="What will you study? e.g. Chapter 4 review, practice problems…"
              className={`${styles.input} ${styles.textarea}`}
              rows={2}
              maxLength={160}
            />
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn}>
              <span>🎯</span> Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
