import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Image, Filter } from 'lucide-react'
import { resources } from '../data/mockData'

const categories = ['Todos', ...new Set(resources.map((r) => r.category))]

const typeStyles = {
  PDF: { icon: FileText, bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
  IMG: { icon: Image, bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
}

export default function ResourcesPage() {
  const [active, setActive] = useState('Todos')
  const filtered = active === 'Todos' ? resources : resources.filter((r) => r.category === active)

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

      {/* Filter */}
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

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {filtered.map((res, i) => {
          const typeStyle = typeStyles[res.type] || typeStyles.PDF
          const Icon = typeStyle.icon

          return (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card group"
            >
              <div className="relative overflow-hidden h-44">
                <img
                  src={res.thumbnail}
                  alt={res.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className={`absolute top-3 left-3 badge border ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border}`}>
                  <Icon className="w-3 h-3" />
                  {res.type}
                </span>
                <span className="absolute bottom-3 right-3 text-white/60 text-xs">{res.size}</span>
              </div>

              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1.5">{res.category} · {res.date}</p>
                <h3 className="font-serif font-bold text-primary-800 text-base leading-tight mb-4">{res.title}</h3>

                <a
                  href={res.downloadUrl}
                  className="w-full btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Descargar
                </a>
              </div>
            </motion.div>
          )
        })}
      </div>
      </div>
    </div>
  )
}
