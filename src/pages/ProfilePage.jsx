import { useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Check, Church, BookMarked, LogOut, Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const stats = [
    { label: 'Iglesia', value: user.iglesia || 'No especificada', icon: Church },
    { label: 'Bautizado', value: user.bautizado ? 'Sí' : 'No', icon: Check, positive: user.bautizado },
    { label: 'Discipulado', value: user.discipulado ? 'Sí' : 'No', icon: BookMarked, positive: user.discipulado },
    { label: 'Asiste regularmente', value: user.asiste ? 'Sí' : 'No', icon: Check, positive: user.asiste },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-28">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Avatar */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary-600 rounded-3xl text-white text-3xl font-bold shadow-xl mb-4">
            {user.nombre?.charAt(0)}{user.apellido?.charAt(0)}
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary-800">
            {user.nombre} {user.apellido}
          </h1>
          <p className="text-gray-400 mt-1 flex items-center justify-center gap-1.5">
            <Shield className="w-4 h-4 text-primary-400" />
            Miembro de la congregación
          </p>
        </div>

        {/* Info cards */}
        <div className="space-y-3 mb-8">
          {stats.map(({ label, value, icon: Icon, positive }) => (
            <div key={label} className="card flex items-center gap-4 p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                positive === undefined
                  ? 'bg-primary-50 text-primary-600'
                  : positive
                  ? 'bg-green-100 text-green-600'
                  : 'bg-gray-100 text-gray-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest">{label}</p>
                <p className="font-semibold text-gray-800">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-200 text-red-600 font-semibold hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Cerrar sesión
        </button>
      </motion.div>
    </div>
  )
}
