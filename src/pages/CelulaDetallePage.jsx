import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, ChevronLeft, ChevronDown, CalendarDays, ImageOff } from 'lucide-react'
import { celulas } from '../data/celulasData'

export default function CelulaDetallePage() {
  const { id } = useParams()
  const celula = celulas.find((c) => c.id === Number(id))
  const [notaAbierta, setNotaAbierta] = useState(null)

  if (!id) return null
  if (!celula) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg">Célula no encontrada.</p>
          <Link to="/celulas" className="btn-primary mt-4 inline-block">Volver a células</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-32 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />

        {/* Foto de fondo con overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <img src={celula.foto} alt="" className="w-full h-full object-cover opacity-10" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/celulas"
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-6 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Todas las células
          </Link>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span
              className="inline-block text-xs font-bold px-3 py-1 rounded-full text-white mb-4"
              style={{ background: celula.color }}
            >
              {celula.zona}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">
              {celula.nombre}
            </h1>
            <p className="text-white/65 text-lg max-w-xl leading-relaxed mb-6">{celula.descripcion}</p>

            <div className="flex flex-wrap gap-4 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" style={{ color: celula.color }} />
                {celula.dia} · {celula.hora}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: celula.color }} />
                {celula.direccion}
              </span>
            </div>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      {/* ══ CONTENIDO ═════════════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Info líder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl shadow-sm p-6 flex items-center gap-5 mb-10"
          >
            <img
              src={celula.fotoLider}
              alt={celula.lider}
              className="w-16 h-16 rounded-2xl object-cover shadow-md flex-shrink-0"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: celula.color }}>Líder de célula</p>
              <p className="font-serif text-xl font-bold text-primary-800">{celula.lider}</p>
            </div>
          </motion.div>

          {/* Notas */}
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-6 flex items-center gap-2">
            <CalendarDays className="w-5 h-5" style={{ color: celula.color }} />
            Historial de reuniones
          </h2>

          {celula.notas.length === 0 ? (
            <p className="text-gray-400 text-center py-12">Aún no hay notas registradas.</p>
          ) : (
            <div className="space-y-4">
              {celula.notas.map((nota, i) => {
                const abierta = notaAbierta === nota.id
                return (
                  <motion.div
                    key={nota.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden"
                  >
                    {/* Header acordeón */}
                    <button
                      onClick={() => setNotaAbierta(abierta ? null : nota.id)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-1.5 self-stretch rounded-full flex-shrink-0 mt-0.5"
                          style={{ background: celula.color }}
                        />
                        <div>
                          <p className="font-semibold text-primary-800 text-base leading-snug">{nota.titulo}</p>
                          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5" />
                            {nota.fecha}
                            {nota.fotos.length > 0 && (
                              <span className="ml-2 text-gray-300">·</span>
                            )}
                            {nota.fotos.length > 0 && (
                              <span className="text-gray-400">{nota.fotos.length} foto{nota.fotos.length > 1 ? 's' : ''}</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 flex-shrink-0 ml-4 transition-transform duration-300 text-gray-400 ${abierta ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Contenido */}
                    <AnimatePresence initial={false}>
                      {abierta && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6">
                            <div
                              className="h-px mb-5"
                              style={{ background: `linear-gradient(90deg, ${celula.color}40, transparent)` }}
                            />
                            <p className="text-gray-600 leading-relaxed text-sm mb-5">{nota.descripcion}</p>

                            {nota.fotos.length > 0 ? (
                              <div className="flex flex-col gap-3">
                                {nota.fotos.map((foto, fi) => (
                                  <div key={fi} className="rounded-xl overflow-hidden aspect-video">
                                    <img
                                      src={foto}
                                      alt={`${nota.titulo} - foto ${fi + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-gray-300 text-sm">
                                <ImageOff className="w-4 h-4" />
                                Sin fotos en esta reunión
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

    </div>
  )
}
