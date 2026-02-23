export const SUBJECTS = [
  { name: 'Mathematics',      emoji: '📐', color: '#3b82f6', bg: '#eff6ff' },
  { name: 'Physics',          emoji: '⚛️', color: '#8b5cf6', bg: '#f5f3ff' },
  { name: 'Chemistry',        emoji: '🧪', color: '#06b6d4', bg: '#ecfeff' },
  { name: 'Biology',          emoji: '🌿', color: '#10b981', bg: '#f0fdf4' },
  { name: 'History',          emoji: '📜', color: '#f59e0b', bg: '#fffbeb' },
  { name: 'Literature',       emoji: '📚', color: '#ec4899', bg: '#fdf2f8' },
  { name: 'Computer Science', emoji: '💻', color: '#6366f1', bg: '#eef2ff' },
  { name: 'Languages',        emoji: '🗣️', color: '#f97316', bg: '#fff7ed' },
  { name: 'Economics',        emoji: '📊', color: '#0ea5e9', bg: '#f0f9ff' },
  { name: 'Art & Design',     emoji: '🎨', color: '#d946ef', bg: '#fdf4ff' },
  { name: 'Music',            emoji: '🎵', color: '#14b8a6', bg: '#f0fdfa' },
  { name: 'Geography',        emoji: '🌍', color: '#22c55e', bg: '#f0fdf4' },
  { name: 'Other',            emoji: '✏️', color: '#64748b', bg: '#f8fafc' },
]

export function getSubject(name) {
  return SUBJECTS.find(s => s.name === name) || SUBJECTS[SUBJECTS.length - 1]
}
