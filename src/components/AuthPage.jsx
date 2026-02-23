import { useState, useEffect, useRef } from 'react'
import styles from './AuthPage.module.css'

const FEATURES = [
  { icon: '⏱️', text: 'Smart countdown timers per task' },
  { icon: '📊', text: 'Daily progress tracking & streaks' },
  { icon: '🎨', text: 'Fully customizable themes' },
  { icon: '🧠', text: 'Reflection prompts to boost retention' },
]

const TAGLINES = [
  'Study smarter, not harder.',
  'Turn focus into your superpower.',
  'Every minute of deep work compounds.',
  'Your future self starts studying today.',
]

export default function AuthPage({ onSignUp, onSignIn, error, loading, clearError }) {
  const [mode, setMode] = useState('landing') // 'landing' | 'signin' | 'signup'
  const [tagline] = useState(() => TAGLINES[Math.floor(Math.random() * TAGLINES.length)])

  // Form state
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm]   = useState('')
  const [showPass, setShowPass] = useState(false)
  const [formError, setFormError] = useState('')
  const firstRef = useRef(null)

  useEffect(() => {
    if (mode !== 'landing') setTimeout(() => firstRef.current?.focus(), 100)
    clearError()
    setFormError('')
  }, [mode])

  useEffect(() => { if (error) setFormError(error) }, [error])

  const validate = () => {
    if (mode === 'signup') {
      if (!name.trim())           return 'Please enter your name.'
      if (name.trim().length < 2) return 'Name must be at least 2 characters.'
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.'
    if (password.length < 6)     return 'Password must be at least 6 characters.'
    if (mode === 'signup' && password !== confirm) return "Passwords don't match."
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setFormError(err); return }
    setFormError('')
    if (mode === 'signup') await onSignUp({ name, email, password })
    else await onSignIn({ email, password })
  }

  const switchMode = (next) => {
    setMode(next)
    setFormError('')
    setName(''); setEmail(''); setPassword(''); setConfirm('')
  }

  return (
    <div className={styles.page}>
      {/* Animated background */}
      <div className={styles.bgLayer} aria-hidden="true">
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.orb4} />
        <div className={styles.grid} />
      </div>

      {/* ============ LANDING ============ */}
      {mode === 'landing' && (
        <div className={styles.landing}>
          {/* Left hero panel */}
          <div className={styles.heroPanel}>
            <div className={styles.heroBadge}>✨ Free to use, always</div>

            <div className={styles.logoRow}>
              <div className={styles.logo}>🎯</div>
              <span className={styles.logoName}>FocusFlow</span>
            </div>

            <h1 className={styles.heroTitle}>
              Your personal<br />
              <span className={styles.heroGradient}>study companion.</span>
            </h1>

            <p className={styles.heroTagline}>{tagline}</p>

            <ul className={styles.featureList}>
              {FEATURES.map((f, i) => (
                <li key={i} className={styles.featureItem} style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <div className={styles.heroActions}>
              <button className={styles.heroCta} onClick={() => switchMode('signup')}>
                Get Started — It's Free
                <span className={styles.heroCtaArrow}>→</span>
              </button>
              <button className={styles.heroSecondary} onClick={() => switchMode('signin')}>
                Sign in to your account
              </button>
            </div>

            <p className={styles.heroNote}>No credit card. No subscriptions. Just focus.</p>
          </div>

          {/* Right preview panel */}
          <div className={styles.previewPanel}>
            <div className={styles.previewCard}>
              <div className={styles.previewCardTop}>
                <div className={styles.previewDot} style={{ background: '#f87171' }} />
                <div className={styles.previewDot} style={{ background: '#fbbf24' }} />
                <div className={styles.previewDot} style={{ background: '#4ade80' }} />
                <span className={styles.previewUrl}>focusflow.app</span>
              </div>
              <div className={styles.previewContent}>
                {/* Mini mock of the app */}
                <div className={styles.mockGreeting}>
                  <span>🌅</span>
                  <div>
                    <div className={styles.mockTitle}>Good Morning</div>
                    <div className={styles.mockDate}>Monday, let's crush it</div>
                  </div>
                </div>
                <div className={styles.mockProgress}>
                  <div className={styles.mockProgressBar}>
                    <div className={styles.mockProgressFill} />
                  </div>
                  <span className={styles.mockProgressLabel}>3 / 5 tasks done today</span>
                </div>
                <div className={styles.mockCards}>
                  {[
                    { subj: '📐 Mathematics', time: '18:42', active: true },
                    { subj: '⚛️ Physics',     time: '25:00', active: false },
                    { subj: '🌿 Biology',     time: '✓ Done', done: true },
                  ].map((c, i) => (
                    <div key={i} className={`${styles.mockCard} ${c.active ? styles.mockCardActive : ''} ${c.done ? styles.mockCardDone : ''}`}>
                      <span className={styles.mockCardSubj}>{c.subj}</span>
                      <span className={styles.mockCardTime}>{c.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className={styles.floatBadge1}>🔥 4-day streak!</div>
            <div className={styles.floatBadge2}>⏱️ 47 min focused</div>
          </div>
        </div>
      )}

      {/* ============ SIGN IN / SIGN UP ============ */}
      {(mode === 'signin' || mode === 'signup') && (
        <div className={styles.authWrapper}>
          {/* Back to landing */}
          <button className={styles.backBtn} onClick={() => switchMode('landing')}>
            ← Back
          </button>

          <div className={styles.authCard}>
            {/* Card header */}
            <div className={styles.authCardHeader}>
              <div className={styles.authLogo}>🎯</div>
              <h2 className={styles.authTitle}>
                {mode === 'signup' ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className={styles.authSubtitle}>
                {mode === 'signup'
                  ? 'Start your focused learning journey today'
                  : 'Pick up right where you left off'}
              </p>
            </div>

            {/* Error banner */}
            {formError && (
              <div className={styles.errorBanner} role="alert">
                <span>⚠️</span> {formError}
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="auth-name">Your Name</label>
                  <div className={styles.inputWrap}>
                    <span className={styles.inputIcon}>👤</span>
                    <input
                      id="auth-name" ref={firstRef} type="text"
                      className={styles.input} placeholder="Alex Johnson"
                      value={name} onChange={e => setName(e.target.value)}
                      autoComplete="name" maxLength={50}
                    />
                  </div>
                </div>
              )}

              <div className={styles.field}>
                <label className={styles.label} htmlFor="auth-email">Email Address</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon}>✉️</span>
                  <input
                    id="auth-email" ref={mode === 'signin' ? firstRef : null}
                    type="email" className={styles.input} placeholder="you@example.com"
                    value={email} onChange={e => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="auth-password">Password</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon}>🔒</span>
                  <input
                    id="auth-password" type={showPass ? 'text' : 'password'}
                    className={styles.input} placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'}
                    value={password} onChange={e => setPassword(e.target.value)}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  />
                  <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(p => !p)} aria-label={showPass ? 'Hide password' : 'Show password'}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {mode === 'signup' && (
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="auth-confirm">Confirm Password</label>
                  <div className={styles.inputWrap}>
                    <span className={styles.inputIcon}>🔒</span>
                    <input
                      id="auth-confirm" type={showPass ? 'text' : 'password'}
                      className={`${styles.input} ${confirm && confirm !== password ? styles.inputInvalid : confirm && confirm === password ? styles.inputValid : ''}`}
                      placeholder="Re-enter password"
                      value={confirm} onChange={e => setConfirm(e.target.value)}
                      autoComplete="new-password"
                    />
                    {confirm && (
                      <span className={styles.matchIcon}>{confirm === password ? '✅' : '❌'}</span>
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? (
                  <span className={styles.spinner} />
                ) : mode === 'signup' ? (
                  <>Create Account ✨</>
                ) : (
                  <>Sign In →</>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className={styles.divider}>
              <span>or</span>
            </div>

            {/* Switch mode */}
            <p className={styles.switchText}>
              {mode === 'signup' ? (
                <>Already have an account?{' '}
                  <button className={styles.switchBtn} onClick={() => switchMode('signin')}>Sign in</button>
                </>
              ) : (
                <>New to FocusFlow?{' '}
                  <button className={styles.switchBtn} onClick={() => switchMode('signup')}>Create a free account</button>
                </>
              )}
            </p>
          </div>

          {/* Testimonial strip */}
          <div className={styles.testimonial}>
            <span className={styles.stars}>★★★★★</span>
            <span>"FocusFlow changed how I study. My grades went up within 2 weeks."</span>
          </div>
        </div>
      )}
    </div>
  )
}
