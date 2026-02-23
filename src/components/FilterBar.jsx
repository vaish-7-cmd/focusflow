import styles from './FilterBar.module.css'

const FILTERS = [
  { key: 'all',       label: 'All Tasks' },
  { key: 'active',    label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export default function FilterBar({ filter, onChange, counts }) {
  return (
    <div className={styles.bar} role="tablist" aria-label="Filter tasks">
      {FILTERS.map(f => (
        <button
          key={f.key}
          role="tab"
          aria-selected={filter === f.key}
          className={`${styles.btn} ${filter === f.key ? styles.active : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
          <span className={`${styles.badge} ${filter === f.key ? styles.badgeActive : ''}`}>
            {counts[f.key]}
          </span>
        </button>
      ))}
    </div>
  )
}
