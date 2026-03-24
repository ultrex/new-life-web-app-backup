import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Heart, BookOpen, Globe, Users, Zap, Shield,
  ChevronDown, Star, Flame, HandHeart, Church, Leaf,
} from 'lucide-react'

// ── Animación reutilizable ──────────────────────────────────────────────────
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

// ── Datos ───────────────────────────────────────────────────────────────────
const beliefs = [
  {
    icon: BookOpen,
    title: 'La Biblia',
    body: 'Creemos que la Biblia es la Palabra inspirada e infalible de Dios, autoridad suprema en fe y conducta.',
  },
  {
    icon: Star,
    title: 'La Trinidad',
    body: 'Creemos en un solo Dios eterno que se revela en tres personas: Padre, Hijo y Espíritu Santo.',
  },
  {
    icon: Heart,
    title: 'La Salvación',
    body: 'Creemos que la salvación es por gracia mediante la fe en Jesucristo, no por obras humanas.',
  },
  {
    icon: Flame,
    title: 'El Espíritu Santo',
    body: 'Creemos en el Espíritu Santo que mora en cada creyente, guiando, consolando y capacitando para el servicio.',
  },
  {
    icon: Users,
    title: 'La Iglesia',
    body: 'Creemos que la iglesia es el cuerpo de Cristo, llamada a discipular naciones y glorificar a Dios.',
  },
  {
    icon: Shield,
    title: 'La Segunda Venida',
    body: 'Creemos en el regreso visible y glorioso de Jesucristo y en la resurrección de los muertos.',
  },
]

const pillars = [
  {
    icon: HandHeart,
    title: 'Amar a Dios',
    body: 'Todo lo que hacemos nace del amor y la adoración a Dios, el centro de nuestra vida y comunidad.',
    color: '#35B8D8',
  },
  {
    icon: Globe,
    title: 'Alcanzar al mundo',
    body: 'Llevamos el evangelio más allá de nuestras paredes, local y globalmente, con urgencia y compasión.',
    color: '#37B2B1',
  },
  {
    icon: Zap,
    title: 'Transformar vidas',
    body: 'Creemos en la transformación radical que solo Cristo produce: familias, comunidades y naciones renovadas.',
    color: '#3BAD8A',
  },
  {
    icon: Leaf,
    title: 'Hacer discípulos',
    body: 'No buscamos asistentes sino discípulos: personas que vivan, piensen y amen como Jesús.',
    color: '#2E9172',
  },
]

const milestones = [
  { year: '1984', event: 'Fundación de la iglesia con 12 familias' },
  { year: '1992', event: 'Primer templo propio construido por la congregación' },
  { year: '2003', event: 'Inicio del ministerio de misiones internacionales' },
  { year: '2010', event: 'Apertura de la escuela de música y discipulado' },
  { year: '2018', event: 'Planta de iglesia en zona norte de la ciudad' },
  { year: '2026', event: '42 años proclamando esperanza en Nueva Vida' },
]

