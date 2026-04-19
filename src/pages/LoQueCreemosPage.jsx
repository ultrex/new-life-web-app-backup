import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Heart, BookOpen, Shield,
  Star, Flame, Church, Zap, Plus, DollarSign,
  ArrowUpFromLine, Crown, Gavel, Globe, Droplets, Wine, XCircle,
} from 'lucide-react'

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

const beliefs = [
  {
    icon: BookOpen,
    title: 'La inspiración de las Escrituras',
    body: 'Creemos que la Biblia es la palabra de Dios, nuestra única regla infalible de fe y conducta, por haber sido inspirada por el Espíritu Santo.',
  },
  {
    icon: Star,
    title: 'El Dios único y verdadero',
    body: 'Creemos que hay un solo Dios verdadero, que se ha revelado como el Creador de todas las cosas, y que existe eternamente. En la unidad esencial de Dios hay distinción de personas: el Padre, el Hijo y el Espíritu Santo. Esta doctrina de un solo Dios que subsiste eternamente en tres personas es llamada la Trinidad.',
  },
  {
    icon: Heart,
    title: 'El hombre, su caída, redención y esperanza',
    body: 'Creemos que el hombre fue creado por Dios en estado de inocencia, pero a consecuencia de la desobediencia adquirió una naturaleza pecaminosa y quedó sujeto a la condenación eterna. Su única fuente de redención y esperanza de vida eterna está en el sacrificio de Jesucristo en la cruz del Calvario y su resurrección de entre los muertos.',
  },
  {
    icon: Shield,
    title: 'La salvación del hombre',
    body: 'Creemos que la salvación se obtiene cuando el hombre se arrepiente de sus pecados y acepta por la fe el perdón de Dios ofrecido a través de Jesucristo. Además, el Espíritu Santo le da seguridad interna de que ha sido hecho hijo de Dios. A partir de este momento el hombre salvo debe vivir una nueva vida, recta y santa.',
  },
  {
    icon: Flame,
    title: 'La santificación del creyente',
    body: 'Creemos que la santificación es un estado de gracia al cual entra el creyente al aceptar a Cristo, e implica separarse de la mundanalidad y consagrarse a Dios, procurando vivir en un estado de pureza moral mediante la ayuda diaria del Espíritu Santo.',
  },
  {
    icon: Zap,
    title: 'El bautismo en el Espíritu Santo',
    body: 'Creemos que el bautismo en el Espíritu Santo es una experiencia espiritual diferente a la salvación y posterior al nuevo nacimiento en Cristo. La manifestación de que se ha recibido es hablar en otras lenguas, no por propio impulso del hombre, sino bajo la dirección del Espíritu Santo. Es dado para capacitar al creyente en el cumplimiento de la gran comisión.',
  },
  {
    icon: Plus,
    title: 'La sanidad divina',
    body: 'Creemos en la sanidad divina, y ésta se recibe por fe con base en el sacrificio expiatorio de Cristo.',
  },
  {
    icon: Church,
    title: 'La Iglesia',
    body: 'Creemos que la Iglesia es el cuerpo místico de Cristo; está compuesta por cada creyente nacido del Espíritu cuyo nombre está escrito en el libro de la vida. Su propósito es adorar a Dios, evangelizar al mundo, edificar a los fieles y llevar a cabo la obra social. En un sentido amplio todo creyente es un ministro, llamado para servir, testificar, interceder y contribuir, aunque también han sido provistos un llamamiento específico y un servicio escrituralmente ordenado por Dios para los ministros de la Palabra.',
  },
  {
    icon: DollarSign,
    title: 'La mayordomía financiera',
    body: 'Creemos que la mayordomía financiera es deber y privilegio de todos los cristianos, que como fieles mayordomos de Cristo contribuyen al sostenimiento y extensión de la obra con sus ofrendas, primicias y diezmos.',
  },
  {
    icon: ArrowUpFromLine,
    title: 'El arrebatamiento de la Iglesia',
    body: 'Creemos que el arrebatamiento de la Iglesia ocurrirá cuando Jesucristo regrese por los suyos, en ese momento los que hayan muerto siendo salvos serán resucitados primero y trasladados junto con aquellos creyentes que se encuentren vivos, para estar con el Señor por la eternidad. Este acontecimiento puede ocurrir en cualquier momento y será antes de la gran tribulación.',
  },
  {
    icon: Crown,
    title: 'La segunda venida de Cristo y el reino milenial',
    body: 'Creemos que la segunda venida de Cristo en gloria será cuando el Señor regrese con sus santos a la tierra para establecer su reinado físico y visible por mil años. Este reino milenial traerá paz universal y el cumplimiento de las promesas hechas a Israel en el Antiguo Testamento.',
  },
  {
    icon: Gavel,
    title: 'El juicio final de los incrédulos',
    body: 'Creemos que el juicio final será para todos los impíos que rehusaron aceptar a Jesucristo. Ellos, junto con Satanás y los ángeles caídos, serán arrojados al lago de fuego donde estarán por la eternidad.',
  },
  {
    icon: Globe,
    title: 'Los cielos nuevos y tierra nueva',
    body: 'Creemos que habrá cielos nuevos y tierra nueva, donde morará la justicia. Allí vivirán todos los santos por la eternidad.',
  },
  {
    icon: Droplets,
    title: 'El bautismo en agua',
    body: 'Creemos en el bautismo en agua por inmersión, en el nombre del Padre y del Hijo y del Espíritu Santo. Es un sacramento para la Iglesia, un testimonio público de la fe del creyente que ha aceptado a Jesús como su Salvador.',
  },
  {
    icon: Wine,
    title: 'La santa cena del Señor',
    body: 'Creemos que la santa cena es también un sacramento para la Iglesia, del que participan los miembros de la congregación que ya fueron bautizados en agua, como un símbolo de nuestra unión con Cristo, un recordatorio de su sufrimiento y muerte y un anuncio de su inminente retorno.',
  },
  {
    icon: XCircle,
    title: 'La desaprobación de doctrinas erróneas',
    body: 'Creemos que la desaprobación de doctrinas erróneas es necesaria para evitar confusiones y herejías, preservando la sana doctrina y la unidad del cuerpo de Cristo.',
  },
]


