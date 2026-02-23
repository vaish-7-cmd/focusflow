import { useState, useCallback } from 'react'

const USERS_KEY = 'focusflow_users'
const SESSION_KEY = 'focusflow_session'

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') } catch { return [] }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch { return null }
}

export function useAuth() {
  const [user, setUser] = useState(() => getSession())
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const signUp = useCallback(async ({ name, email, password }) => {
    setError(''); setLoading(true)
    await new Promise(r => setTimeout(r, 700)) // Simulate async
    const users = getUsers()
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      setError('An account with this email already exists.')
      setLoading(false); return false
    }
    const newUser = { id: Date.now().toString(), name: name.trim(), email: email.trim().toLowerCase(), password, createdAt: new Date().toISOString() }
    saveUsers([...users, newUser])
    const session = { id: newUser.id, name: newUser.name, email: newUser.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session); setLoading(false); return true
  }, [])

  const signIn = useCallback(async ({ email, password }) => {
    setError(''); setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const users = getUsers()
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) {
      setError('Invalid email or password. Please try again.')
      setLoading(false); return false
    }
    const session = { id: found.id, name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session); setLoading(false); return true
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const clearError = useCallback(() => setError(''), [])

  return { user, error, loading, signUp, signIn, signOut, clearError }
}
