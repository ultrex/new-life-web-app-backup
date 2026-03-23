import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, CheckCircle, X, ChevronRight } from 'lucide-react'
import { events } from '../data/mockData'

const categoryColors = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-700',   border: 'border-pink-200',   dot: 'bg-pink-500' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-200',  dot: 'bg-green-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  gold:   { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', dot: 'bg-yellow-500' },
}

function EventModal({ event, onClose }) {
  const c = categoryColors[event.color]
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 overflow-hidden">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4">
            <span className={`badge border ${c.bg} ${c.text} ${c.border}`}>{event.category}</span>
          </div>
        </div>

        <div className="p-6">
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-4">{event.title}</h2>

          <div className="space-y-2 mb-5">
            <div className="flex items-center gap-3 text-gray-600 text-sm">
              <Calendar className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <span>{event.date}</span>
              {event.recurring && <span className="text-gray-400">({event.recurring})</span>}
            </div>
            <div className="flex items-center gap-3 text-gray-600 text-sm">
              <Clock className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 text-sm">
              <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <span>{event.location}</span>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-5">{event.description}</p>

          {event.requirements.length > 0 && (
            <div className={`rounded-2xl p-4 ${c.bg} border ${c.border}`}>
              <p className={`text-sm font-semibold mb-2 ${c.text}`}>¿Qué necesitas traer?</p>
              <ul className="space-y-1.5">
                {event.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${c.text}`} />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function EventsPage() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      <div className="text-center mb-12">
        <p className="section-subtitle">Agenda de la iglesia</p>
        <h1 className="section-title text-4xl">Eventos</h1>
        <p className="text-gray-400 mt-2">Actividades para toda la familia</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, i) => {
          const c = categoryColors[event.color]
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setSelected(event)}
              className="card group cursor-pointer"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className={`absolute top-3 left-3 badge border ${c.bg} ${c.text} ${c.border}`}>
                  {event.category}
                </span>
                {event.recurring && (
                  <span className="absolute bottom-3 right-3 badge bg-black/40 text-white/90 backdrop-blur-sm border border-white/20 text-xs">
                    Recurrente
                  </span>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                  <span className="text-xs text-gray-400 font-medium">{event.date} · {event.time}</span>
                </div>
                <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight mb-2">{event.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{event.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                    <MapPin className="w-3.5 h-3.5" />
                    {event.location}
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {selected && <EventModal event={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  )
}
