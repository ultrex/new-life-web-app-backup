import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Church, Music, Globe, BookOpen, Baby, Heart, Zap, Handshake } from 'lucide-react'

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

const ministerios = [
  {
    nombre: 'Ministerio de Alabanza',
    lider: 'Rodrigo Sánchez',
    descripcion: 'Encargado de guiar a la congregación en adoración a través de la música. El equipo de alabanza se prepara semanalmente para crear un ambiente de encuentro genuino con Dios en cada servicio.',
    fotolider: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80',
    icon: Music,
    color: '#35B8D8',
  },
  {
    nombre: 'Ministerio de Jóvenes Adultos',
    lider: 'Ana Torres',
    descripcion: 'Un espacio para jóvenes adultos donde encuentran a Dios, construyen amistades auténticas y descubren su propósito. Se reúnen semanalmente con estudio bíblico, dinámicas y actividades que impactan su generación.',
    fotolider: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    icon: Zap,
    color: '#3BAD8A',
  },
  {
    nombre: 'Ministerio de Jóvenes Adolescentes',
    lider: 'Ana Torres',
    descripcion: 'Un lugar seguro donde los adolescentes pueden crecer en su fe, formar amistades y descubrir quiénes son en Cristo. Con actividades, estudio de la Palabra y espacios de comunidad pensados para esta etapa de vida.',
    fotolider: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    icon: Zap,
    color: '#176A7F',
  },
  {
    nombre: 'Iglesia Infantil',
    lider: 'Patricia Ruiz',
    descripcion: 'Dedicado a enseñar a los más pequeños el amor de Dios de una manera divertida y significativa. Con clases diseñadas para cada etapa de desarrollo, los niños aprenden que son amados y llamados por Dios.',
    fotolider: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    icon: Baby,
    color: '#F59E0B',
  },
  {
    nombre: 'Ministerio de Misiones',
    lider: 'Miguel Ángel Flores',
    descripcion: 'Coordina los esfuerzos misioneros locales e internacionales de la iglesia. A través de viajes, apoyo económico y oración, este ministerio lleva el evangelio a comunidades que aún no han escuchado de Cristo.',
    fotolider: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
    icon: Globe,
    color: '#8B5CF6',
  },
  {
    nombre: 'Ministerio de Mujeres',
    lider: 'María García',
    descripcion: 'Un espacio de comunidad, crecimiento y apoyo para las mujeres de la iglesia. A través de grupos de estudio, retiros y proyectos de servicio, las mujeres se fortalecen mutuamente en su fe y vida cotidiana.',
    fotolider: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1607748851687-ba9a10438621?w=800&q=80',
    icon: Heart,
    color: '#EC4899',
  },
  {
    nombre: 'Ministerio de Discipulado',
    lider: 'Roberto Castillo',
    descripcion: 'Enfocado en la formación espiritual profunda de cada miembro. A través de grupos pequeños y programas estructurados, este ministerio acompaña a cada persona a crecer en su conocimiento de Dios y su carácter cristiano.',
    fotolider: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
    icon: BookOpen,
    color: '#0EA5E9',
  },
  {
    nombre: 'Ministerio de Ujieres',
    lider: 'José Luis Moreno',
    descripcion: 'El equipo de ujieres es el primer rostro de bienvenida en cada servicio. Con vocación de servicio y amor a la iglesia, reciben a cada persona, orientan a los visitantes y apoyan en el orden y la hospitalidad de cada reunión.',
    fotolider: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face',
    fotoministerio: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    icon: Handshake,
    color: '#F59E0B',
  },
  {
    nombre: 'Esperanza para la Ciudad',
    lider: 'Equipo Pastoral',
    descripcion: 'Una iniciativa que extiende el amor de Cristo a los sectores más vulnerables de nuestra ciudad. A través de atención social, ayuda alimentaria y acompañamiento espiritual, buscamos ser luz y esperanza para quienes más lo necesitan.',
    fotolider: null,
    fotoministerio: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
    icon: Handshake,
    color: '#E5704A',
    link: '/esperanza',
  },
]

export default function MinisteriosPage() {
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
              Sirviendo juntos
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Nuestros<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ministerios.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Cada ministerio es una oportunidad de servir, crecer y hacer la diferencia en la vida de otros.
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F0F9FA"/>
          </svg>
        </div>
      </section>

      {/* ══ MINISTERIOS GRID ══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ministerios.map((min, i) => {
              const Card = min.link ? Link : 'div'
              return (
                <Reveal key={min.nombre} delay={i * 0.07}>
                  <Card {...(min.link ? { to: min.link } : {})} className="bg-white rounded-3xl shadow-sm hover:shadow-md transition-all overflow-hidden h-full flex flex-col block">
                    {/* Foto del ministerio */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={min.fotoministerio}
                        alt={min.nombre}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(to top, ${min.color}CC 0%, transparent 60%)` }}
                      />
                      <div
                        className="absolute bottom-3 left-4 flex items-center gap-2"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}
                        >
                          <min.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white text-xs font-semibold drop-shadow">{min.nombre}</span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight mb-1">{min.nombre}</h3>
                      {/* Descripción */}
                      <p className="text-gray-500 text-sm leading-relaxed flex-1">{min.descripcion}</p>

                      {/* Líder foto + nombre */}
                      <div className="mt-5 pt-5 border-t border-gray-50 flex items-center gap-3">
                        {min.fotolider ? (
                          <img
                            src={min.fotolider}
                            alt={min.lider}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                            style={{ background: `linear-gradient(135deg, ${min.color}, ${min.color}80)` }}
                          >
                            {min.lider.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-700">{min.lider}</p>
                          <p className="text-xs text-gray-400">Líder del ministerio</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══ UNIRTE CTA ════════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 50%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-10" />
        <Reveal className="relative max-w-2xl mx-auto px-4">
          <img src="/logo.jpg" alt="Nueva Vida" className="w-16 h-16 rounded-2xl mx-auto mb-6 shadow-xl object-cover opacity-90" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            ¿Quieres servir?
          </h2>
          <p className="text-white/65 text-lg mb-8">
            Cada persona tiene un don que Dios puede usar. Hay un lugar para ti en alguno de nuestros ministerios.
          </p>
          <a
            href="mailto:contacto@iglesianuevavidamx.org"
            className="btn-gold"
          >
            Quiero servir
          </a>
        </Reveal>
      </section>

    </div>
  )
}