// ── Página ──────────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-28 pb-32 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />

        {/* Blob decorativo */}
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }} />

        {/* Logo flotante */}
        <div className="absolute right-10 top-24 hidden lg:block opacity-10">
          <img src="/logo.jpg" alt="" className="w-64 h-64 rounded-3xl object-cover" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 badge bg-white/10 border border-white/20 text-white/70 mb-6 px-4 py-2">
              <Church className="w-3.5 h-3.5" />
              42 años de historia
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Una iglesia,<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                una familia.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Somos una comunidad evangélica comprometida con el evangelio, el discipulado y la transformación de nuestra ciudad y el mundo.
            </p>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            className="mt-12 flex items-center gap-3 text-white/40 text-sm"
          >
            <ChevronDown className="w-4 h-4 animate-bounce" />
            Conoce nuestra historia
          </motion.div>
        </div>

        {/* Wave bottom */}
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#F0F9FA"/>
          </svg>
        </div>
      </section>

      {/* ══ QUIÉNES SOMOS ════════════════════════════════════════════════ */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Texto */}
            <div>
              <Reveal>
                <p className="section-subtitle">Quiénes Somos</p>
                <h2 className="section-title text-4xl leading-tight">
                  Más que una iglesia,<br />somos comunidad
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-gray-600 leading-relaxed mt-4">
                  Centro Cristiano Nueva Vida es una iglesia fundamentada en las enseñanzas de Jesús y un lugar de esperanza para todos, somos una comunidad donde todos son bienvenidos para crecer espiritualmente y adorar a Dios.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-gray-600 leading-relaxed mt-4">
                  No tememos hacer ni responder preguntas difíciles ni reconocer cuando no tenemos todas las respuestas. Caminamos juntos en la fe, aprendiendo y creciendo en el conocimiento de Dios. Creemos firmemente en demostrar el amor de Dios de manera práctica, cercana y sincera hacia cada persona.
                </p>
              </Reveal>

              {/* Stats */}
              <Reveal delay={0.2}>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { num: '42', label: 'Años de historia' },
                    { num: '800+', label: 'Familias' },
                    { num: '3', label: 'Países alcanzados' },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-4 bg-white rounded-2xl shadow-sm">
                      <p className="font-serif text-3xl font-bold"
                        style={{ backgroundImage: 'linear-gradient(135deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {s.num}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Timeline */}
            <Reveal delay={0.1}>
              <div className="relative pl-6 border-l-2 border-gray-100 space-y-6">
                {milestones.map((m, i) => (
                  <div key={m.year} className="relative">
                    {/* Dot */}
                    <div
                      className="absolute -left-[25px] w-5 h-5 rounded-full border-2 border-white shadow-md"
                      style={{ background: i % 2 === 0 ? '#35B8D8' : '#3BAD8A' }}
                    />
                    <div className="bg-white rounded-2xl px-5 py-3 shadow-sm hover:shadow-md transition-shadow">
                      <span className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: i % 2 === 0 ? '#35B8D8' : '#3BAD8A' }}>
                        {m.year}
                      </span>
                      <p className="text-gray-700 text-sm mt-0.5">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ LO QUE CREEMOS ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, #e8f7f2 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="section-subtitle">Fundamentos de fe</p>
            <h2 className="section-title text-4xl">Lo que Creemos</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto">
              Nuestra fe está anclada en verdades eternas que han sostenido a la iglesia a través de los siglos.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {beliefs.map((b, i) => {
              const Icon = b.icon
              const progress = ((i + 1) / beliefs.length)
              const r = Math.round(53 + (59 - 53) * progress)
              const g = Math.round(184 - (184 - 173) * progress)
              const bl = Math.round(216 - (216 - 138) * progress)
              const color = `rgb(${r},${g},${bl})`

              return (
                <Reveal key={b.title} delay={i * 0.06}>
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group h-full">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${color}18` }}
                    >
                      <Icon className="w-6 h-6" style={{ color }} />
                    </div>
                    <h3 className="font-serif font-bold text-primary-800 text-lg mb-2">{b.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{b.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Versículo ancla */}
          <Reveal delay={0.2} className="mt-12">
            <div
              className="rounded-3xl p-8 text-white text-center"
              style={{ background: 'linear-gradient(135deg, #176A7F 0%, #1D8FA8 40%, #23745C 100%)' }}
            >
              <p className="font-serif text-xl md:text-2xl italic leading-relaxed max-w-2xl mx-auto">
                "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."
              </p>
              <p className="text-accent-300 font-semibold mt-4">Juan 3:16</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ NUESTRA MISIÓN ═══════════════════════════════════════════════ */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Statement */}
          <Reveal className="text-center mb-16">
            <p className="section-subtitle">Nuestra Misión</p>
            <h2 className="section-title text-4xl mb-4">Por qué existimos</h2>
            <div
              className="inline-block rounded-3xl px-8 py-5 max-w-2xl mx-auto"
              style={{ background: 'linear-gradient(135deg, #35B8D820, #3BAD8A20)', border: '1px solid #35B8D830' }}
            >
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary-800 leading-snug">
                Que cada persona conozca verdaderamente a Jesús, que experimenten Su gracia y Su verdad.
              </p>
            </div>
          </Reveal>

          {/* Pilares */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="group text-center">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform"
                      style={{ background: `${p.color}18`, border: `1px solid ${p.color}30` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: p.color }} />
                    </div>
                    <h3 className="font-serif font-bold text-primary-800 text-lg mb-2">{p.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Separador visual con imagen y texto */}
          <Reveal>
            <div className="grid lg:grid-cols-5 gap-8 items-center bg-white rounded-3xl shadow-sm overflow-hidden">
              {/* Imagen */}
              <div className="lg:col-span-2 h-64 lg:h-full min-h-[280px] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Comunidad"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, #35B8D840, #3BAD8A60)' }}
                />
              </div>
              {/* Texto */}
              <div className="lg:col-span-3 p-8 lg:p-10">
                <p className="section-subtitle">Visión</p>
                <h3 className="font-serif text-2xl font-bold text-primary-800 mb-4">
                  Ser una iglesia que impacte generaciones
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Nuestra visión es ser una iglesia profundamente centrada en Jesús y en Su Palabra. Anhelamos ver vidas transformadas, familias restauradas y una comunidad comprometida con vivir y reflejar el amor de Jesús en cada área de su vida.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  No medimos el crecimiento únicamente por números, si no por un cambio de vida real y un compromiso genuino con Jesús.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {['Fe viva', 'Comunidad real', 'Impacto social', 'Misión global'].map((tag) => (
                    <span key={tag} className="badge bg-primary-50 border border-primary-100 text-primary-600 px-3 py-1.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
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
            Esta es tu casa
          </h2>
          <p className="text-white/65 text-lg mb-8">
            No importa dónde estás en tu camino de fe. Hay un lugar para ti aquí.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="#"
              className="btn-gold"
            >
              Visítanos este domingo
            </a>
            <a
              href="mailto:contacto@iglesianuevavidamx.org"
              className="px-6 py-3 rounded-xl font-semibold border-2 border-white/30 text-white hover:bg-white/10 transition-all"
            >
              Escríbenos
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
