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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      <div className="text-center mb-12">
        <p className="section-subtitle">Material gratuito</p>
        <h1 className="section-title text-4xl">Recursos Descargables</h1>
        <p className="text-gray-400 mt-2">Folletos, guías y materiales para tu crecimiento</p>
      </div>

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
  )
}
