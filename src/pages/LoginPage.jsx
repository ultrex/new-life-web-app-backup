import { useState, useRef } from 'react'
import { useNavigate, Navigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowLeft, ChevronRight, Eye, EyeOff, AlertCircle, Mail, KeyRound, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axiosInstance'

const COMO_SUPO = ['Redes sociales', 'Un amigo o familiar', 'Google', 'Pasé por aquí', 'Otro']

const emptyForm = {
  nombre: '', apellido: '', email: '', password: '', confirmPassword: '', telefono: '',
  fechaNacimiento: '', esMiembro: false, comoSupo: '',
  asiste: false, bautizado: false, discipulado: false,
}

const emptyLogin = { email: '', password: '' }

function ErrorModal({ message, onClose }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'linear-gradient(135deg, #fee2e2, #fecaca)' }}>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">Algo salió mal</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{message}</p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-2xl font-semibold text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
            >
              Entendido
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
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

const Field = ({ label, children }) => (
  <div>
    <label className="text-sm font-medium text-gray-600 mb-1.5 block">{label}</label>
    {children}
  </div>
)

// ── OTP digit input ──────────────────────────────────────────────────────────
function OtpInput({ value, onChange }) {
  const refs = useRef([])
  const digits = value.split('').concat(Array(6).fill('')).slice(0, 6)

  const handleKey = (i, e) => {
    if (e.key === 'Backspace') {
      const next = digits.map((d, idx) => idx === i ? '' : d)
      onChange(next.join(''))
      if (i > 0) refs.current[i - 1]?.focus()
      return
    }
    if (e.key === 'ArrowLeft' && i > 0) { refs.current[i - 1]?.focus(); return }
    if (e.key === 'ArrowRight' && i < 5) { refs.current[i + 1]?.focus(); return }
  }

  const handleChange = (i, e) => {
    const char = e.target.value.replace(/\D/g, '').slice(-1)
    const next = digits.map((d, idx) => idx === i ? char : d)
    onChange(next.join(''))
    if (char && i < 5) refs.current[i + 1]?.focus()
  }

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted) {
      onChange(pasted.padEnd(6, '').slice(0, 6))
      refs.current[Math.min(pasted.length, 5)]?.focus()
    }
    e.preventDefault()
  }

  return (
    <div className="flex gap-2 justify-center" onPaste={handlePaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKey(i, e)}
          className="w-11 h-14 text-center text-2xl font-bold rounded-xl border-2 outline-none transition-all"
          style={{
            borderColor: d ? '#37B2B1' : '#e2e8f0',
            background:  d ? '#f0fdfa' : '#f8fafc',
            color: '#0A3342',
          }}
        />
      ))}
    </div>
  )
}