export default function LoQueCreemosPage() {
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
              Nosotros
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
              Quiénes somos<br />
              <span style={{ backgroundImage: 'linear-gradient(90deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                y en qué creemos.
              </span>
            </h1>
            <p className="text-white/65 text-xl mt-5 max-w-xl leading-relaxed">
              Una comunidad fundamentada en Cristo, comprometida con el evangelio y la transformación de vidas.
            </p>
          </motion.div>
        </div>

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
            </div>

            {/* Imagen decorativa */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl overflow-hidden shadow-xl h-96">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Comunidad"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ NUESTRA VISIÓN ════════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, #e8f7f2 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid lg:grid-cols-5 gap-8 items-center bg-white rounded-3xl shadow-sm overflow-hidden">
              <div className="lg:col-span-2 h-64 lg:h-full min-h-[280px] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Visión"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, #35B8D840, #3BAD8A60)' }}
                />
              </div>
              <div className="lg:col-span-3 p-8 lg:p-10">
                <p className="section-subtitle">Nuestra Visión</p>
                <h3 className="font-serif text-2xl font-bold text-primary-800 mb-4">
                  Ser una iglesia que impacte generaciones
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Nuestra visión es ser una iglesia profundamente centrada en Jesús y en Su Palabra. Anhelamos ver vidas transformadas, familias restauradas y una comunidad comprometida con vivir y reflejar el amor de Jesús en cada área de su vida.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  No medimos el crecimiento únicamente por números, sino por un cambio de vida real y un compromiso genuino con Jesús.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ NUESTRA MISIÓN ═══════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, #e8f7f2 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <p className="section-subtitle">Nuestra Misión</p>
                <h2 className="section-title text-4xl leading-tight">
                  Por qué existimos
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-gray-600 leading-relaxed mt-4">
                  Que cada persona conozca verdaderamente a Jesús, que experimenten Su gracia y Su verdad.
                </p>
              </Reveal>
            </div>

            {/* Imagen decorativa */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl overflow-hidden shadow-xl h-80">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Misión"
                  className="w-full h-full object-cover"
                />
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

    </div>
  )
}
