import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, ArrowRight, ChevronRight } from 'lucide-react'
import { fetchEsperanzaNotas } from '../api/esperanza'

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

export default function EsperanzaPage() {
  const [notas, setNotas]     = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEsperanzaNotas()
      .then(setNotas)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-28 pb-32 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 badge bg-white/10 border border-white/20 text-white/70 mb-6 px-4 py-2">
              <MapPin className="w-3.5 h-3.5" />
              Impacto en la comunidad
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Esperanza<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                para la ciudad.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Lo que Dios ha hecho a través de nuestra comunidad: evangelio en las calles, servicio y amor en acción.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F0F9FA"/>
          </svg>
        </div>
      </section>

      {/* ══ NOTAS ══════════════════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
            </div>
          ) : notas.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400 gap-4">
              <MapPin className="w-14 h-14 opacity-30" />
              <p className="text-xl font-medium">Próximamente nuevas historias</p>
              <p className="text-sm">Vuelve pronto para conocer lo que Dios está haciendo en la ciudad.</p>
            </div>
          ) : (
            <>
              {/* ── Nota destacada ── */}
              {(() => {
                const featured = notas.find(n => n.featured) ?? notas[0]
                const rest     = notas.filter(n => n.id !== featured.id)
                const coverSrc = featured.coverPhoto || featured.fotos[0] || null
                return (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-10"
                    >
                      <Link
                        to={`/esperanza/${featured.id}`}
                        className="relative rounded-3xl text-white overflow-hidden cursor-pointer group block"
                        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
                      >
                        {/* Foto de fondo con overlay */}
                        {coverSrc && (
                          <div className="absolute inset-0">
                            <img
                              src={coverSrc}
                              alt=""
                              className="w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-500"
                            />
                          </div>
                        )}

                        <div className="relative p-8 md:p-10 md:flex items-center gap-8">
                          {/* Foto cuadrada */}
                          {coverSrc && (
                            <div className="flex-shrink-0 mb-6 md:mb-0">
                              <img
                                src={coverSrc}
                                alt={featured.titulo}
                                className="w-40 h-40 rounded-3xl object-cover shadow-2xl group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          )}

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <span className="badge bg-white/15 text-white/80 border border-white/20 mb-3 inline-flex items-center gap-1.5">
                              ✦ Nota destacada
                            </span>
                            {featured.categoria && (
                              <div className="mb-2">
                                <span
                                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                  style={{ background: `${featured.categoriaColor}30`, color: featured.categoriaColor, border: `1px solid ${featured.categoriaColor}40` }}
                                >
                                  {featured.categoria}
                                </span>
                              </div>
                            )}
                            <h2 className="font-serif text-3xl font-bold mb-2 group-hover:text-white/90 transition-colors leading-tight">
                              {featured.titulo}
                            </h2>
                            <div className="flex flex-wrap items-center gap-3 mt-1 mb-3">
                              {featured.fecha && (
                                <span className="text-white/50 text-xs flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />{featured.fecha}
                                </span>
                              )}
                              {featured.lugar && (
                                <span className="text-white/50 text-xs flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />{featured.lugar}
                                </span>
                              )}
                            </div>
                            <p className="text-white/60 text-sm mt-2 line-clamp-2 max-w-xl">{featured.descripcion}</p>
                          </div>

                          {/* Flecha */}
                          <div className="flex-shrink-0 hidden md:flex flex-col items-center gap-2">
                            <div className="w-14 h-14 bg-white/15 border border-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/25 transition-colors">
                              <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-0.5 transition-transform" />
                            </div>
                            <span className="text-white/50 text-xs">Leer nota</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>

                    {/* ── Resto de notas ── */}
                    {rest.length > 0 && (
                      <div className="grid md:grid-cols-2 gap-8">
                        {rest.map((nota, i) => (
                          <Reveal key={nota.id} delay={i * 0.08}>
                            <Link to={`/esperanza/${nota.id}`} className="group block bg-white rounded-3xl shadow-sm hover:shadow-md transition-all overflow-hidden">
                              <div className="h-56 overflow-hidden relative bg-gray-100">
                                {(nota.coverPhoto || nota.fotos[0]) ? (
                                  <img
                                    src={nota.coverPhoto || nota.fotos[0]}
                                    alt={nota.titulo}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-100">
                                    <span className="text-4xl opacity-30">🕊</span>
                                  </div>
                                )}
                                {nota.fotos.length > 1 && (
                                  <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                                    +{nota.fotos.length - 1} fotos
                                  </div>
                                )}
                              </div>
                              <div className="p-6">
                                <div className="flex items-center gap-3 mb-3 flex-wrap">
                                  {nota.categoria && (
                                    <span
                                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                      style={{ background: `${nota.categoriaColor}18`, color: nota.categoriaColor }}
                                    >
                                      {nota.categoria}
                                    </span>
                                  )}
                                  {nota.fecha && (
                                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                                      <Calendar className="w-3.5 h-3.5" />
                                      {nota.fecha}
                                    </div>
                                  )}
                                  {nota.lugar && (
                                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                                      <MapPin className="w-3.5 h-3.5" />
                                      {nota.lugar}
                                    </div>
                                  )}
                                </div>
                                <h3 className="font-serif text-xl font-bold text-primary-800 mb-2 leading-snug group-hover:text-primary-600 transition-colors">
                                  {nota.titulo}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{nota.descripcion}</p>
                                <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold transition-colors" style={{ color: nota.categoriaColor }}>
                                  Leer más <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                              </div>
                            </Link>
                          </Reveal>
                        ))}
                      </div>
                    )}
                  </>
                )
              })()}
            </>
          )}
        </div>
      </section>

    </div>
  )
}
