import { useState } from 'react'
import { useNavigate, Navigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({
    nombre: '', apellido: '', asiste: false, bautizado: false, discipulado: false,
  })

  if (isAuthenticated) return <Navigate to="/" replace />

  const switchMode = (m) => { setMode(m); setForm({ nombre: '', apellido: '', asiste: false, bautizado: false, discipulado: false }) }

  const handleLogin = (e) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.apellido.trim()) return
    login(form)
    navigate('/')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.apellido.trim()) return
    login(form)
    navigate('/perfil')
  }

  const Toggle = ({ value, onChange, label }) => (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`flex items-center justify-between w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
        value ? 'border-primary-400 bg-primary-50 text-primary-700' : 'border-gray-200 bg-gray-50 text-gray-500'
      }`}
    >
      <span className="font-medium text-sm">{label}</span>
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${value ? 'border-primary-400' : 'border-gray-300'}`}
        style={value ? { background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' } : {}}
      >
        {value && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
    </button>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}>
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #35B8D820, transparent)' }} />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #3BAD8A20, transparent)' }} />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <img src="/logo.jpg" alt="Nueva Vida" className="w-20 h-20 rounded-2xl mx-auto mb-4 shadow-2xl object-cover" />
          <h1 className="text-white font-serif text-3xl font-bold">Nueva Vida</h1>
          <p className="text-white/60 text-sm mt-1">Bienvenido a nuestra comunidad</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Mode toggle */}
          <div className="flex p-2 gap-2 bg-gray-50 border-b border-gray-100">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  mode === m ? 'bg-white shadow text-primary-700' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </button>
            ))}
          </div>


          <div className="p-8">
            <AnimatePresence mode="wait">

              {/* ── LOGIN ── */}
              {mode === 'login' && (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleLogin}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">¡Hola de nuevo!</h2>
                    <p className="text-gray-400 text-sm mt-1">Ingresa tus datos para continuar</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1.5 block">Nombre</label>
                      <input className="input" placeholder="Tu nombre" value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1.5 block">Apellido</label>
                      <input className="input" placeholder="Tu apellido" value={form.apellido}
                        onChange={(e) => setForm({ ...form, apellido: e.target.value })} />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!form.nombre.trim() || !form.apellido.trim()}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Entrar
                  </button>
                  <p className="text-center text-sm text-gray-400">
                    ¿No tienes cuenta?{' '}
                    <button type="button" onClick={() => switchMode('register')} className="text-primary-600 font-semibold hover:underline">
                      Regístrate
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── REGISTRO ── */}
              {mode === 'register' && (
                <motion.form
                  key="register"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleRegister}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Crear cuenta</h2>
                    <p className="text-gray-400 text-sm mt-1">Únete a nuestra comunidad</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1.5 block">Nombre</label>
                      <input className="input" placeholder="Tu nombre" value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600 mb-1.5 block">Apellido</label>
                      <input className="input" placeholder="Tu apellido" value={form.apellido}
                        onChange={(e) => setForm({ ...form, apellido: e.target.value })} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Toggle value={form.asiste} onChange={(v) => setForm({ ...form, asiste: v })} label="Asistes a una iglesia" />
                    <Toggle value={form.bautizado} onChange={(v) => setForm({ ...form, bautizado: v })} label="Estás bautizado" />
                    <Toggle value={form.discipulado} onChange={(v) => setForm({ ...form, discipulado: v })} label="Has tomado un discipulado" />
                  </div>
                  <button
                    type="submit"
                    disabled={!form.nombre.trim() || !form.apellido.trim()}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Registrarme
                  </button>
                  <p className="text-center text-sm text-gray-400">
                    ¿Ya tienes cuenta?{' '}
                    <button type="button" onClick={() => switchMode('login')} className="text-primary-600 font-semibold hover:underline">
                      Inicia sesión
                    </button>
                  </p>
                </motion.form>
              )}

            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-6">
          <Link to="/" className="text-white/50 hover:text-white/80 text-xs flex items-center gap-1.5 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al inicio
          </Link>
          <span className="text-white/20">·</span>
          <p className="text-white/40 text-xs">Centro Cristiano Nueva Vida · 42 años</p>
        </div>
      </motion.div>
    </div>
  )
}
