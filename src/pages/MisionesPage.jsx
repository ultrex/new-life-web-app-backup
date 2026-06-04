import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Globe, Church, MapPin } from 'lucide-react'
import { fetchMisioneros } from '../api/misiones'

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

function ApoyamosCard({ m }) {
  return (
    <Link
      to={`/misiones/${m.id}`}
      className="bg-white border-l-4 border-gray-100 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer block"
      style={{ borderLeftColor: m.color }}
    >
      <div className="flex flex-col md:flex-row">
        <div
          className="flex-shrink-0 flex items-center justify-center w-full md:w-64 min-h-[220px]"
          style={{ background: `linear-gradient(160deg, ${m.color}25, ${m.color}0a)` }}
        >
          {m.foto ? (
            <img src={m.foto} alt={m.nombre} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3 text-white text-3xl font-bold font-serif"
                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}80)` }}
              >
                {m.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <p className="text-3xl">{m.bandera}</p>
            </div>
          )}
        </div>
        <div className="flex-1 p-7 md:p-9">
          <h2 className="font-serif text-2xl font-bold text-primary-800">{m.nombre}</h2>
          <div className="flex items-center gap-2 mt-1 mb-3">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-sm text-gray-500">{m.pais} {m.bandera}</span>
            <span className="text-gray-300">·</span>
            <span className="text-sm text-gray-500">Desde {m.inicio}</span>
          </div>
          <div className="w-10 h-[2px] rounded-full mb-3" style={{ background: m.color }} />
          <p className="text-sm text-gray-500 mb-2">
            <span className="font-medium text-gray-700">{m.organizacion}</span>
            <span className="text-gray-300 mx-2">·</span>
            {m.ministerio}
          </p>
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{m.bio}</p>
        </div>
      </div>
    </Link>
  )
}

function AliadoCard({ m }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      <div
        className="flex items-center justify-center min-h-[140px]"
        style={{ background: `linear-gradient(160deg, ${m.color}20, ${m.color}08)` }}
      >
        {m.foto ? (
          <img src={m.foto} alt={m.nombre} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center py-5">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 text-white text-xl font-bold font-serif"
              style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}80)` }}
            >
              {m.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <p className="text-2xl">{m.bandera}</p>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-primary-800">{m.nombre}</h3>
        <div className="flex items-center gap-1.5 mt-1 mb-2">
          <MapPin className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-500">{m.pais} · Desde {m.inicio}</span>
        </div>
        <div className="w-8 h-[2px] rounded-full mb-2" style={{ background: m.color }} />
        <p className="text-xs text-gray-500 mb-1">
          <span className="font-medium text-gray-700">{m.organizacion}</span>
        </p>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{m.ministerio}</p>
      </div>
    </div>
  )
}

export default function MisionesPage() {
  const [misioneros, setMisioneros] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMisioneros()
      .then(setMisioneros)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const aliados = misioneros.filter(m => m.tipo === 'aliado')
  const apoyamos = misioneros.filter(m => m.tipo === 'apoyamos')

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
              <Globe className="w-3.5 h-3.5" />
              Impacto global
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Nuestros<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                misioneros.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Personas que han dejado la comodidad para llevar el evangelio a los confines de la tierra. Los apoyamos, los acompañamos y oramos por ellos.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F0F9FA"/>
          </svg>
        </div>
      </section>

      {loading && (
        <div className="flex items-center justify-center py-24">
          <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      )}

      {/* ══ MISIONEROS QUE APOYAMOS + ALIADOS ═══════════════════════════════ */}
      {!loading && (
        <>
          <section className="py-16" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-8">
                <p className="section-subtitle">Apoyo y oración</p>
                <h2 className="section-title text-3xl">Misioneros que Apoyamos</h2>
                <p className="text-gray-500 mt-2 max-w-xl">
                  Misioneros a quienes respaldamos con oración y recursos como parte de nuestro compromiso con las misiones globales.
                </p>
              </Reveal>
              <div className="space-y-6">
                {apoyamos.map((m, i) => (
                  <Reveal key={m.id} delay={i * 0.08}>
                    <ApoyamosCard m={m} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {aliados.length > 0 && (
            <section className="py-16" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, #e8f7f2 100%)' }}>
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <Reveal className="mb-8">
                  <p className="section-subtitle">Alianza estratégica</p>
                  <h2 className="section-title text-3xl">Misioneros Aliados</h2>
                  <p className="text-gray-500 mt-2 max-w-xl">
                    Misioneros con quienes tenemos una relación estratégica y un compromiso profundo de apoyo, oración y coparticipación.
                  </p>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {aliados.map((m, i) => (
                    <Reveal key={m.id} delay={i * 0.08}>
                      <AliadoCard m={m} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* ══ CTA ════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <Church className="w-10 h-10 mx-auto mb-4 opacity-60" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            ¿Sientes el llamado?
          </h2>
          <p className="text-white/65 text-lg mb-8">
            Si Dios está moviendo tu corazón hacia las misiones, queremos acompañarte en ese proceso.
          </p>
          <a href="mailto:contacto@iglesianuevavidamx.org" className="btn-gold">
            Hablar con el equipo pastoral
          </a>
        </Reveal>
      </section>

    </div>
  )
}
