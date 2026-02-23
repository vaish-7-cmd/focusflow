import TaskCard from './TaskCard.jsx'
import styles from './TaskGrid.module.css'

export default function TaskGrid({
  tasks, timeLeft, activeTimer, paused,
  onStart, onPause, onResume, onStop,
  onComplete, onUncomplete, onDelete,
  cardBg, cardBorder, cardIsDark,
}) {
  return (
    <div className={`${styles.grid} stagger-children`}>
      {tasks.map(task => (
        <div key={task.id} className="animate-task-enter">
          <TaskCard
            task={task}
            timeLeft={timeLeft[task.id]}
            isActive={activeTimer === task.id}
            isPaused={!!paused[task.id]}
            onStart={() => onStart(task.id, task.duration * 60)}
            onPause={() => onPause(task.id)}
            onResume={() => onResume(task.id)}
            onStop={() => onStop(task.id)}
            onComplete={() => onComplete(task.id)}
            onUncomplete={() => onUncomplete(task.id)}
            onDelete={() => onDelete(task.id)}
            cardBg={cardBg}
            cardBorder={cardBorder}
            cardIsDark={cardIsDark}
          />
        </div>
      ))}
    </div>
  )
}