export default function LoginPage() {
  const { isAuthenticated, login, register, error, setError } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')   // 'login' | 'register' | 'forgot'
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(emptyForm)
  const [loginForm, setLoginForm] = useState(emptyLogin)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showLoginPass, setShowLoginPass] = useState(false)

  // Forgot password state
  const [forgotEmail, setForgotEmail]         = useState('')
  const [forgotCode, setForgotCode]           = useState('')
  const [forgotResetToken, setForgotResetToken] = useState('')
  const [forgotPassword, setForgotPassword]   = useState('')
  const [forgotConfirm, setForgotConfirm]     = useState('')
  const [showForgotPass, setShowForgotPass]   = useState(false)
  const [showForgotConfirm, setShowForgotConfirm] = useState(false)
  const [forgotLoading, setForgotLoading]     = useState(false)
  const [forgotError, setForgotError]         = useState('')
  const [resendCooldown, setResendCooldown]   = useState(0)

  if (isAuthenticated) return <Navigate to="/" replace />

  const set  = (field) => (e) => setForm({ ...form, [field]: e.target.value })
  const setL = (field) => (e) => setLoginForm({ ...loginForm, [field]: e.target.value })
  const switchMode = (m) => {
    setMode(m); setStep(1)
    setForm(emptyForm); setLoginForm(emptyLogin)
    setForgotEmail(''); setForgotCode(''); setForgotPassword(''); setForgotConfirm('')
    setForgotError(''); setError('')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try { await login(loginForm.email, loginForm.password); navigate('/') } catch {}
  }

  const handleRegister = (e) => { e.preventDefault(); doRegister() }
  const doRegister = async () => {
    try {
      await register({
        name: form.nombre.trim(), last_name: form.apellido.trim(),
        email: form.email.trim(), password: form.password,
        phone: form.telefono.trim() || undefined,
        birth_date: form.fechaNacimiento || undefined,
        como_supo: form.comoSupo || undefined,
        es_miembro: form.esMiembro, asiste: form.asiste,
        bautizado: form.bautizado, discipulado: form.discipulado,
      })
      navigate('/')
    } catch {}
  }

  // ── Forgot password handlers ─────────────────────────────────────────────
  const handleSendCode = async (e) => {
    e?.preventDefault()
    setForgotLoading(true)
    setForgotError('')
    try {
      await api.post('/auth/forgot-password', { email: forgotEmail.trim() })
      setStep(2)
      startCooldown()
    } catch {
      setForgotError('No se pudo enviar el código. Intenta de nuevo.')
    } finally {
      setForgotLoading(false)
    }
  }

  const handleVerifyCode = async (e) => {
    e?.preventDefault()
    if (forgotCode.length < 6) return
    setForgotLoading(true)
    setForgotError('')
    try {
      const { data } = await api.post('/auth/verify-reset-code', {
        email: forgotEmail.trim(),
        code:  forgotCode,
      })
      setForgotResetToken(data.data.reset_token)
      setStep(3)
    } catch {
      setForgotError('Código inválido o expirado. Verifica e intenta de nuevo.')
    } finally {
      setForgotLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e?.preventDefault()
    if (forgotPassword.length < 8 || forgotPassword !== forgotConfirm) return
    setForgotLoading(true)
    setForgotError('')
    try {
      await api.post('/auth/reset-password', {
        reset_token: forgotResetToken,
        password:    forgotPassword,
      })
      setStep(4)
    } catch {
      setForgotError('No se pudo cambiar la contraseña. El enlace puede haber expirado.')
    } finally {
      setForgotLoading(false)
    }
  }

  const startCooldown = () => {
    setResendCooldown(60)
    const iv = setInterval(() => {
      setResendCooldown((c) => { if (c <= 1) { clearInterval(iv); return 0 } return c - 1 })
    }, 1000)
  }

  const emailValido        = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
  const passwordValida     = form.password.length >= 8
  const passwordsCoinciden = form.password === form.confirmPassword
  const telefonoValido     = /^[+]?[\d\s\-().]{8,15}$/.test(form.telefono.trim())
  const step1Valid         = form.nombre.trim().length >= 2 && form.apellido.trim().length >= 2 && emailValido && passwordValida && passwordsCoinciden && form.confirmPassword && telefonoValido
  const step2Valid         = form.comoSupo !== ''

  const forgotEmailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(forgotEmail.trim())

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}>
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #35B8D820, transparent)' }} />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #3BAD8A20, transparent)' }} />

      <ErrorModal message={error} onClose={() => setError('')} />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/">
            <img src="/logo.jpg" alt="Nueva Vida" className="w-20 h-20 rounded-2xl mx-auto mb-4 shadow-2xl object-cover hover:opacity-90 transition-opacity" />
          </Link>
          <h1 className="text-white font-serif text-3xl font-bold">Nueva Vida</h1>
          <p className="text-white/60 text-sm mt-1">Bienvenido a nuestra comunidad</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Mode toggle — oculto en modo forgot */}
          {mode !== 'forgot' && (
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
          )}

          {/* Step bar (registro) */}
          {mode === 'register' && (
            <div className="flex">
              {(form.esMiembro ? [1] : [1, 2]).map((s) => (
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
                      {loginForm.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(loginForm.email.trim()) && (
                        <p className="text-red-400 text-xs mt-1">Ingresa un correo válido</p>
                      )}
                    </Field>
                    <Field label="Contraseña">
                      <div className="relative">
                        <input className="input pr-10" type={showLoginPass ? 'text' : 'password'} placeholder="Mínimo 8 caracteres" value={loginForm.password} onChange={setL('password')} />
                        <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {loginForm.password && loginForm.password.length < 8 && (
                        <p className="text-red-400 text-xs mt-1">Mínimo 8 caracteres</p>
                      )}
                    </Field>
                  </div>
                  <button type="submit" disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(loginForm.email.trim()) || loginForm.password.length < 8}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed">
                    Entrar
                  </button>
                  <div className="text-center">
                    <button type="button" onClick={() => { switchMode('forgot'); setForgotEmail(loginForm.email) }}
                      className="text-primary-500 text-sm hover:underline font-medium">
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <p className="text-center text-sm text-gray-400">
                    ¿No tienes cuenta?{' '}
                    <button type="button" onClick={() => switchMode('register')} className="text-primary-600 font-semibold hover:underline">
                      Regístrate
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── REGISTRO PASO 1 ── */}
              {mode === 'register' && step === 1 && (
                <motion.div key="reg-1"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 1 de 2</p>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Datos personales</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Nombre">
                        <input className="input" placeholder="Nombre" value={form.nombre} onChange={set('nombre')} />
                        {form.nombre && form.nombre.trim().length < 2 && <p className="text-red-400 text-xs mt-1">Mínimo 2 caracteres</p>}
                      </Field>
                      <Field label="Apellido">
                        <input className="input" placeholder="Apellido" value={form.apellido} onChange={set('apellido')} />
                        {form.apellido && form.apellido.trim().length < 2 && <p className="text-red-400 text-xs mt-1">Mínimo 2 caracteres</p>}
                      </Field>
                    </div>
                    <Field label="Correo electrónico">
                      <input className="input" type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={set('email')} />
                      {form.email && !emailValido && <p className="text-red-400 text-xs mt-1">Ingresa un correo válido</p>}
                    </Field>
                    <Field label="Contraseña">
                      <div className="relative">
                        <input className="input pr-10" type={showPass ? 'text' : 'password'} placeholder="Mínimo 8 caracteres" value={form.password} onChange={set('password')} />
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {form.password && !passwordValida && <p className="text-red-400 text-xs mt-1">Mínimo 8 caracteres</p>}
                    </Field>
                    <Field label="Confirmar contraseña">
                      <div className="relative">
                        <input className="input pr-10" type={showConfirm ? 'text' : 'password'} placeholder="Repite tu contraseña" value={form.confirmPassword} onChange={set('confirmPassword')} />
                        <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {form.confirmPassword && !passwordsCoinciden && <p className="text-red-400 text-xs mt-1">Las contraseñas no coinciden</p>}
                    </Field>
                    <Field label="Teléfono">
                      <input className="input" type="tel" placeholder="+52 000 000 0000" value={form.telefono} onChange={set('telefono')} />
                      {form.telefono && !telefonoValido && <p className="text-red-400 text-xs mt-1">Ingresa un teléfono válido</p>}
                    </Field>
                    <Field label="Fecha de nacimiento (opcional)">
                      <input className="input" type="date" value={form.fechaNacimiento} onChange={set('fechaNacimiento')} />
                    </Field>
                    <Toggle value={form.esMiembro} onChange={(v) => setForm({ ...form, esMiembro: v })} label="Ya soy miembro de la iglesia" />
                  </div>
                  <button onClick={() => { form.esMiembro ? doRegister() : setStep(2) }} disabled={!step1Valid}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
                    {form.esMiembro ? 'Registrarme' : <><span>Continuar</span><ChevronRight className="w-4 h-4" /></>}
                  </button>
                  <p className="text-center text-xs text-gray-400 leading-relaxed">
                    Al registrarte aceptas nuestro{' '}
                    <Link to="/privacidad" target="_blank" className="text-primary-500 hover:underline font-medium">Aviso de Privacidad</Link>
                  </p>
                  <p className="text-center text-sm text-gray-400">
                    ¿Ya tienes cuenta?{' '}
                    <button type="button" onClick={() => switchMode('login')} className="text-primary-600 font-semibold hover:underline">Inicia sesión</button>
                  </p>
                </motion.div>
              )}

              {/* ── REGISTRO PASO 2 ── */}
              {mode === 'register' && step === 2 && (
                <motion.form key="reg-2"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  onSubmit={handleRegister} className="space-y-5"
                >
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 2 de 2</p>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Tu caminar de fe</h2>
                    <p className="text-gray-400 text-sm mt-1">Cuéntanos un poco más, {form.nombre}</p>
                  </div>
                  <div className="space-y-4">
                    <Field label="¿Cómo supo de nosotros?">
                      <select className="input" value={form.comoSupo} onChange={set('comoSupo')}>
                        <option value="">Selecciona una opción</option>
                        {COMO_SUPO.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                    <div className="space-y-2">
                      <Toggle value={form.asiste} onChange={(v) => setForm({ ...form, asiste: v })} label="Asistes a una iglesia" />
                      <Toggle value={form.bautizado} onChange={(v) => setForm({ ...form, bautizado: v })} label="Estás bautizado" />
                      <Toggle value={form.discipulado} onChange={(v) => setForm({ ...form, discipulado: v })} label="Has tomado un discipulado" />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">Atrás</button>
                    <button type="submit" disabled={!step2Valid} className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed">Registrarme</button>
                  </div>
                  <p className="text-center text-xs text-gray-400 leading-relaxed">
                    Al registrarte aceptas nuestro{' '}
                    <Link to="/privacidad" target="_blank" className="text-primary-500 hover:underline font-medium">Aviso de Privacidad</Link>
                  </p>
                </motion.form>
              )}

              {/* ── FORGOT — PASO 1: EMAIL ── */}
              {mode === 'forgot' && step === 1 && (
                <motion.form key="forgot-1"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  onSubmit={handleSendCode} className="space-y-6"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'linear-gradient(135deg, #e0f7fa, #f0fdfa)' }}>
                      <Mail className="w-7 h-7" style={{ color: '#37B2B1' }} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Recuperar contraseña</h2>
                    <p className="text-gray-400 text-sm mt-1">Te enviaremos un código de verificación</p>
                  </div>
                  <Field label="Correo electrónico">
                    <input
                      className="input" type="email" placeholder="correo@ejemplo.com"
                      value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)}
                      autoFocus
                    />
                    {forgotEmail && !forgotEmailValido && (
                      <p className="text-red-400 text-xs mt-1">Ingresa un correo válido</p>
                    )}
                  </Field>
                  {forgotError && (
                    <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl py-2 px-3">{forgotError}</p>
                  )}
                  <button type="submit" disabled={!forgotEmailValido || forgotLoading}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {forgotLoading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : 'Enviar código'}
                  </button>
                  <p className="text-center text-sm text-gray-400">
                    <button type="button" onClick={() => switchMode('login')} className="text-primary-600 font-semibold hover:underline flex items-center gap-1 mx-auto">
                      <ArrowLeft className="w-3.5 h-3.5" /> Volver al inicio de sesión
                    </button>
                  </p>
                </motion.form>
              )}

              {/* ── FORGOT — PASO 2: CÓDIGO ── */}
              {mode === 'forgot' && step === 2 && (
                <motion.form key="forgot-2"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  onSubmit={handleVerifyCode} className="space-y-6"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'linear-gradient(135deg, #e0f7fa, #f0fdfa)' }}>
                      <ShieldCheck className="w-7 h-7" style={{ color: '#37B2B1' }} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Verifica tu código</h2>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                      Enviamos un código de 6 dígitos a<br />
                      <strong className="text-gray-600">{forgotEmail}</strong>
                    </p>
                  </div>
                  <OtpInput value={forgotCode} onChange={setForgotCode} />
                  {forgotError && (
                    <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl py-2 px-3">{forgotError}</p>
                  )}
                  <button type="submit" disabled={forgotCode.replace(/\s/g,'').length < 6 || forgotLoading}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {forgotLoading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : 'Verificar código'}
                  </button>
                  <div className="text-center space-y-2">
                    <p className="text-sm text-gray-400">
                      {resendCooldown > 0 ? (
                        <span>Reenviar código en <strong className="text-gray-600">{resendCooldown}s</strong></span>
                      ) : (
                        <button type="button" onClick={handleSendCode} className="text-primary-500 font-medium hover:underline">
                          ¿No llegó? Reenviar código
                        </button>
                      )}
                    </p>
                    <button type="button" onClick={() => setStep(1)} className="text-gray-400 text-sm hover:text-gray-600 flex items-center gap-1 mx-auto">
                      <ArrowLeft className="w-3.5 h-3.5" /> Cambiar correo
                    </button>
                  </div>
                </motion.form>
              )}

              {/* ── FORGOT — PASO 3: NUEVA CONTRASEÑA ── */}
              {mode === 'forgot' && step === 3 && (
                <motion.form key="forgot-3"
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                  onSubmit={handleResetPassword} className="space-y-5"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'linear-gradient(135deg, #e0f7fa, #f0fdfa)' }}>
                      <KeyRound className="w-7 h-7" style={{ color: '#37B2B1' }} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">Nueva contraseña</h2>
                    <p className="text-gray-400 text-sm mt-1">Elige una contraseña segura</p>
                  </div>
                  <div className="space-y-4">
                    <Field label="Nueva contraseña">
                      <div className="relative">
                        <input
                          className="input pr-10"
                          type={showForgotPass ? 'text' : 'password'}
                          placeholder="Mínimo 8 caracteres"
                          value={forgotPassword}
                          onChange={(e) => setForgotPassword(e.target.value)}
                          autoFocus
                        />
                        <button type="button" onClick={() => setShowForgotPass(!showForgotPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showForgotPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {forgotPassword && forgotPassword.length < 8 && (
                        <p className="text-red-400 text-xs mt-1">Mínimo 8 caracteres</p>
                      )}
                    </Field>
                    <Field label="Confirmar contraseña">
                      <div className="relative">
                        <input
                          className="input pr-10"
                          type={showForgotConfirm ? 'text' : 'password'}
                          placeholder="Repite tu contraseña"
                          value={forgotConfirm}
                          onChange={(e) => setForgotConfirm(e.target.value)}
                        />
                        <button type="button" onClick={() => setShowForgotConfirm(!showForgotConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showForgotConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {forgotConfirm && forgotPassword !== forgotConfirm && (
                        <p className="text-red-400 text-xs mt-1">Las contraseñas no coinciden</p>
                      )}
                    </Field>
                  </div>
                  {forgotError && (
                    <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl py-2 px-3">{forgotError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={forgotPassword.length < 8 || forgotPassword !== forgotConfirm || forgotLoading}
                    className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {forgotLoading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : 'Cambiar contraseña'}
                  </button>
                </motion.form>
              )}

              {/* ── FORGOT — PASO 4: ÉXITO ── */}
              {mode === 'forgot' && step === 4 && (
                <motion.div key="forgot-4"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="text-center space-y-5 py-4"
                >
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 0.1 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                    style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
                  >
                    <Check className="w-10 h-10 text-white" strokeWidth={3} />
                  </motion.div>
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-primary-800">¡Contraseña cambiada!</h2>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                      Tu contraseña fue actualizada correctamente.<br />Ya puedes iniciar sesión.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="btn-primary w-full"
                  >
                    Iniciar sesión
                  </button>
                </motion.div>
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
          <p className="text-white/40 text-xs">Centro Cristiano Nueva Vida</p>
        </div>
      </motion.div>
    </div>
  )
}
