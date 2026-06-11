import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, X } from 'lucide-react'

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
        className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl flex flex-col sm:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── imagen ── */}
        <div className="relative h-52 sm:h-auto sm:w-1/2 flex-shrink-0">
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full min-h-[13rem] ${c.bg}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/10" />
          <div className="absolute bottom-4 left-4">
            <span className={`badge border ${c.bg} ${c.text} ${c.border}`}>{event.category}</span>
          </div>
        </div>

        {/* ── contenido ── */}
        <div className="flex-1 p-6 overflow-y-auto relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-4 pr-10 leading-tight">
            {event.title}
          </h2>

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
        </div>
      </motion.div>
    </motion.div>
  )
}
