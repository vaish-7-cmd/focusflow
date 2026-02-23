import { useState } from 'react'
import styles from './Header.module.css'

export default function Header({ onAddTask, onOpenTheme, user, onSignOut }) {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || '??'

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logoWrap}>
            <span className={styles.logoIcon}>🎯</span>
          </div>
          <div>
            <h1 className={styles.title}>FocusFlow</h1>
            <p className={styles.tagline}>Smart Study Planner</p>
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.themeBtn} onClick={onOpenTheme} aria-label="Customize theme" title="Customize theme">
            🎨
          </button>
          <button className={styles.addBtn} onClick={onAddTask} aria-label="Add new task">
            <span className={styles.addIcon}>+</span>
            <span>New Task</span>
          </button>

          {/* User avatar menu */}
          <div className={styles.userWrap}>
            <button
              className={styles.avatar}
              onClick={() => setShowUserMenu(p => !p)}
              aria-label="Account menu"
              title={user?.name}
            >
              {initials}
            </button>

            {showUserMenu && (
              <>
                <div className={styles.menuOverlay} onClick={() => setShowUserMenu(false)} />
                <div className={styles.userMenu}>
                  <div className={styles.userMenuInfo}>
                    <div className={styles.userMenuAvatar}>{initials}</div>
                    <div>
                      <div className={styles.userMenuName}>{user?.name}</div>
                      <div className={styles.userMenuEmail}>{user?.email}</div>
                    </div>
                  </div>
                  <div className={styles.userMenuDivider} />
                  <button
                    className={styles.signOutBtn}
                    onClick={() => { setShowUserMenu(false); onSignOut() }}
                  >
                    <span>👋</span> Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
