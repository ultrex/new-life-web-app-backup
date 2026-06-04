import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../api/axiosInstance'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]               = useState(null)
  const [initializing, setInitializing] = useState(true)
  const [error, setError]             = useState('')

  useEffect(() => {
    api.get('/auth/me')
      .then(({ data }) => setUser(data.data))
      .catch(() => setUser(null))
      .finally(() => setInitializing(false))
  }, [])

  const login = useCallback(async (email, password) => {
    setError('')
    try {
      await api.post('/auth/login', { email, password })
      const { data } = await api.get('/auth/me')
      setUser(data.data)
    } catch (err) {
      const message = err.response?.data?.data?.message || 'Correo o contraseña incorrectos'
      setError(message)
      throw err
    }
  }, [])

  const register = useCallback(async (userData) => {
    setError('')
    try {
      const { data } = await api.post('/users/register', userData)
      setUser(data.data)
    } catch (err) {
      const message = err.response?.data?.data?.message || 'Error al registrarse'
      setError(message)
      throw err
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      setUser(null)
    }
  }, [])

  const updateUser = useCallback(async (data) => {
    const { data: res } = await api.patch('/users/me', data)
    setUser(res.data)
  }, [])

  const updatePassword = useCallback(async (currentPassword, newPassword) => {
    await api.patch('/users/me/password', {
      current_password: currentPassword,
      new_password:     newPassword,
    })
  }, [])

  return (
    <AuthContext.Provider value={{
      user,
      initializing,
      error,
      setError,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      updateUser,
      updatePassword,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
