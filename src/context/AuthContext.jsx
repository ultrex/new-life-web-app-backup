import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'nv_users'
const SESSION_KEY = 'nv_session'

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users))

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const session = localStorage.getItem(SESSION_KEY)
    return session ? JSON.parse(session) : null
  })

  const register = (userData) => {
    const users = getUsers()
    const exists = users.find((u) => u.email === userData.email)
    if (exists) return { ok: false, error: 'Este correo ya está registrado.' }
    const newUser = { ...userData, id: Date.now() }
    saveUsers([...users, newUser])
    const { password, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
    return { ok: true }
  }

  const login = (email, password) => {
    const users = getUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return { ok: false, error: 'Correo o contraseña incorrectos.' }
    const { password: _p, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(SESSION_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
