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
    descripcion: 'Con más de 25 años de ministerio, el Pastor Juan ha dedicado su vida a ver vidas transformadas por el evangelio de Cristo. Su pasión por la Palabra de Dios y su amor genuino por las personas han sido el motor de crecimiento de Centro Cristiano Nueva Vida. Antes de su llamado al ministerio a tiempo completo, estudió teología en el Seminario Bíblico Nacional y completó una maestría en liderazgo cristiano. Es esposo, padre de tres hijos y abuelo de dos nietos.',
    frase: '"No vine a ser servido, sino a servir. Ese es el corazón del evangelio."',
    foto: 'https://scontent.fgdl5-2.fna.fbcdn.net/v/t51.82787-15/527568053_18095305285716299_3874986060576826272_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeH-y-bMNhMv9Z_LtGb07p-tIf_NhYxv78Uh_82FjG_vxZHTUwJLDJZZzQ42a95Zouc&_nc_ohc=22EIEiAidOEQ7kNvwF8pvzh&_nc_oc=AdqxLAyNQMlMFPNhP9Nlt-R26qZJqGF5r-2xwJfsNtMIqKshPY19yrqUoJ2dDxopjamV17BnFXuJiX0ZbL5XhEea&_nc_zt=23&_nc_ht=scontent.fgdl5-2.fna&_nc_gid=lpYDQ2VyNz8KEhB8NvYcWg&_nc_ss=7a32e&oh=00_Afwbb_doLKvxsgpUYbkTvKErrjTuEOaSl_SusHZPtJtifA&oe=69CE724A',
    color: '#35B8D8',
  },
  {
    nombre: 'Pastor Carlos Méndez',
    rol: 'Pastor Asociado',
    descripcion: 'El Pastor Carlos se unió al equipo pastoral hace 12 años tras sentir el llamado de Dios a servir a la comunidad de Nueva Vida. Su ministerio se enfoca especialmente en el discipulado de jóvenes y familias, acompañando a cada persona en su caminar de fe. Es graduado del Instituto Bíblico y ha realizado viajes misioneros a más de 5 países. Su esposa María colabora activamente en el ministerio de mujeres de la iglesia.',
    frase: '"Hacer discípulos no es un programa, es un estilo de vida."',
    foto: 'https://scontent.fgdl5-2.fna.fbcdn.net/v/t51.82787-15/527243391_18095305141716299_7984493122972783498_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGKnaMqCkLlhcU-KcTjqIuHtOQHYlFdwI605AdiUV3AjoSdReeK9ygOEOzxLifzKDE&_nc_ohc=lvMR-BJRTGsQ7kNvwFzv1g8&_nc_oc=Adr8l2n60_-ZJZ2IqaRmuST4I_EXzc9jU2URh6eTUxfgAIHS4Qb5gAY52hvg_DEGO5y-QE5MhHe9lTS_Ye5B3m_q&_nc_zt=23&_nc_ht=scontent.fgdl5-2.fna&_nc_gid=UHRMdJtj1ZQoY0G-Nl4V8A&_nc_ss=7a32e&oh=00_AfzkJ2TcgIv5NcywAGSzSBAgCnelqzHieCXX9mke9E35Ww&oe=69CE73A1',
    color: '#3BAD8A',
  },
]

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
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {pastores.map((pastor, i) => {
            const isLeft = i % 2 === 0
            return (
              <Reveal key={pastor.nombre} delay={i * 0.1}>
                <div className={`flex flex-col md:flex-row gap-10 items-start ${isLeft ? '' : 'md:flex-row-reverse'}`}>

                  {/* Foto */}
                  <div className="flex-shrink-0 w-full md:w-64 self-stretch">
                    {pastor.foto ? (
                      <img
                        src={pastor.foto}
                        alt={pastor.nombre}
                        className="w-full h-full rounded-3xl object-cover shadow-xl"
                        style={{ minHeight: '280px' }}
                      />
                    ) : (
                      <div
                        className="w-full h-full rounded-3xl flex items-center justify-center shadow-xl"
                        style={{ minHeight: '280px', background: `linear-gradient(135deg, ${pastor.color}30, ${pastor.color}10)`, border: `2px dashed ${pastor.color}50` }}
                      >
                        <div className="text-center">
                          <div
                            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-2 text-white text-2xl font-bold font-serif"
                            style={{ background: `linear-gradient(135deg, ${pastor.color}, ${i === 0 ? '#3BAD8A' : '#35B8D8'})` }}
                          >
                            {pastor.nombre.split(' ').filter((_, idx) => idx === 1 || idx === 2).map(n => n[0]).join('')}
                          </div>
                          <p className="text-xs" style={{ color: `${pastor.color}80` }}>Foto próximamente</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h2 className="font-serif text-3xl font-bold text-primary-800 mb-5">{pastor.nombre}</h2>

                    <p className="text-gray-600 leading-relaxed mb-6">{pastor.descripcion}</p>

                    {/* Frase */}
                    <div
                      className="rounded-2xl p-5 relative"
                      style={{ background: `${pastor.color}10`, borderLeft: `4px solid ${pastor.color}` }}
                    >
                      <Quote className="w-5 h-5 mb-2 opacity-40" style={{ color: pastor.color }} />
                      <p className="font-serif italic text-primary-800 text-lg leading-relaxed">{pastor.frase}</p>
                    </div>

                    <a
                      href="mailto:contacto@iglesianuevavidamx.org"
                      className="inline-flex items-center gap-2 mt-5 text-sm font-medium transition-colors hover:underline"
                      style={{ color: pastor.color }}
                    >
                      <Mail className="w-4 h-4" />
                      Escribirle un mensaje
                    </a>
                  </div>

                </div>
              </Reveal>
            )
          })}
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
