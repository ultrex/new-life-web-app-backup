import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, X, ChevronRight } from 'lucide-react'

const categoryColors = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700',   border: 'border-blue-200' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-700',   border: 'border-pink-200' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-200' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' },
  gold:   { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200' },
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-700',   border: 'border-teal-200' },
}

export default function EventModal({ event, onClose }) {
  const c = categoryColors[event.color] || categoryColors.blue
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[300] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 overflow-hidden">
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full ${c.bg}`} />
          )}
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
            {event.date && (
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <Calendar className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <span>{event.date}</span>
                {event.recurring && <span className="text-gray-400">({event.recurring})</span>}
              </div>
            )}
            {event.time && (
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <Clock className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <span>{event.time}</span>
              </div>
            )}
            {event.location && (
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
                {event.maps_url ? (
                  <a href={event.maps_url} target="_blank" rel="noopener noreferrer"
                    className="text-primary-600 hover:underline transition-colors">
                    {event.location}
                  </a>
                ) : (
                  <span>{event.location}</span>
                )}
              </div>
            )}
          </div>
          {event.description && (
            <div
              className="prose prose-sm prose-gray max-w-none mb-5 prose-headings:font-serif prose-p:text-gray-600 prose-li:text-gray-600"
              dangerouslySetInnerHTML={{ __html: event.description }}
            />
          )}
          {event.requirements && (
            <div className={`rounded-2xl p-4 ${c.bg} border ${c.border}`}>
              <p className={`text-sm font-semibold mb-2 ${c.text}`}>¿Qué necesitas traer?</p>
              <div
                className="prose prose-sm max-w-none prose-p:text-gray-700 prose-li:text-gray-700 prose-headings:text-gray-800"
                dangerouslySetInnerHTML={{ __html: event.requirements }}
              />
            </div>
          )}
          {event._type === 'esperanza' && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <Link
                to={`/esperanza/${event.id}`}
                onClick={onClose}
                className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center gap-1 transition-colors"
              >
                Ver nota completa <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
