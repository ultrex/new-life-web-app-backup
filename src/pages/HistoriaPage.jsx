import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Church } from 'lucide-react'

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

const historia = [
  {
    year: '1986',
    title: 'El inicio en la carpa',
    description: 'La iglesia fue fundada con 12 familias llenas de fe y visión. Desde una pequeña sala, comenzó a crecer lo que hoy es Centro Cristiano Nueva Vida. Esos primeros encuentros estaban marcados por la oración, el estudio de la Palabra y un profundo anhelo de ver a Dios moverse en la ciudad.',
    photos: [
      '/history/1986/1.jpeg',
      '/history/1986/2.jpeg',
      '/history/1986/3.jpeg',
    ],
  },
  {
    year: '1986',
    title: 'El inicio en la carpa',
    description: 'Después de años de crecimiento, la congregación construyó su primer templo propio con sus propias manos y recursos. Fue un testimonio poderoso de la fidelidad de Dios y el sacrificio de una comunidad comprometida.',
    photos: [
      '/history/1986/4.jpeg',
      '/history/1986/5.jpeg',
    ],
  },
  {
    year: '1986',
    title: 'El inicio en la carpa',
    description: 'Se inauguró el ministerio de misiones internacionales, llevando el evangelio más allá de las fronteras. Equipos de la iglesia comenzaron a viajar a diferentes países para servir y proclamar la esperanza de Cristo.',
    photos: [
      '/history/1986/6.jpeg',
      '/history/1986/7.jpeg',
    ],
  },
  {
    year: '1986',
    title: 'Primera piedra de la iglesia',
    description: 'Nació la escuela de música y el programa formal de discipulado, formando líderes que hoy sirven en diferentes ministerios dentro y fuera de la iglesia. Una inversión en la próxima generación.',
    photos: [
      '/history/1986_2/1.jpeg',
      '/history/1986_2/2.jpeg',
      '/history/1986_2/3.jpeg',
    ],
  },
  {
    year: '1986',
    title: 'Primera piedra de la iglesia',
    description: 'Con la visión de alcanzar más comunidades, se plantó una iglesia hija en la zona norte de la ciudad. Este paso de fe marcó el inicio de una nueva etapa de expansión y multiplicación.',
    photos: [
      '/history/1986_2/4.jpeg',
      '/history/1986_2/5.jpeg',
    ],
  },
  {
    year: '1987',
    title: 'Empezó la construcción',
    description: 'Hoy, Centro Cristiano Nueva Vida celebra una historia fiel. Lo que comenzó con 12 familias se ha convertido en una comunidad de más de 800 familias, con alcance en 3 países y un corazón que sigue ardiendo por ver vidas transformadas.',
    photos: [
      '/history/1987/1.jpeg',
      '/history/1987/2.jpeg',
    ],
  },
  {
    year: '1988-1996',
    dot: '88',
    title: 'Se terminó la construcción',
    description: 'Después de años de esfuerzo y sacrificio, la congregación vio terminada la construcción de su templo. Un logro que representó la fidelidad de Dios y el trabajo unido de toda la comunidad.',
    photos: [
      '/history/1988-1996/1.jpeg',
      '/history/1988-1996/2.jpeg',
    ],
  },
  {
    year: '1988-1996',
    dot: '90',
    title: 'Primeros cultos en la Iglesia',
    description: 'Con las puertas del nuevo templo abiertas, comenzaron los primeros cultos en el recinto propio. Cada reunión era una celebración del camino recorrido y una declaración de fe hacia el futuro.',
    photos: [
      '/history/1988-1996/3.jpeg',
      '/history/1988-1996/4.jpeg',
    ],
  },
  {
    year: '1988-1996',
    dot: '96',
    title: 'Primeros cultos en la Iglesia',
    description: 'La comunidad creció en unidad y propósito durante estos años, formando los cimientos de lo que hoy es Centro Cristiano Nueva Vida. Cada rostro, una historia de transformación.',
    photos: [
      '/history/1988-1996/5.jpeg',
      '/history/1988-1996/6.jpeg',
      '/history/1988-1996/7.jpeg',
    ],
  },
]

export default function HistoriaPage() {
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
              Nuestra historia
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Nuestra<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                historia.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Un recorrido por los momentos que marcaron el camino de una iglesia fiel a Dios y a su llamado.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ══ TIMELINE ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Línea central en desktop */}
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-accent-200 to-primary-200 -translate-x-1/2" />

            <div className="space-y-16 md:space-y-20">
              {historia.map((item, i) => {
                const isLeft = i % 2 === 0
                const color = i % 2 === 0 ? '#35B8D8' : '#3BAD8A'

                return (
                  <Reveal key={item.year} delay={i * 0.1}>
                    <div className={`flex flex-col md:flex-row items-center gap-8 ${isLeft ? '' : 'md:flex-row-reverse'}`}>

                      {/* Contenido */}
                      <div className="md:w-[calc(50%-2rem)] w-full">
                        <div className={`bg-gray-50 rounded-3xl p-7 shadow-sm hover:shadow-md transition-all ${isLeft ? 'md:text-right' : ''}`}>
                          <span
                            className="inline-block text-xs font-bold uppercase tracking-widest mb-2 px-3 py-1 rounded-full"
                            style={{ background: `${color}18`, color }}
                          >
                            {item.year}
                          </span>
                          <h3 className="font-serif text-xl font-bold text-primary-800 mb-3">{item.title}</h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                        </div>
                      </div>

                      {/* Dot central */}
                      <div className="hidden md:flex flex-shrink-0 w-14 h-14 rounded-full border-4 border-white shadow-lg items-center justify-center z-10"
                        style={{ background: `linear-gradient(135deg, ${color}, ${i % 2 === 0 ? '#3BAD8A' : '#35B8D8'})` }}>
                        <span className="text-white text-xs font-bold">{item.dot ?? item.year.slice(2)}</span>
                      </div>

                      {/* Foto / placeholder */}
                      <div className="md:w-[calc(50%-2rem)] w-full">
                        {item.photos.length > 0 ? (
                          <div className="flex flex-col gap-3">
                            {item.photos.map((photo, pi) => (
                              <div key={pi} className="rounded-2xl overflow-hidden aspect-video shadow-sm">
                                <img
                                  src={photo}
                                  alt={`${item.year} - ${pi + 1}`}
                                  className="w-full h-full object-cover"
                                  style={photo.includes('1986_2/3') ? { objectPosition: 'center 30%' } : photo.includes('1988-1996/4') ? { objectPosition: 'center 15%' } : undefined}
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div
                            className="rounded-2xl h-44 flex items-center justify-center border-2 border-dashed"
                            style={{ borderColor: `${color}40`, background: `${color}08` }}
                          >
                            <p className="text-sm font-medium" style={{ color: `${color}80` }}>Foto próximamente</p>
                          </div>
                        )}
                      </div>

                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA FINAL ════════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <img src="/logo.jpg" alt="Nueva Vida" className="w-16 h-16 rounded-2xl mx-auto mb-6 shadow-xl object-cover opacity-90" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Sé parte de la historia
          </h2>
          <p className="text-white/65 text-lg mb-8">
            La historia de Nueva Vida continúa escribiéndose, y hay un capítulo para ti.
          </p>
          <a
            href="mailto:contacto@iglesianuevavidamx.org"
            className="btn-gold"
          >
            Contáctanos
          </a>
        </Reveal>
      </section>

    </div>
  )
}
