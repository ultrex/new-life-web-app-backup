import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChevronRight } from 'lucide-react'
import { events } from '../data/mockData'
import EventModal from '../components/EventModal'

const categoryColors = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-700',   border: 'border-pink-200',   dot: 'bg-pink-500' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-200',  dot: 'bg-green-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  gold:   { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', dot: 'bg-yellow-500' },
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
