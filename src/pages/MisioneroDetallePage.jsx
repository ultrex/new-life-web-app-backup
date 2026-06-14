import { useRef, useState, useEffect } from 'react'
import { useParams, useSearchParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowLeft, MapPin, Globe, Heart, Calendar, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { fetchMisioneroById } from '../api/misiones'

/* ── Reveal helper ─────────────────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Galería modal ─────────────────────────────────────────────────────── */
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

/* ── Vista: detalle de una misión ──────────────────────────────────────── */
function MisionDetalleView({ misionero, mision }) {
  const [galeriaOpen, setGaleriaOpen] = useState(false)
  const [fotoInicial, setFotoInicial] = useState(0)
  const openGaleria = (i) => { setFotoInicial(i); setGaleriaOpen(true) }

  return (
    <div className="min-h-screen overflow-x-hidden">

      <AnimatePresence>
        {galeriaOpen && (
          <GaleriaModal fotos={mision.fotos} inicial={fotoInicial} onClose={() => setGaleriaOpen(false)} />
        )}
      </AnimatePresence>

      {/* Hero con foto principal */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <img src={mision.fotos[0]} alt={mision.titulo} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0A3342ee 30%, #0A334260 100%)' }} />

        <div className="absolute top-0 left-0 right-0 pt-20 px-4 sm:px-8">
          <Link
            to={`/misiones/${misionero.id}`}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {misionero.nombre}
          </Link>
        </div>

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

      {/* Contenido */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">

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

          <div className="mt-14 pt-8 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
            <Link
              to={`/misiones/${misionero.id}`}
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
              style={{ color: mision.categoriaColor }}
            >
              <ArrowLeft className="w-4 h-4" />
              Ver todas las misiones de {misionero.nombre.split(' ')[0]}
            </Link>
            <Link to="/misiones" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              Todos los misioneros
            </Link>
          </div>

        </div>
      </section>

    </div>
  )
}

/* ── Vista: historial de misiones del misionero ────────────────────────── */
function MisioneroListaView({ m }) {
  return (
    <div className="min-h-screen overflow-x-hidden">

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

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/misiones" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Volver a Misiones
            </Link>
            <div className="flex items-center gap-5">
              <div
                className="w-16 h-16 rounded-2xl flex-shrink-0 shadow-lg overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}70)` }}
              >
                {m.foto ? (
                  <img src={m.foto} alt={m.nombre} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold font-serif">
                    {m.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-2xl">{m.bandera}</span>
                  {m.apoyado && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80">
                      <Heart className="w-3 h-3" />
                      Apoyado por Nueva Vida
                    </span>
                  )}
                </div>
                <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{m.nombre}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-white/60 text-sm">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{m.pais}</span>
                  <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" />{m.organizacion}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />Desde {m.inicio}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F0F9FA" />
          </svg>
        </div>
      </section>

      {/* Contenido */}
      <section style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 100%)' }} className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 items-start">

            <div className="space-y-5 lg:sticky lg:top-24">
              <Reveal>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <p className="section-subtitle mb-2">Sobre ellos</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.bio}</p>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <p className="section-subtitle mb-2">Área de ministerio</p>
                  <p className="text-gray-700 text-sm font-medium leading-relaxed">{m.ministerio}</p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Reveal>
                <h2 className="section-title text-2xl">Historial de misiones</h2>
              </Reveal>

              {m.misiones.map((mision, i) => (
                <Reveal key={mision.id} delay={i * 0.07}>
                  <Link
                    to={`/misiones/${m.id}?mision=${mision.id}`}
                    className="group block bg-white rounded-3xl shadow-sm hover:shadow-md transition-all overflow-hidden"
                  >
                    <div className="h-52 overflow-hidden relative">
                      <img
                        src={mision.fotos[0]}
                        alt={mision.titulo}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {mision.fotos.length > 1 && (
                        <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                          +{mision.fotos.length - 1} fotos
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                          style={{ background: `${mision.categoriaColor}18`, color: mision.categoriaColor }}
                        >
                          {mision.categoria}
                        </span>
                        <div className="flex items-center gap-1 text-gray-400 text-xs">
                          <Calendar className="w-3.5 h-3.5" />{mision.fecha}
                        </div>
                        {mision.lugar && (
                          <div className="flex items-center gap-1 text-gray-400 text-xs">
                            <MapPin className="w-3.5 h-3.5" />{mision.lugar}
                          </div>
                        )}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-primary-800 mb-2 leading-snug group-hover:text-primary-600 transition-colors">
                        {mision.titulo}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{mision.descripcion}</p>
                      <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold transition-colors" style={{ color: mision.categoriaColor }}>
                        Leer historia <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Apoya este ministerio</h2>
          <p className="text-white/65 mb-6">Tu oración y apoyo marcan la diferencia en el campo misionero.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="mailto:contacto@iglesianuevavidamx.org" className="btn-gold">
              Contactar a la iglesia
            </a>
            <Link
              to="/misiones"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border-2 border-white/30 text-white hover:bg-white/10 transition-all"
            >
              <ArrowRight className="w-4 h-4" />
              Ver todos los misioneros
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  )
}

/* ── Componente principal ───────────────────────────────────────────────── */
export default function MisioneroDetallePage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const misionId = searchParams.get('mision')

  const [m, setM]           = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchMisioneroById(id)
      .then(setM)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return null
  if (notFound) return <Navigate to="/misiones" replace />

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!m) return null

  if (misionId) {
    const mision = m.misiones.find((ms) => ms.id === misionId)
    if (!mision) return <Navigate to={`/misiones/${id}`} replace />
    return <MisionDetalleView misionero={m} mision={mision} />
  }

  return <MisioneroListaView m={m} />
}
