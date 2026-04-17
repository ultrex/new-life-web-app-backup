import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Church, Mail, Quote } from 'lucide-react'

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

const pastores = [
  {
    nombre: 'Pastor Juan García',
    rol: 'Pastor Principal',
    anios: 30,
    descripcion: 'Con más de 25 años de ministerio, el Pastor Juan ha dedicado su vida a ver vidas transformadas por el evangelio de Cristo. Su pasión por la Palabra de Dios y su amor genuino por las personas han sido el motor de crecimiento de Centro Cristiano Nueva Vida. Antes de su llamado al ministerio a tiempo completo, estudió teología en el Seminario Bíblico Nacional y completó una maestría en liderazgo cristiano. Es esposo, padre de tres hijos y abuelo de dos nietos.',
    frase: '"No vine a ser servido, sino a servir. Ese es el corazón del evangelio."',
    foto: '/pastor1.jpg',
    color: '#35B8D8',
  },
  {
    nombre: 'Pastor Carlos Méndez',
    rol: 'Pastor Asociado',
    anios: 30,
    descripcion: 'El Pastor Carlos se unió al equipo pastoral hace 12 años tras sentir el llamado de Dios a servir a la comunidad de Nueva Vida. Su ministerio se enfoca especialmente en el discipulado de jóvenes y familias, acompañando a cada persona en su caminar de fe. Es graduado del Instituto Bíblico y ha realizado viajes misioneros a más de 5 países. Su esposa María colabora activamente en el ministerio de mujeres de la iglesia.',
    frase: '"Hacer discípulos no es un programa, es un estilo de vida."',
    foto: '/pastor2.jpg',
    color: '#3BAD8A',
  },
]

const emerita = {
  nombre: 'Pastora Ana Flores',
  rol: 'Pastora Emérita',
  anios: 30,
  descripcion: 'La Pastora Ana fue una de las pilares fundacionales de Centro Cristiano Nueva Vida. Durante décadas de ministerio fiel, sirvió con dedicación y amor a cientos de familias, dejando una huella imborrable en la congregación. Hoy, en su retiro, sigue siendo un ejemplo vivo de fe, perseverancia y gracia para toda la comunidad.',
  frase: '"La fidelidad a Dios no se mide en años, sino en la entrega de cada día."',
  foto: null,
  color: '#9B8A7A',
}

