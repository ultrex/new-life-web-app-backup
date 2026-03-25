import { useState } from 'react'
import { useNavigate, Navigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowLeft, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const COMO_SUPO = ['Redes sociales', 'Un amigo o familiar', 'Google', 'Pasé por aquí', 'Otro']

const emptyForm = {
  nombre: '', apellido: '', email: '', password: '', telefono: '',
  direccion: '', comoSupo: '',
  asiste: false, bautizado: false, discipulado: false,
}

const emptyLogin = { email: '', password: '' }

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

const Field = ({ label, children }) => (
  <div>
    <label className="text-sm font-medium text-gray-600 mb-1.5 block">{label}</label>
    {children}
  </div>
)

export default function LoginPage() {
  const { isAuthenticated, login, register } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(emptyForm)
  const [loginForm, setLoginForm] = useState(emptyLogin)
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/" replace />

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })
  const setL = (field) => (e) => setLoginForm({ ...loginForm, [field]: e.target.value })
  const switchMode = (m) => { setMode(m); setStep(1); setForm(emptyForm); setLoginForm(emptyLogin); setError('') }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    const result = login(loginForm.email, loginForm.password)
    if (!result.ok) return setError(result.error)
    navigate('/')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')
    const result = register(form)
    if (!result.ok) return setError(result.error)
    navigate('/perfil')
  }

  const step1Valid = form.nombre.trim() && form.apellido.trim() && form.email.trim() && form.password.trim() && form.telefono.trim()
  const step2Valid = form.comoSupo

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden"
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
              <button key={m} onClick={() => switchMode(m)}
                className={`flex-1 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  mode === m ? 'bg-white shadow text-primary-700' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </button>
            ))}
          </div>

          {/* Step bar (registro) */}
          {mode === 'register' && (
            <div className="flex">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 h-1 transition-all duration-500"
                  style={s <= step ? { background: 'linear-gradient(90deg, #35B8D8, #3BAD8A)' } : { background: '#f3f4f6' }} />
              ))}
            </div>
          )}

          <div className="p-8">
            <AnimatePresence mode="wait">

              {/* ── LOGIN ── */}
              {mode === 'login' && (
                <motion.form key="login"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleLogin} className="space-y-5"
                >
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">¡Hola de nuevo!</h2>
                    <p className="text-gray-400 text-sm mt-1">Ingresa tu correo y contraseña</p>
                  </div>
                  <div className="space-y-4">
                    <Field label="Correo electrónico">
                      <input className="input" type="email" placeholder="correo@ejemplo.com" value={loginForm.email} onChange={setL('email')} />
                    </Field>
                    <Field label="Contraseña">
                      <input className="input" type="password" placeholder="••••••••" value={loginForm.password} onChange={setL('password')} />
                    </Field>
                  </div>
                  {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                  <button type="submit" disabled={!loginForm.email.trim() || !loginForm.password.trim()}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed">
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

              {/* ── REGISTRO PASO 1 — Datos personales ── */}
              {mode === 'register' && step === 1 && (
                <motion.div key="reg-1"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 1 de 3</p>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Datos personales</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Nombre">
                        <input className="input" placeholder="Nombre" value={form.nombre} onChange={set('nombre')} />
                      </Field>
                      <Field label="Apellido">
                        <input className="input" placeholder="Apellido" value={form.apellido} onChange={set('apellido')} />
                      </Field>
                    </div>
                    <Field label="Correo electrónico">
                      <input className="input" type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={set('email')} />
                    </Field>
                    <Field label="Contraseña">
                      <input className="input" type="password" placeholder="••••••••" value={form.password} onChange={set('password')} />
                    </Field>
                    <Field label="Teléfono">
                      <input className="input" type="tel" placeholder="+52 000 000 0000" value={form.telefono} onChange={set('telefono')} />
                    </Field>
                  </div>
                  <button onClick={() => { setError(''); setStep(2) }} disabled={!step1Valid}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
                    Continuar <ChevronRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-sm text-gray-400">
                    ¿Ya tienes cuenta?{' '}
                    <button type="button" onClick={() => switchMode('login')} className="text-primary-600 font-semibold hover:underline">
                      Inicia sesión
                    </button>
                  </p>
                </motion.div>
              )}

              {/* ── REGISTRO PASO 2 — Contacto ── */}
              {mode === 'register' && step === 2 && (
                <motion.div key="reg-2"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 2 de 3</p>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Tu ubicación</h2>
                  </div>
                  <div className="space-y-4">
                    <Field label="Dirección">
                      <textarea className="input resize-none" rows={3} placeholder="Calle, colonia, ciudad" value={form.direccion} onChange={set('direccion')} />
                    </Field>
                    <Field label="¿Cómo supo de nosotros?">
                      <select className="input" value={form.comoSupo} onChange={set('comoSupo')}>
                        <option value="">Selecciona una opción</option>
                        {COMO_SUPO.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">Atrás</button>
                    <button onClick={() => setStep(3)} disabled={!step2Valid}
                      className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
                      Continuar <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ── REGISTRO PASO 3 — Fe ── */}
              {mode === 'register' && step === 3 && (
                <motion.form key="reg-3"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  onSubmit={handleRegister} className="space-y-5"
                >
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 3 de 3</p>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Tu caminar de fe</h2>
                    <p className="text-gray-400 text-sm mt-1">Cuéntanos un poco más, {form.nombre}</p>
                  </div>
                  <div className="space-y-3">
                    <Toggle value={form.asiste} onChange={(v) => setForm({ ...form, asiste: v })} label="Asistes a una iglesia" />
                    <Toggle value={form.bautizado} onChange={(v) => setForm({ ...form, bautizado: v })} label="Estás bautizado" />
                    <Toggle value={form.discipulado} onChange={(v) => setForm({ ...form, discipulado: v })} label="Has tomado un discipulado" />
                  </div>
                  {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1">Atrás</button>
                    <button type="submit" className="btn-primary flex-1">Registrarme</button>
                  </div>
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
