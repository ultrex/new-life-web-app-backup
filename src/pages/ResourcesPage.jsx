import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Image, FileSpreadsheet, Presentation, File, Filter } from 'lucide-react'
import { fetchDescargables } from '../api/descargables'

const TYPE_STYLES = {
  PDF:  { icon: FileText,       bg: 'bg-red-50',    text: 'text-red-600',    border: 'border-red-100' },
  IMG:  { icon: Image,          bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
  DOC:  { icon: FileText,       bg: 'bg-blue-50',   text: 'text-blue-600',   border: 'border-blue-100' },
  XLS:  { icon: FileSpreadsheet, bg: 'bg-green-50', text: 'text-green-600',  border: 'border-green-100' },
  PPT:  { icon: Presentation,   bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100' },
  Otro: { icon: File,           bg: 'bg-gray-50',   text: 'text-gray-600',   border: 'border-gray-100' },
}

export default function ResourcesPage() {
  const [descargables, setDescargables] = useState([])
  const [loading, setLoading]           = useState(true)
  const [active, setActive]             = useState('Todos')

  useEffect(() => {
    fetchDescargables()
      .then(setDescargables)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const categories = ['Todos', ...new Set(descargables.map((d) => d.category).filter(Boolean))]
  const filtered = active === 'Todos' ? descargables : descargables.filter((d) => d.category === active)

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
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Material gratuito</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">Recursos Descargables</h1>
            <p className="text-white/65 text-xl mt-4 max-w-xl leading-relaxed">Folletos, guías y materiales para tu crecimiento</p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : descargables.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <Download className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No hay recursos disponibles por el momento.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-8 flex-wrap">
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

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filtered.map((res, i) => {
                const typeStyle = TYPE_STYLES[res.fileType] ?? TYPE_STYLES.Otro
                const Icon = typeStyle.icon

                return (
                  <motion.div
                    key={res.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="card group"
                  >
                    <div className="relative overflow-hidden h-44 bg-primary-50">
                      {res.thumbnail ? (
                        <img
                          src={res.thumbnail}
                          alt={res.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Icon className="w-16 h-16 text-primary-200" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      {res.fileType && (
                        <span className={`absolute top-3 left-3 badge border ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border}`}>
                          <Icon className="w-3 h-3" />
                          {res.fileType}
                        </span>
                      )}
                      {res.fileSize && (
                        <span className="absolute bottom-3 right-3 text-white/70 text-xs">{res.fileSize}</span>
                      )}
                    </div>

                    <div className="p-5">
                      {res.category && (
                        <p className="text-xs text-gray-400 mb-1.5">{res.category}</p>
                      )}
                      <h3 className="font-serif font-bold text-primary-800 text-base leading-tight mb-2">{res.title}</h3>
                      {res.description && (
                        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{res.description}</p>
                      )}

                      {res.fileUrl ? (
                        <a
                          href={res.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full btn-primary text-sm py-2.5 flex items-center justify-center gap-2 mt-auto"
                        >
                          <Download className="w-4 h-4" />
                          Descargar
                        </a>
                      ) : (
                        <button disabled className="w-full py-2.5 rounded-xl text-sm font-medium bg-gray-100 text-gray-400 cursor-not-allowed flex items-center justify-center gap-2">
                          <Download className="w-4 h-4" />
                          Próximamente
                        </button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
