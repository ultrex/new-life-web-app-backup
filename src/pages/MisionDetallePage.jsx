import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { fetchMisioneroById } from '../api/misiones'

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

export default function MisionDetallePage() {
  const { misioneroId, misionId } = useParams()

  const [misionero, setMisionero] = useState(null)
  const [loading, setLoading]     = useState(true)
  const [notFound, setNotFound]   = useState(false)
  const [galeriaOpen, setGaleriaOpen] = useState(false)
  const [fotoInicial, setFotoInicial] = useState(0)

  useEffect(() => {
    if (!misioneroId) return
    fetchMisioneroById(misioneroId)
      .then(setMisionero)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [misioneroId])

  if (notFound) return <Navigate to="/misiones" replace />

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  const mision = misionero?.misiones.find((ms) => ms.id === misionId)
  if (!misionero || !mision) return <Navigate to="/misiones" replace />

  const openGaleria = (i) => { setFotoInicial(i); setGaleriaOpen(true) }

  return (
    <div className="min-h-screen overflow-x-hidden">

      <AnimatePresence>
        {galeriaOpen && (
          <GaleriaModal fotos={mision.fotos} inicial={fotoInicial} onClose={() => setGaleriaOpen(false)} />
        )}
      </AnimatePresence>

      {/* ══ HERO con foto principal ════════════════════════════════════════ */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <img src={mision.fotos[0]} alt={mision.titulo} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0A3342ee 30%, #0A334260 100%)' }} />

        {/* Back */}
        <div className="absolute top-0 left-0 right-0 pt-20 px-4 sm:px-8">
          <Link
            to={`/misiones/${misionero.id}`}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {misionero.nombre}
          </Link>
        </div>

        {/* Título sobre la foto */}
        <div
          className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 pb-10 max-w-4xl w-full mx-auto"
          style={{ left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
              style={{ background: `${mision.categoriaColor}30`, color: mision.categoriaColor, border: `1px solid ${mision.categoriaColor}50` }}
            >
              {mision.categoria}
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              {mision.titulo}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* ══ CONTENIDO ════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-gray-100"
          >
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Calendar className="w-4 h-4" style={{ color: mision.categoriaColor }} />
              {mision.fecha}
            </div>
            {mision.lugar && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin className="w-4 h-4" style={{ color: mision.categoriaColor }} />
                {mision.lugar}
              </div>
            )}
          </motion.div>

          {/* Contenido / historia */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-12"
          >
            {mision.contenido.split('\n\n').map((parrafo, i) => (
              <p key={i} className="text-gray-600 text-lg leading-relaxed mb-5">
                {parrafo}
              </p>
            ))}
          </motion.div>

          {/* Galería de fotos */}
          {mision.fotos.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-serif text-2xl font-bold text-primary-800 mb-5">Galería</h2>
              <div className={`grid gap-4 ${mision.fotos.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
                {mision.fotos.map((foto, i) => (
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
          <div className="mt-14 pt-8 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
            <Link
              to={`/misiones/${misionero.id}`}
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
              style={{ color: mision.categoriaColor }}
            >
              <ArrowLeft className="w-4 h-4" />
              Ver todas las misiones de {misionero.nombre.split(' ')[misionero.nombre.split(' ').length > 2 ? 1 : 0]}
            </Link>
            <Link
              to="/misiones"
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              Todos los misioneros
            </Link>
          </div>

        </div>
      </section>

    </div>
  )
}
