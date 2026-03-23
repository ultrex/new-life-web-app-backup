import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Clock, Filter } from 'lucide-react'
import { sermons } from '../data/mockData'
import SermonModal from '../components/SermonModal'

const categories = ['Todos', ...new Set(sermons.map((s) => s.category))]

export default function SermonsPage() {
  const [active, setActive] = useState('Todos')
  const [selected, setSelected] = useState(null)
  const filtered = active === 'Todos' ? sermons : sermons.filter((s) => s.category === active)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="section-subtitle">Audio & Video</p>
        <h1 className="section-title text-4xl">Prédicas</h1>
        <p className="text-gray-400 mt-2 max-w-lg mx-auto">Mensajes que edifican, transforman y acercan a Dios</p>
      </div>

      {/* Featured */}
      {sermons[0] && (
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          onClick={() => setSelected(sermons[0])}
          className="card md:flex mb-10 group cursor-pointer overflow-hidden hover:ring-2 hover:ring-primary-200 transition-all md:h-44"
        >
          <div className="md:w-2/5 relative overflow-hidden h-44 md:h-full flex-shrink-0">
            <img
              src={sermons[0].thumbnail}
              alt={sermons[0].title}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl">
                <Play className="w-5 h-5 text-primary-700 ml-0.5" />
              </div>
            </div>
            <span className="absolute top-3 left-3 badge text-white text-xs"
              style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
              ✦ Esta semana
            </span>
          </div>
          <div className="md:w-3/5 p-5 flex flex-col justify-center">
            <span className="badge bg-primary-50 text-primary-700 border border-primary-100 mb-2 self-start text-xs">
              {sermons[0].category}
            </span>
            <h2 className="font-serif text-xl font-bold text-primary-800 mb-2 leading-snug">{sermons[0].title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{sermons[0].description}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-primary-700 text-sm">{sermons[0].pastor}</p>
                <p className="text-xs text-gray-400 mt-0.5">{sermons[0].date}</p>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                <Clock className="w-4 h-4" />
                {sermons[0].duration}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Filter */}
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

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((sermon, i) => (
          <motion.div
            key={sermon.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => setSelected(sermon)}
            className="card group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all"
          >
            <div className="relative overflow-hidden h-48">
              <img
                src={sermon.thumbnail}
                alt={sermon.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl">
                  <Play className="w-6 h-6 text-primary-700 ml-0.5" />
                </div>
              </div>
              <span className="absolute bottom-3 right-3 flex items-center gap-1 text-white/80 text-xs">
                <Clock className="w-3 h-3" />{sermon.duration}
              </span>
            </div>
            <div className="p-5">
              <span className="badge bg-primary-50 text-primary-600 border border-primary-100 mb-2">
                {sermon.category}
              </span>
              <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight mb-1">{sermon.title}</h3>
              <p className="text-gray-500 text-sm">{sermon.pastor}</p>
              <p className="text-gray-400 text-xs mt-0.5">{sermon.date}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {selected && <SermonModal sermon={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
