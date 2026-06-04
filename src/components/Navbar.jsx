import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogOut, User, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const nosotrosLinks = [
  { to: '/nosotros/quienes-somos', label: 'Lo que creemos' },
  { to: '/nosotros/historia', label: 'Historia' },
  { to: '/nosotros/pastores', label: 'Pastores' },
  { to: '/nosotros/ministerios', label: 'Ministerios' },
]

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/predicas', label: 'Prédicas' },
  { to: '/podcasts', label: 'Podcasts' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/recursos', label: 'Recursos' },
  { to: '/misiones', label: 'Misiones' },
  { to: '/servicios', label: 'Servicios' },
]

function getInitials(user) {
  const first = user?.nombre || user?.name || ''
  const last  = user?.apellido || user?.last_name || ''
  if (first || last) return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
  return user?.email?.charAt(0).toUpperCase() || '?'
}

function getDisplayName(user) {
  return user?.nombre || user?.name || user?.email || ''
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [nosotrosOpen, setNosotrosOpen] = useState(false)
  const [mobileNosotrosOpen, setMobileNosotrosOpen] = useState(false)
  const profileRef = useRef(null)
  const nosotrosRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
      if (nosotrosRef.current && !nosotrosRef.current.contains(e.target)) {
        setNosotrosOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const { user, logout, isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setProfileOpen(false)
    navigate('/')
  }

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  const isNosotrosActive = nosotrosLinks.some((l) => location.pathname.startsWith(l.to))

  return (
    <nav className="fixed top-0 inset-x-0 z-[200] bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img
              src="/logo.jpg"
              alt="Centro Cristiano Nueva Vida"
              className="w-9 h-9 rounded-xl object-cover shadow-sm"
            />
            <div className="leading-tight">
              <p className="text-gray-400 uppercase tracking-widest" style={{ fontSize: '10px' }}>Centro Cristiano</p>
              <p className="font-serif font-bold bg-brand-gradient bg-clip-text text-transparent" style={{ fontSize: '14px', backgroundImage: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
                Nueva Vida
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Inicio */}
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/')
                  ? 'bg-primary-50 text-primary-600 font-semibold'
                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              Inicio
            </Link>

            {/* Nosotros dropdown */}
            <div
              className="relative"
              ref={nosotrosRef}
              onMouseEnter={() => setNosotrosOpen(true)}
              onMouseLeave={() => setNosotrosOpen(false)}
            >
              <button
                onClick={() => setNosotrosOpen(!nosotrosOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isNosotrosActive
                    ? 'bg-primary-50 text-primary-600 font-semibold'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                Nosotros
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${nosotrosOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {nosotrosOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full mt-1 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50"
                  >
                    {nosotrosLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setNosotrosOpen(false)}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === link.to
                            ? 'text-primary-600 font-semibold bg-primary-50'
                            : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resto de links */}
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? 'bg-primary-50 text-primary-600 font-semibold'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
                  >
                    {getInitials(user)}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">
                    {getDisplayName(user)}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50"
                    >
                      <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                          style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
                        >
                          {getInitials(user)}
                        </div>
                        <p className="font-semibold text-gray-800 leading-tight">
                          {user.nombre || user.name} {user.apellido || user.last_name}
                        </p>
                      </div>
                      <Link
                        to="/perfil"
                        onClick={() => setProfileOpen(false)}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User className="w-4 h-4 text-primary-500" />
                        Mi perfil
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Cerrar sesión
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm py-2 px-4">
                Iniciar sesión
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {/* Inicio */}
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive('/')
                    ? 'bg-primary-50 text-primary-600 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Inicio
              </Link>

              {/* Nosotros accordion */}
              <div>
                <button
                  onClick={() => setMobileNosotrosOpen(!mobileNosotrosOpen)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isNosotrosActive
                      ? 'bg-primary-50 text-primary-600 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Nosotros
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileNosotrosOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {mobileNosotrosOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 mt-1 space-y-1 border-l-2 border-primary-100 ml-4">
                        {nosotrosLinks.map((link) => (
                          <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => { setOpen(false); setMobileNosotrosOpen(false) }}
                            className={`block px-4 py-2 rounded-xl text-sm transition-all ${
                              location.pathname === link.to
                                ? 'text-primary-600 font-semibold bg-primary-50'
                                : 'text-gray-500 hover:bg-gray-50'
                            }`}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Resto de links */}
              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive(link.to)
                      ? 'bg-primary-50 text-primary-600 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
