import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, Shield, Mail, Phone, Calendar, BookMarked, Check, Users, Heart, Star, Pencil, X, Save, Eye, EyeOff, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const COMO_SUPO = ['Redes sociales', 'Un amigo o familiar', 'Google', 'Pasé por aquí', 'Otro']

function getInitials(user) {
  const first = user?.nombre || user?.name || ''
  const last = user?.apellido || user?.last_name || ''
  if (first || last) return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
  return user?.email?.charAt(0).toUpperCase() || '?'
}

function InfoRow({ icon: Icon, label, value, color = '#35B8D8' }) {
  if (!value && value !== false) return null
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}15` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="font-semibold text-gray-800 text-sm">{value}</p>
      </div>
    </div>
  )
}

function BoolRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${value ? 'bg-green-100' : 'bg-gray-100'}`}>
          <Icon className={`w-4 h-4 ${value ? 'text-green-600' : 'text-gray-400'}`} />
        </div>
        <p className="text-sm font-medium text-gray-700">{label}</p>
      </div>
      <span className={`text-xs font-bold px-3 py-1 rounded-full ${value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
        {value ? 'Sí' : 'No'}
      </span>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1.5 block">{label}</label>
      {children}
    </div>
  )
}

function Toggle({ value, onChange, label }) {
  return (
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
}

export default function ProfilePage() {
  const { user, logout, updateUser, updatePassword, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const [saved, setSaved] = useState(false)
  const [passForm, setPassForm] = useState({ current: '', new: '', confirm: '' })
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false })
  const [passError, setPassError] = useState('')
  const [passSaved, setPassSaved] = useState(false)
  const [editingPass, setEditingPass] = useState(false)

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const handleLogout = () => { logout(); navigate('/') }

  const formatDate = (val) => {
    if (!val) return null
    const d = new Date(val + 'T00:00:00')
    return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  const startEdit = () => {
    setForm({
      nombre: user.nombre || user.name || '',
      apellido: user.apellido || user.last_name || '',
      telefono: user.telefono || user.phone || '',
      fechaNacimiento: user.fechaNacimiento || user.birth_date || '',
      comoSupo: user.comoSupo || user.como_supo || '',
      asiste: user.asiste ?? false,
      bautizado: user.bautizado ?? false,
      discipulado: user.discipulado ?? false,
    })
    setEditing(true)
    setSaved(false)
  }

  const handleSave = async () => {
    try {
      await updateUser({
        name:        form.nombre   || undefined,
        last_name:   form.apellido || undefined,
        phone:       form.telefono || undefined,
        birth_date:  form.fechaNacimiento || undefined,
        como_supo:   form.comoSupo || undefined,
        asiste:      form.asiste,
        bautizado:   form.bautizado,
        discipulado: form.discipulado,
      })
      setEditing(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      // el error se mostrará en consola; se puede expandir con un estado de error
    }
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const nombreValido = form.nombre?.trim().length >= 2
  const apellidoValido = form.apellido?.trim().length >= 2
  const telefonoValido = /^[+]?[\d\s\-().]{8,15}$/.test(form.telefono?.trim() || '')
  const formValido = nombreValido && apellidoValido && telefonoValido

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

          {/* Avatar + nombre */}
          <div className="text-center">
            <div
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl text-white text-3xl font-bold shadow-xl mb-4"
              style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
            >
              {getInitials(user)}
            </div>
            <h1 className="font-serif text-3xl font-bold text-primary-800">{user.nombre || user.name} {user.apellido || user.last_name}</h1>
            <p className="text-gray-400 mt-1 flex items-center justify-center gap-1.5 text-sm">
              <Shield className="w-4 h-4 text-primary-400" />
              {(user.esMiembro || user.es_miembro) ? 'Miembro de la congregación' : 'Visitante registrado'}
            </p>
          </div>

          {/* Aviso guardado */}
          {saved && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 rounded-2xl bg-green-50 border border-green-100 text-green-700 text-sm font-medium">
              <Check className="w-4 h-4" />
              Datos actualizados correctamente
            </motion.div>
          )}

          {/* ══ MODO LECTURA ══ */}
          {!editing && (
            <>
              <div>
                <div className="flex items-center justify-between mb-3 px-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Datos personales</p>
                  <button onClick={startEdit}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors hover:bg-white"
                    style={{ color: '#35B8D8' }}>
                    <Pencil className="w-3.5 h-3.5" /> Editar
                  </button>
                </div>
                <div className="space-y-2">
                  <InfoRow icon={Mail} label="Correo electrónico" value={user.email} color="#35B8D8" />
                  <InfoRow icon={Users} label="Nombre completo" value={[user.nombre || user.name, user.apellido || user.last_name].filter(Boolean).join(' ') || null} color="#35B8D8" />
                  <InfoRow icon={Phone} label="Teléfono" value={user.telefono || user.phone} color="#3BAD8A" />
                  <InfoRow icon={Calendar} label="Fecha de nacimiento" value={formatDate(user.fechaNacimiento || user.birth_date)} color="#F59E0B" />
                </div>
              </div>

              {(user.comoSupo || user.como_supo) && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 px-1">¿Cómo supo de nosotros?</p>
                  <InfoRow icon={Star} label="Nos conoció por" value={user.comoSupo || user.como_supo} color="#EC4899" />
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 px-1">Caminar de fe</p>
                <div className="space-y-2">
                  <BoolRow icon={Users} label="Asiste a una iglesia" value={user.asiste} />
                  <BoolRow icon={Check} label="Está bautizado" value={user.bautizado} />
                  <BoolRow icon={BookMarked} label="Ha tomado un discipulado" value={user.discipulado} />
                </div>
              </div>

              {(user.esMiembro || user.es_miembro) && (
                <div className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-green-100 flex-shrink-0">
                    <Heart className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Miembro activo de la congregación</p>
                  <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">Miembro</span>
                </div>
              )}
            </>
          )}

          {/* ══ MODO EDICIÓN ══ */}
          {editing && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Editando perfil</p>
                <button onClick={() => setEditing(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Email (solo lectura) */}
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">Correo electrónico</p>
                <p className="text-sm font-semibold text-gray-400">{user.email}</p>
                <p className="text-xs text-gray-300 mt-0.5">El correo no puede modificarse</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Nombre">
                  <input className="input" value={form.nombre} onChange={set('nombre')} />
                  {form.nombre && !nombreValido && <p className="text-red-400 text-xs mt-1">Mínimo 2 caracteres</p>}
                </Field>
                <Field label="Apellido">
                  <input className="input" value={form.apellido} onChange={set('apellido')} />
                  {form.apellido && !apellidoValido && <p className="text-red-400 text-xs mt-1">Mínimo 2 caracteres</p>}
                </Field>
              </div>

              <Field label="Teléfono">
                <input className="input" type="tel" value={form.telefono} onChange={set('telefono')} />
                {form.telefono && !telefonoValido && <p className="text-red-400 text-xs mt-1">Ingresa un teléfono válido</p>}
              </Field>

              <Field label="Fecha de nacimiento (opcional)">
                <input className="input" type="date" value={form.fechaNacimiento} onChange={set('fechaNacimiento')} />
              </Field>

              <Field label="¿Cómo supo de nosotros?">
                <select className="input" value={form.comoSupo} onChange={set('comoSupo')}>
                  <option value="">Selecciona una opción</option>
                  {COMO_SUPO.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>

              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">Caminar de fe</p>
                <div className="space-y-2">
                  <Toggle value={form.asiste} onChange={(v) => setForm({ ...form, asiste: v })} label="Asisto a una iglesia" />
                  <Toggle value={form.bautizado} onChange={(v) => setForm({ ...form, bautizado: v })} label="Estoy bautizado" />
                  <Toggle value={form.discipulado} onChange={(v) => setForm({ ...form, discipulado: v })} label="He tomado un discipulado" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setEditing(false)}
                  className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                  Cancelar
                </button>
                <button onClick={handleSave} disabled={!formValido}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
                  <Save className="w-4 h-4" />
                  Guardar
                </button>
              </div>
            </motion.div>
          )}

          {/* ══ CONTRASEÑA ══ */}
          {!editing && (
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <button
                onClick={() => { setEditingPass(!editingPass); setPassForm({ current: '', new: '', confirm: '' }); setPassError(''); setPassSaved(false) }}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#35B8D815' }}>
                    <Lock className="w-4 h-4" style={{ color: '#35B8D8' }} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-700">Contraseña</p>
                    <p className="text-xs text-gray-400">Cambia tu contraseña de acceso</p>
                  </div>
                </div>
                <Pencil className="w-4 h-4 text-gray-400" />
              </button>

              {editingPass && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="px-5 pb-5 space-y-4 overflow-hidden">
                  <div className="h-px bg-gray-100" />

                  {passSaved && (
                    <div className="flex items-center gap-2 p-3 rounded-2xl bg-green-50 border border-green-100 text-green-700 text-sm font-medium">
                      <Check className="w-4 h-4" /> Contraseña actualizada
                    </div>
                  )}
                  {passError && (
                    <div className="flex items-center gap-2 p-3 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm">
                      {passError}
                    </div>
                  )}

                  {[
                    { key: 'current', label: 'Contraseña actual' },
                    { key: 'new', label: 'Nueva contraseña' },
                    { key: 'confirm', label: 'Confirmar nueva contraseña' },
                  ].map(({ key, label }) => (
                    <Field key={key} label={label}>
                      <div className="relative">
                        <input
                          className="input pr-10"
                          type={showPass[key] ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={passForm[key]}
                          onChange={(e) => setPassForm({ ...passForm, [key]: e.target.value })}
                        />
                        <button type="button" onClick={() => setShowPass({ ...showPass, [key]: !showPass[key] })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showPass[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {key === 'new' && passForm.new && passForm.new.length < 8 && (
                        <p className="text-red-400 text-xs mt-1">Mínimo 8 caracteres</p>
                      )}
                      {key === 'confirm' && passForm.confirm && passForm.new !== passForm.confirm && (
                        <p className="text-red-400 text-xs mt-1">Las contraseñas no coinciden</p>
                      )}
                    </Field>
                  ))}

                  <div className="flex gap-3 pt-1">
                    <button onClick={() => setEditingPass(false)}
                      className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors text-sm">
                      Cancelar
                    </button>
                    <button
                      disabled={!passForm.current || passForm.new.length < 8 || passForm.new !== passForm.confirm}
                      onClick={async () => {
                        setPassError('')
                        try {
                          await updatePassword(passForm.current, passForm.new)
                          setPassSaved(true)
                          setPassForm({ current: '', new: '', confirm: '' })
                          setTimeout(() => { setPassSaved(false); setEditingPass(false) }, 2000)
                        } catch (err) {
                          setPassError(err.response?.data?.data?.message || 'Error al cambiar la contraseña')
                        }
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-white text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
                      <Save className="w-4 h-4" /> Guardar
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Logout */}
          {!editing && (
            <button onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-200 text-red-600 font-semibold hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5" />
              Cerrar sesión
            </button>
          )}

        </motion.div>
      </div>
    </div>
  )
}
