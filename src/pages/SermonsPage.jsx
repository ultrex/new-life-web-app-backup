import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Clock, Filter } from 'lucide-react'
import { fetchPredicas } from '../api/predicas'

function SermonPlaceholder({ title, className }) {
  const initials = (title || '')
    .split(' ').filter(Boolean).slice(0, 2)
    .map(w => w.charAt(0).toUpperCase()).join('') || '?'
  return (
    <div
      className={`${className} flex items-center justify-center text-white font-bold text-2xl`}
      style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
    >
      {initials}
    </div>
  )
}

export default function SermonsPage() {
  const [sermons, setSermons]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [active, setActive]     = useState('Todos')

  useEffect(() => {
    fetchPredicas()
      .then(setSermons)
      .finally(() => setLoading(false))
  }, [])

  const categories = ['Todos', ...new Set(sermons.map((s) => s.category).filter(Boolean))]
  const filtered   = active === 'Todos' ? sermons : sermons.filter((s) => s.category === active)
  const featured   = sermons.find((s) => s.featured) ?? sermons[0] ?? null

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section
        className="relative pt-28 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Audio & Video</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Prédicas
            </h1>
            <p className="text-white/65 text-xl mt-4 max-w-xl leading-relaxed">
              Mensajes que edifican, transforman y acercan a Dios
            </p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>

        {/* Featured */}
        {featured && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <Link
              to={`/predicas/${featured.id}`}
              className="card md:flex group cursor-pointer overflow-hidden hover:ring-2 hover:ring-primary-200 transition-all md:h-72 block"
            >
              <div className="md:w-2/5 relative overflow-hidden h-72 md:h-full flex-shrink-0">
                {featured.thumbnail ? (
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <SermonPlaceholder title={featured.title} className="absolute inset-0 w-full h-full" />
                )}
                <div className="absolute inset-0 bg-primary-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl">
                    <Play className="w-5 h-5 text-primary-700 ml-0.5" />
                  </div>
                </div>
                <span className="absolute top-3 left-3 badge text-white text-xs"
                  style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
                  ✦ Destacada
                </span>
              </div>
              <div className="md:w-3/5 p-5 flex flex-col justify-center">
                {featured.category && (
                  <span className="badge bg-primary-50 text-primary-700 border border-primary-100 mb-2 self-start text-xs">
                    {featured.category}
                  </span>
                )}
                <h2 className="font-serif text-xl font-bold text-primary-800 mb-2 leading-snug">{featured.title}</h2>
                {featured.description && (
                  <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{featured.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-primary-700 text-sm">{featured.pastor}</p>
                    {featured.date && <p className="text-xs text-gray-400 mt-0.5">{featured.date}</p>}
                  </div>
                  {featured.duration && (
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <Clock className="w-4 h-4" />
                      {featured.duration}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Filter */}
        {categories.length > 1 && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-16">No hay prédicas disponibles.</p>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((sermon, i) => (
            <motion.div
              key={sermon.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                to={`/predicas/${sermon.id}`}
                className="card group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all block"
              >
                <div className="relative overflow-hidden h-48">
                  {sermon.thumbnail ? (
                    <img
                      src={sermon.thumbnail}
                      alt={sermon.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <SermonPlaceholder title={sermon.title} className="w-full h-full" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 text-primary-700 ml-0.5" />
                    </div>
                  </div>
                  {sermon.duration && (
                    <span className="absolute bottom-3 right-3 flex items-center gap-1 text-white/80 text-xs">
                      <Clock className="w-3 h-3" />{sermon.duration}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  {sermon.category && (
                    <span className="badge bg-primary-50 text-primary-600 border border-primary-100 mb-2">
                      {sermon.category}
                    </span>
                  )}
                  <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight mb-1">{sermon.title}</h3>
                  <p className="text-gray-500 text-sm">{sermon.pastor}</p>
                  {sermon.date && <p className="text-gray-400 text-xs mt-0.5">{sermon.date}</p>}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  )
}
