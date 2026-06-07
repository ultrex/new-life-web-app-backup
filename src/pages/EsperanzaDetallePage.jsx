import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Clock, ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { fetchEsperanzaNotaById } from '../api/esperanza'

function GaleriaModal({ fotos, inicial, onClose }) {
  const [idx, setIdx] = useState(inicial)
  const prev = () => setIdx((i) => (i - 1 + fotos.length) % fotos.length)
  const next = () => setIdx((i) => (i + 1) % fotos.length)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/90 px-4"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white">
        <X className="w-7 h-7" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-4 text-white/70 hover:text-white p-2">
        <ChevronLeft className="w-8 h-8" />
      </button>
      <img
        src={fotos[idx]}
        alt=""
        className="max-h-[85vh] max-w-full rounded-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-4 text-white/70 hover:text-white p-2">
        <ChevronRight className="w-8 h-8" />
      </button>
      <p className="absolute bottom-4 text-white/50 text-sm">{idx + 1} / {fotos.length}</p>
    </motion.div>
  )
}

export default function EsperanzaDetallePage() {
  const { id } = useParams()
  const [nota, setNota]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [galeriaOpen, setGaleriaOpen] = useState(false)
  const [fotoInicial, setFotoInicial] = useState(0)

  useEffect(() => {
    if (!id) return
    fetchEsperanzaNotaById(id)
      .then(setNota)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return null
  if (notFound) return <Navigate to="/esperanza" replace />

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!nota) return null

  const openGaleria = (i) => { setFotoInicial(i); setGaleriaOpen(true) }
  const accentColor = nota.categoriaColor || '#35B8D8'

  return (
    <div className="min-h-screen overflow-x-hidden">

      <AnimatePresence>
        {galeriaOpen && (
          <GaleriaModal fotos={nota.fotos} inicial={fotoInicial} onClose={() => setGaleriaOpen(false)} />
        )}
      </AnimatePresence>

      {/* ══ HERO con foto principal ════════════════════════════════════════ */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        {(nota.coverPhoto || nota.fotos[0]) ? (
          <img src={nota.coverPhoto || nota.fotos[0]} alt={nota.titulo} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-teal-800 to-cyan-900" />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0A3342ee 30%, #0A334260 100%)' }} />

        {/* Back */}
        <div className="absolute top-0 left-0 right-0 pt-20 px-4 sm:px-8">
          <Link
            to="/esperanza"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Esperanza para la ciudad
          </Link>
        </div>

        {/* Título sobre la foto */}
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 pb-10 max-w-4xl mx-auto w-full" style={{ left: '50%', transform: 'translateX(-50%)' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {nota.categoria && (
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                style={{ background: `${accentColor}30`, color: accentColor, border: `1px solid ${accentColor}50` }}
              >
                {nota.categoria}
              </span>
            )}
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              {nota.titulo}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* ══ CONTENIDO ══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">

          {/* Meta */}
          {(nota.fecha || nota.hora || nota.lugar) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-gray-100"
            >
              {nota.fecha && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4 flex-shrink-0" style={{ color: accentColor }} />
                  <span>{nota.fecha}</span>
                </div>
              )}
              {nota.hora && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock className="w-4 h-4 flex-shrink-0" style={{ color: accentColor }} />
                  <span>{nota.hora}</span>
                </div>
              )}
              {nota.lugar && (
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: accentColor }} />
                  {nota.mapsUrl ? (
                    <a
                      href={nota.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline transition-colors"
                      style={{ color: accentColor }}
                    >
                      {nota.lugar}
                    </a>
                  ) : (
                    <span>{nota.lugar}</span>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* Descripción */}
          {nota.descripcion && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-gray-600 text-lg leading-relaxed mb-12"
            >
              {nota.descripcion}
            </motion.p>
          )}

          {/* Galería de fotos */}
          {nota.fotos.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-serif text-2xl font-bold text-primary-800 mb-5">Galería</h2>
              <div className={`grid gap-4 ${nota.fotos.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
                {nota.fotos.map((foto, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden aspect-video cursor-pointer group"
                    onClick={() => openGaleria(i)}
                  >
                    <img
                      src={foto}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Volver */}
          <div className="mt-14 pt-8 border-t border-gray-100">
            <Link
              to="/esperanza"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
              style={{ color: accentColor }}
            >
              <ArrowLeft className="w-4 h-4" />
              Ver todas las notas
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
