import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChevronRight, ChevronLeft, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fetchUpcomingEvents, fetchPastEvents } from '../api/events'
import { fetchUpcomingEsperanzaNotas } from '../api/esperanza'
import EventModal from '../components/EventModal'

const categoryColors = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-700',   border: 'border-pink-200',   dot: 'bg-pink-500' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-200',  dot: 'bg-green-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  gold:   { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', dot: 'bg-yellow-500' },
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-700',   border: 'border-teal-200',   dot: 'bg-teal-500' },
}

function EventCard({ event, onSelect, muted = false }) {
  const c = categoryColors[event.color] || categoryColors.blue
  const isEsperanza = event._type === 'esperanza'
  const Wrapper = (isEsperanza || muted) ? Link : 'div'
  const wrapperProps = isEsperanza
    ? { to: `/esperanza/${event.id}` }
    : muted
      ? { to: `/eventos/${event.id}` }
      : { onClick: () => onSelect(event) }
  return (
    <Wrapper
      {...wrapperProps}
      className={`card group cursor-pointer h-full flex flex-col block ${muted ? 'opacity-70' : ''}`}
    >
      <div className="relative overflow-hidden h-48 flex-shrink-0">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${muted ? 'grayscale-[40%]' : 'group-hover:scale-105'}`}
          />
        ) : (
          <div className={`w-full h-full ${c.bg}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className={`absolute top-3 left-3 badge border ${c.bg} ${c.text} ${c.border}`}>
          {event.category}
        </span>
        {isEsperanza && (
          <span className="absolute top-3 right-3 badge bg-teal-600/80 text-white backdrop-blur-sm border border-white/20 text-xs flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Esperanza
          </span>
        )}
        {muted && !isEsperanza && (
          <span className="absolute top-3 right-3 badge bg-black/50 text-white/80 backdrop-blur-sm border border-white/20 text-xs flex items-center gap-1">
            <Clock className="w-3 h-3" /> Finalizado
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${c.dot}`} />
          <span className="text-xs text-gray-400 font-medium">{event.date}{event.time ? ` · ${event.time}` : ''}</span>
        </div>
        <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight mb-2">{event.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">{event.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            {event.location || '—'}
          </div>
          <ChevronRight className="w-5 h-5 text-primary-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Wrapper>
  )
}

function UpcomingCarousel({ events, onSelect }) {
  const [index, setIndex] = useState(0)
  const [cardWidth, setCardWidth] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)
  const trackRef = useRef(null)

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      const w = window.innerWidth
      const count = w < 640 ? 1 : w < 1024 ? 2 : 3
      const gap = 24
      setVisibleCount(count)
      setCardWidth((trackRef.current.offsetWidth - gap * (count - 1)) / count)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => { setIndex(0) }, [events])

  const maxIndex = Math.max(0, events.length - visibleCount)
  const prev = () => setIndex(i => Math.max(0, i - 1))
  const next = () => setIndex(i => Math.min(maxIndex, i + 1))
  const xOffset = cardWidth ? -(index * (cardWidth + 24)) : 0

  return (
    <div className="relative px-1">
      <div ref={trackRef} className="overflow-hidden">
        <motion.div
          className="flex gap-6 items-stretch"
          animate={{ x: xOffset }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
        >
          {events.map((event) => (
            <div key={event.id} className="flex-shrink-0" style={{ width: cardWidth || undefined }}>
              <EventCard event={event} onSelect={onSelect} />
            </div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {index > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
            onClick={prev}
            className="absolute -left-5 top-[40%] -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-primary-700 z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
        )}
        {index < maxIndex && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
            onClick={next}
            className="absolute -right-5 top-[40%] -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-primary-700 z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {events.length > visibleCount && (
        <div className="flex justify-center gap-2 mt-7">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === index ? 'w-6 h-2 bg-primary-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
      <p className="text-lg font-medium">{message}</p>
    </div>
  )
}

export default function EventsPage() {
  const [upcoming, setUpcoming] = useState([])
  const [past, setPast]         = useState([])
  const [loading, setLoading]   = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    Promise.all([fetchUpcomingEvents(), fetchPastEvents(), fetchUpcomingEsperanzaNotas()])
      .then(([upEvents, pa, upNotas]) => {
        const merged = [...upEvents, ...upNotas].sort((a, b) => {
          if (!a.rawDate && !b.rawDate) return 0
          if (!a.rawDate) return 1
          if (!b.rawDate) return -1
          return a.rawDate.localeCompare(b.rawDate)
        })
        setUpcoming(merged)
        setPast(pa)
      })
      .finally(() => setLoading(false))
  }, [])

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
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Agenda de la iglesia</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">Eventos</h1>
            <p className="text-white/65 text-xl mt-4 max-w-xl leading-relaxed">Actividades para toda la familia</p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      {/* ══ PRÓXIMOS EVENTOS ══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>
        <div className="mb-8">
          <p className="section-subtitle">Agenda</p>
          <h2 className="section-title text-3xl">Próximos Eventos</h2>
        </div>
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : upcoming.length === 0 ? (
          <EmptyState message="No hay eventos ni notas próximas por el momento." />
        ) : (
          <UpcomingCarousel events={upcoming} onSelect={setSelected} />
        )}
      </div>

      {/* ══ EVENTOS PASADOS ══ */}
      {!loading && past.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="mb-8 pt-8 border-t border-gray-100">
            <p className="section-subtitle">Historial</p>
            <h2 className="section-title text-3xl text-gray-500">Eventos Pasados</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {past.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <EventCard event={event} onSelect={setSelected} muted />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {selected && <EventModal event={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  )
}
