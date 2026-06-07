import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Clock, ArrowLeft, X, ChevronLeft, ChevronRight, Users } from 'lucide-react'
import { fetchEventById } from '../api/events'

const colorHex = {
  blue:   '#3b82f6',
  pink:   '#ec4899',
  green:  '#10b981',
  orange: '#f97316',
  gold:   '#eab308',
}

function GaleriaModal({ fotos, inicial, onClose }) {
  const [idx, setIdx] = useState(inicial)
  const prev = () => setIdx(i => (i - 1 + fotos.length) % fotos.length)
  const next = () => setIdx(i => (i + 1) % fotos.length)
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/90 px-4"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white">
        <X className="w-7 h-7" />
      </button>
      <button onClick={e => { e.stopPropagation(); prev() }} className="absolute left-4 text-white/70 hover:text-white p-2">
        <ChevronLeft className="w-8 h-8" />
      </button>
      <img
        src={fotos[idx]} alt=""
        className="max-h-[85vh] max-w-full rounded-2xl object-contain"
        onClick={e => e.stopPropagation()}
      />
      <button onClick={e => { e.stopPropagation(); next() }} className="absolute right-4 text-white/70 hover:text-white p-2">
        <ChevronRight className="w-8 h-8" />
      </button>
      <p className="absolute bottom-4 text-white/50 text-sm">{idx + 1} / {fotos.length}</p>
    </motion.div>
  )
}

export default function EventoPasadoDetallePage() {
  const { id } = useParams()
  const [event, setEvent]           = useState(null)
  const [loading, setLoading]       = useState(true)
  const [notFound, setNotFound]     = useState(false)
  const [galeriaOpen, setGaleriaOpen] = useState(false)
  const [fotoInicial, setFotoInicial] = useState(0)

  useEffect(() => {
    if (!id) return
    fetchEventById(id)
      .then(setEvent)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (notFound) return <Navigate to="/eventos" replace />

  if (loading || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  const accentColor = colorHex[event.color] ?? '#176A7F'
  const galeriaFotos = event.fotos ?? []
  const fotos = galeriaFotos.length > 0 ? galeriaFotos : (event.image ? [event.image] : [])
  const openGaleria = (i) => { setFotoInicial(i); setGaleriaOpen(true) }

  return (
    <div className="min-h-screen overflow-x-hidden">

      <AnimatePresence>
        {galeriaOpen && (
          <GaleriaModal fotos={fotos} inicial={fotoInicial} onClose={() => setGaleriaOpen(false)} />
        )}
      </AnimatePresence>

      {/* ══ HERO ══ */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        {event.image ? (
          <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale-[30%]" />
        ) : (
          <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, #0A3342, #176A7F)' }} />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0A3342ee 30%, #0A334260 100%)' }} />

        <div className="absolute top-0 left-0 right-0 pt-20 px-4 sm:px-8">
          <Link to="/eventos" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Eventos
          </Link>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 pb-10 px-4 sm:px-8 max-w-4xl w-full"
          style={{ left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
              style={{ background: `${accentColor}30`, color: accentColor, border: `1px solid ${accentColor}50` }}
            >
              {event.category} · Finalizado
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              {event.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* ══ CONTENIDO ══ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-5 mb-8 pb-8 border-b border-gray-100"
          >
            {event.date && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" style={{ color: accentColor }} />
                <span>{event.date}</span>
              </div>
            )}
            {event.time && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock className="w-4 h-4" style={{ color: accentColor }} />
                <span>{event.time}{event.end_time ? ` – ${event.end_time}` : ''}</span>
              </div>
            )}
            {event.location && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: accentColor }} />
                {event.maps_url ? (
                  <a href={event.maps_url} target="_blank" rel="noopener noreferrer"
                    className="hover:underline transition-colors"
                    style={{ color: accentColor }}>
                    {event.location}
                  </a>
                ) : (
                  <span>{event.location}</span>
                )}
              </div>
            )}
            {event.attendance > 0 && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Users className="w-4 h-4" style={{ color: accentColor }} />
                <span>{event.attendance} asistentes</span>
              </div>
            )}
          </motion.div>

          {/* Descripción */}
          {event.description && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="prose prose-gray max-w-none mb-12 prose-headings:font-serif prose-headings:text-primary-800 prose-a:text-primary-600"
              dangerouslySetInnerHTML={{ __html: event.description }}
            />
          )}

          {/* Requerimientos */}
          {event.requirements && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="rounded-2xl p-6 mb-12"
              style={{ background: `${accentColor}0d`, border: `1px solid ${accentColor}25` }}
            >
              <h2 className="font-serif text-xl font-bold text-primary-800 mb-4">Lo que se pidió llevar</h2>
              <div
                className="prose prose-sm max-w-none prose-headings:font-serif prose-headings:text-primary-800 prose-li:text-gray-600 prose-p:text-gray-600"
                dangerouslySetInnerHTML={{ __html: event.requirements }}
              />
            </motion.div>
          )}

          {/* Galería */}
          {galeriaFotos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              className="mb-12"
            >
              <h2 className="font-serif text-2xl font-bold text-primary-800 mb-5">Galería</h2>
              <div className={`grid gap-4 ${galeriaFotos.length === 1 ? 'grid-cols-1' : galeriaFotos.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
                {galeriaFotos.map((foto, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden aspect-video cursor-pointer group"
                    onClick={() => openGaleria(i)}
                  >
                    <img src={foto} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Volver */}
          <div className="pt-8 border-t border-gray-100">
            <Link
              to="/eventos"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
              style={{ color: accentColor }}
            >
              <ArrowLeft className="w-4 h-4" />
              Ver todos los eventos
            </Link>
          </div>

        </div>
      </section>

    </div>
  )
}