export default function PastoresPage() {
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
              Liderazgo
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Nuestros<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                pastores.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Personas llamadas por Dios para guiar, servir y caminar junto a la comunidad de Nueva Vida.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ══ PASTORES ══════════════════════════════════════════════════════ */}
      <section className="py-24" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f4f8fa 100%)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Encabezado de sección */}
          <Reveal className="text-center mb-14">
            <p className="section-subtitle">Equipo Pastoral</p>
            <h2 className="section-title text-4xl">Liderazgo con propósito</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">
              Siervos llamados por Dios, comprometidos con guiar a la comunidad con integridad, amor y visión.
            </p>
          </Reveal>

          {/* Grid de pastores al mismo nivel */}
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {pastores.map((pastor, i) => (
              <Reveal key={pastor.nombre} delay={i * 0.12}>
                <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">

                  {/* Contenedor de foto — fondo claro, borde elegante */}
                  <div className="w-full flex-shrink-0 bg-white flex items-center justify-center p-5" style={{ height: '420px' }}>
                    {pastor.foto ? (
                      <div
                        className="w-full h-full rounded-2xl overflow-hidden"
                        style={{
                          padding: '3px',
                          background: `linear-gradient(145deg, ${pastor.color}, ${i === 0 ? '#3BAD8A' : '#35B8D8'} 50%, ${pastor.color}70)`,
                          boxShadow: `0 6px 28px ${pastor.color}30`,
                        }}
                      >
                        <div className="w-full h-full rounded-[13px] overflow-hidden">
                          <img
                            src={pastor.foto}
                            alt={pastor.nombre}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>
                    ) : (
                      <div
                        className="w-full h-full rounded-2xl flex items-center justify-center"
                        style={{
                          padding: '3px',
                          background: `linear-gradient(145deg, ${pastor.color}, ${i === 0 ? '#3BAD8A' : '#35B8D8'} 50%, ${pastor.color}70)`,
                          boxShadow: `0 6px 28px ${pastor.color}30`,
                        }}
                      >
                        <div className="w-full h-full rounded-[13px] bg-gray-50 flex items-center justify-center">
                          <div className="text-center">
                            <div
                              className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3 text-white text-3xl font-bold font-serif"
                              style={{ background: `linear-gradient(135deg, ${pastor.color}, ${i === 0 ? '#3BAD8A' : '#35B8D8'})` }}
                            >
                              {pastor.nombre.split(' ').filter((_, idx) => idx === 1 || idx === 2).map(n => n[0]).join('')}
                            </div>
                            <p className="text-xs text-gray-400">Foto próximamente</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex flex-col flex-1 p-7">
                    {/* Nombre */}
                    <h2 className="font-serif text-2xl font-bold text-primary-800 leading-tight mb-2">{pastor.nombre}</h2>
                    {/* Años de ministerio */}
                    <p
                      className="text-[11px] font-semibold tracking-wide mb-3"
                      style={{ color: pastor.color }}
                    >
                      {pastor.anios} años de ministerio
                    </p>
                    {/* Línea divisora de acento */}
                    <div className="w-10 h-[2px] mb-4 rounded-full" style={{ background: pastor.color }} />

                    <p className="text-gray-500 leading-relaxed text-sm mb-6">{pastor.descripcion}</p>

                    {/* Frase */}
                    <div
                      className="rounded-xl p-4 mt-auto"
                      style={{ background: `${pastor.color}08`, borderLeft: `3px solid ${pastor.color}` }}
                    >
                      <Quote className="w-4 h-4 mb-1.5 opacity-30" style={{ color: pastor.color }} />
                      <p className="font-serif italic text-primary-700 text-sm leading-relaxed">{pastor.frase}</p>
                    </div>

                    <a
                      href="mailto:contacto@iglesianuevavidamx.org"
                      className="inline-flex items-center gap-2 mt-5 text-xs font-semibold tracking-wide uppercase transition-colors hover:underline"
                      style={{ color: pastor.color }}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Escribirle un mensaje
                    </a>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>

          {/* ══ PASTORA EMÉRITA ══════════════════════════════════════════ */}
          <Reveal delay={0.15} className="mt-10">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-md">
              <div className="flex flex-col md:flex-row items-stretch">

                {/* Contenedor formal de foto */}
                <div
                  className="w-full md:w-64 flex-shrink-0 relative overflow-hidden min-h-[220px]"
                  style={{ background: 'linear-gradient(180deg, #1C1410 0%, #2A1E16 100%)' }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px] z-10"
                    style={{ background: `linear-gradient(90deg, ${emerita.color}, ${emerita.color}40)` }}
                  />
                  {emerita.foto ? (
                    <img
                      src={emerita.foto}
                      alt={emerita.nombre}
                      className="w-full h-full object-contain object-bottom"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div
                          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-2 text-white text-2xl font-bold font-serif"
                          style={{ background: `linear-gradient(135deg, ${emerita.color}, #6B5744)` }}
                        >
                          {emerita.nombre.split(' ').filter((_, idx) => idx === 1 || idx === 2).map(n => n[0]).join('')}
                        </div>
                        <p className="text-xs text-white/30">Foto próximamente</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 p-7 md:p-8">
                  <div className="flex flex-wrap items-start gap-3 mb-1">
                    <h2 className="font-serif text-2xl font-bold text-primary-800">{emerita.nombre}</h2>
                    <div className="flex gap-2 flex-wrap pt-0.5">
                      <span
                        className="text-[11px] font-semibold px-3 py-1.5 rounded-full tracking-wide"
                        style={{ background: `${emerita.color}12`, color: emerita.color, border: `1px solid ${emerita.color}30` }}
                      >
                        {emerita.anios} años de ministerio
                      </span>
                      <span className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-400 tracking-wide">
                        Emérita · Retirada
                      </span>
                    </div>
                  </div>
                  <div className="w-10 h-[2px] mb-4 rounded-full" style={{ background: emerita.color }} />

                  <p className="text-gray-500 leading-relaxed text-sm mb-5">{emerita.descripcion}</p>

                  <div
                    className="rounded-xl p-4"
                    style={{ background: `${emerita.color}08`, borderLeft: `3px solid ${emerita.color}` }}
                  >
                    <Quote className="w-4 h-4 mb-1.5 opacity-30" style={{ color: emerita.color }} />
                    <p className="font-serif italic text-primary-700 text-sm leading-relaxed">{emerita.frase}</p>
                  </div>
                </div>

              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            ¿Quieres conocernos?
          </h2>
          <p className="text-white/65 text-lg mb-8">
            Nuestros pastores estarán encantados de reunirse contigo y escucharte.
          </p>
          <a
            href="mailto:contacto@iglesianuevavidamx.org"
            className="btn-gold"
          >
            Solicitar una reunión
          </a>
        </Reveal>
      </section>

    </div>
  )
}
