import { useState } from 'react'
import { useNavigate, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Check, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const churches = [
  'Nueva Vida – Monterrey',
  'Nueva Vida – Guadalajara',
  'Nueva Vida – CDMX',
  'Otra congregación',
]

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    iglesia: '',
    asiste: true,
    bautizado: false,
    discipulado: false,
  })

  if (isAuthenticated) return <Navigate to="/" replace />

  const handleNext = () => {
    if (!form.nombre.trim() || !form.apellido.trim()) return
    setStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    login(form)
    navigate('/perfil')
  }

  const Toggle = ({ value, onChange, label }) => (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`flex items-center justify-between w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
        value
          ? 'border-primary-400 bg-primary-50 text-primary-700'
          : 'border-gray-200 bg-gray-50 text-gray-500'
      }`}
    >
      <span className="font-medium text-sm">{label}</span>
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          value ? 'border-primary-400' : 'border-gray-300'
        }`}
        style={value ? { background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' } : {}}
      >
        {value && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
    </button>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}>
      {/* BG pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />

      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #35B8D820, transparent)' }} />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #3BAD8A20, transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <img src="/logo.jpg" alt="Nueva Vida" className="w-20 h-20 rounded-2xl mx-auto mb-4 shadow-2xl object-cover" />
          <h1 className="text-white font-serif text-3xl font-bold">Nueva Vida</h1>
          <p className="text-white/60 text-sm mt-1">Bienvenido a nuestra comunidad</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Step indicator */}
          <div className="flex">
            {[1, 2].map((s) => (
              <div
                key={s}
                className="flex-1 h-1.5 transition-all duration-500"
                style={s <= step ? { background: 'linear-gradient(90deg, #35B8D8, #3BAD8A)' } : { background: '#f3f4f6' }}
              />
            ))}
          </div>

          <div className="p-8">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-5"
              >
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 1 de 2</p>
                  <h2 className="text-2xl font-serif font-bold text-primary-800">¿Quién eres?</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-1.5 block">Nombre</label>
                    <input
                      className="input"
                      placeholder="Tu nombre"
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-1.5 block">Apellido</label>
                    <input
                      className="input"
                      placeholder="Tu apellido"
                      value={form.apellido}
                      onChange={(e) => setForm({ ...form, apellido: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-1.5 block">Iglesia a la que asiste</label>
                    <select
                      className="input"
                      value={form.iglesia}
                      onChange={(e) => setForm({ ...form, iglesia: e.target.value })}
                    >
                      <option value="">Selecciona tu iglesia</option>
                      {churches.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  disabled={!form.nombre.trim() || !form.apellido.trim()}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continuar <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Paso 2 de 2</p>
                  <h2 className="text-2xl font-serif font-bold text-primary-800">Tu caminar de fe</h2>
                  <p className="text-gray-400 text-sm mt-1">Cuéntanos más sobre ti, {form.nombre}</p>
                </div>

                <div className="space-y-3">
                  <Toggle
                    value={form.bautizado}
                    onChange={(v) => setForm({ ...form, bautizado: v })}
                    label="He sido bautizado"
                  />
                  <Toggle
                    value={form.discipulado}
                    onChange={(v) => setForm({ ...form, discipulado: v })}
                    label="He tomado un discipulado"
                  />
                  <Toggle
                    value={form.asiste}
                    onChange={(v) => setForm({ ...form, asiste: v })}
                    label="Asisto regularmente a la iglesia"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-outline flex-1"
                  >
                    Atrás
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Entrar
                  </button>
                </div>
              </motion.form>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-6">
          <Link to="/" className="text-white/50 hover:text-white/80 text-xs flex items-center gap-1.5 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al inicio
          </Link>
          <span className="text-white/20">·</span>
          <p className="text-white/40 text-xs">Iglesia Nueva Vida · 42 años</p>
        </div>
      </motion.div>
    </div>
  )
}
