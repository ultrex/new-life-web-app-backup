import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Users, ChevronRight, Church } from 'lucide-react'
import { celulas } from '../data/celulasData'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function CelulasPage() {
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
              <Church className="w-3.5 h-3.5" />
              Comunidad en tu vecindario
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Nuestras<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                células.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Pequeñas comunidades que se reúnen cada semana para estudiar la Palabra, orar y hacer vida juntos.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      {/* ══ GRID DE CÉLULAS ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {celulas.map((celula, i) => (
              <Reveal key={celula.id} delay={i * 0.08}>
                <Link
                  to={`/celulas/${celula.id}`}
                  className="group block bg-white rounded-3xl shadow-sm hover:shadow-lg transition-all overflow-hidden"
                >
                  {/* Foto */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={celula.foto}
                      alt={celula.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(10,51,66,0.85) 0%, transparent 60%)' }}
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <h3 className="font-serif text-xl font-bold text-white leading-tight">{celula.nombre}</h3>
                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full text-white flex-shrink-0 ml-2"
                        style={{ background: celula.color }}
                      >
                        {celula.zona}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{celula.descripcion}</p>

                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" style={{ color: celula.color }} />
                        {celula.dia} · {celula.hora}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" style={{ color: celula.color }} />
                        {celula.direccion}
                      </span>
                    </div>

                    {/* Líder */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={celula.fotoLider}
                          alt={celula.lider}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-gray-700">{celula.lider}</p>
                          <p className="text-xs text-gray-400">Líder de célula</p>
                        </div>
                      </div>
                      <span
                        className="flex items-center gap-1 text-xs font-semibold transition-colors"
                        style={{ color: celula.color }}
                      >
                        Ver detalles
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <Users className="w-12 h-12 mx-auto mb-4 opacity-60" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            ¿No encuentras una cerca de ti?
          </h2>
          <p className="text-white/65 text-lg mb-8">
            Escríbenos y te ayudamos a encontrar o incluso a iniciar una célula en tu zona.
          </p>
          <a href="mailto:contacto@iglesianuevavidamx.org" className="btn-gold">
            Quiero unirme
          </a>
        </Reveal>
      </section>

    </div>
  )
}
