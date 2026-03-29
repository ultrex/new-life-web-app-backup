import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Headphones, Calendar, ArrowRight, Quote, BookOpen } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { verse, sermons, podcasts, events } from '../data/mockData'
import PodcastModal from '../components/PodcastModal'
import SermonModal from '../components/SermonModal'
import EventModal from '../components/EventModal'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
}

const heroVariants = {
  badge:    { hidden: { opacity: 0, y: -20 },           show: { opacity: 1, y: 0,    transition: { duration: 0.6, ease: 'easeOut' } } },
  title:    { hidden: { opacity: 0, y: 40, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, delay: 0.15, ease: 'easeOut' } } },
  subtitle: { hidden: { opacity: 0, x: -30 },           show: { opacity: 1, x: 0,    transition: { duration: 0.6, delay: 0.35, ease: 'easeOut' } } },
  text:     { hidden: { opacity: 0 },                   show: { opacity: 1,           transition: { duration: 0.7, delay: 0.5 } } },
  buttons:  { hidden: { opacity: 0, y: 20 },            show: { opacity: 1, y: 0,    transition: { duration: 0.6, delay: 0.65, ease: 'easeOut' } } },
}

const eventColors = {
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
  pink: 'bg-pink-100 text-pink-700 border-pink-200',
  green: 'bg-green-100 text-green-700 border-green-200',
  orange: 'bg-orange-100 text-orange-700 border-orange-200',
  gold: 'bg-yellow-100 text-yellow-700 border-yellow-200',
}

export default function HomePage() {
  const { user } = useAuth()
  const [selectedPodcast, setSelectedPodcast] = useState(null)
  const [selectedSermon, setSelectedSermon] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const featuredSermon = sermons[0]
  const featuredPodcast = podcasts[0]
  const upcomingEvents = events.slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative text-white overflow-hidden" style={{ minHeight: '88vh' }}>
        {/* Fondo mosaico con zoom sutil */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/mosaic.jpg')" }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
        {/* Overlay degradado para legibilidad */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(8,28,40,0.68) 0%, rgba(10,40,30,0.52) 50%, rgba(8,28,40,0.88) 100%)' }} />
        <div className="absolute -bottom-1 left-0 right-0 h-16 bg-cream" style={{ clipPath: 'ellipse(110% 100% at 50% 100%)' }} />

        <div className="relative flex items-center justify-center text-center px-4 sm:px-6 lg:px-8" style={{ minHeight: '88vh' }}>
          <div className="max-w-3xl w-full">
            <motion.div initial="hidden" animate="show" variants={heroVariants.badge}>
              <span className="badge bg-white/10 text-white/90 border border-white/25 mb-6 backdrop-blur-sm inline-block">
                ✦ Bienvenido a nuestra comunidad
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="show" variants={heroVariants.title}
              className="text-5xl md:text-7xl font-serif font-bold leading-tight drop-shadow-lg"
            >
              {user ? `¡Hola, ${user.nombre}!` : 'Centro Cristiano Nueva Vida'}
            </motion.h1>

            <motion.span
              initial="hidden" animate="show" variants={heroVariants.subtitle}
              className="block text-gold-300 mt-2 text-3xl md:text-5xl font-serif font-bold drop-shadow-md"
            >
              {user ? 'Nos alegra verte aquí' : '42 años de gracia'}
            </motion.span>

            <motion.p
              initial="hidden" animate="show" variants={heroVariants.text}
              className="text-white/75 text-xl max-w-xl mx-auto mt-6 drop-shadow"
            >
              Fe, comunidad y propósito para cada etapa de tu vida.
            </motion.p>

            <motion.div
              initial="hidden" animate="show" variants={heroVariants.buttons}
              className="flex flex-wrap gap-4 justify-center mt-10"
            >
              <Link to="/predicas" className="btn-gold">
                <Play className="w-4 h-4 mr-2 inline" />
                Ver última prédica
              </Link>
              <Link to="/eventos" className="btn-outline border-white/60 text-white hover:bg-white/20 hover:border-white backdrop-blur-sm">
                Próximos eventos
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VERSÍCULO ─────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative rounded-3xl p-8 md:p-12 text-white overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #176A7F 0%, #1D8FA8 40%, #23745C 100%)' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-accent-300" />
              <p className="text-accent-300 text-sm font-semibold uppercase tracking-widest">
                Versículo · {verse.month}
              </p>
            </div>
            <Quote className="w-10 h-10 text-white/20 mb-3" />
            <blockquote className="font-serif text-2xl md:text-3xl font-semibold leading-snug text-white max-w-3xl">
              {verse.text}
            </blockquote>
            <p className="text-accent-300 font-semibold mt-4 text-lg">{verse.reference}</p>
          </div>
        </motion.div>
      </section>

      {/* ── ÚLTIMA PRÉDICA ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="section-subtitle">Esta semana</p>
            <h2 className="section-title">Última Prédica</h2>
          </div>
          <Link to="/predicas" className="text-primary-600 text-sm font-semibold hover:text-primary-800 flex items-center gap-1">
            Ver todas <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          onClick={() => setSelectedSermon(featuredSermon)}
          className="card md:flex overflow-hidden group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all md:h-72"
        >
          <div className="md:w-2/5 relative overflow-hidden h-72 md:h-full flex-shrink-0">
            <img
              src={featuredSermon.thumbnail}
              alt={featuredSermon.title}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
                <Play className="w-5 h-5 text-primary-700 ml-0.5" />
              </div>
            </div>
            <span className="absolute top-3 left-3 badge text-white text-xs"
              style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}>
              {featuredSermon.category}
            </span>
          </div>
          <div className="md:w-3/5 p-5 flex flex-col justify-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{featuredSermon.date} · {featuredSermon.duration}</p>
            <h3 className="font-serif text-xl font-bold text-primary-800 mb-2 leading-snug">{featuredSermon.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{featuredSermon.description}</p>
            <p className="text-primary-600 font-semibold text-sm">{featuredSermon.pastor}</p>
          </div>
        </motion.div>
      </section>

      {selectedSermon && <SermonModal sermon={selectedSermon} onClose={() => setSelectedSermon(null)} />}

      {/* ── ÚLTIMO PODCAST ───────────────────────────────────────── */}
      <section className="bg-primary-50/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="section-subtitle">Invitado especial</p>
              <h2 className="section-title">Último Podcast</h2>
            </div>
            <Link to="/podcasts" className="text-primary-600 text-sm font-semibold hover:text-primary-800 flex items-center gap-1">
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            onClick={() => setSelectedPodcast(featuredPodcast)}
            className="card flex items-stretch p-0 group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all min-h-[280px] overflow-hidden"
          >
            <div className="relative flex-shrink-0 w-52 overflow-hidden">
              <img
                src={featuredPodcast.thumbnail}
                alt={featuredPodcast.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(23,106,127,0.65)' }}>
                <svg viewBox="0 0 24 24" className="w-9 h-9 fill-current text-white ml-0.5">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center gap-1 px-6 py-6">
              <div className="flex flex-wrap gap-2 mb-1">
                {featuredPodcast.topics.map((t) => (
                  <span key={t} className="badge bg-primary-50 text-primary-600 border border-primary-100">{t}</span>
                ))}
              </div>
              <h3 className="font-serif text-xl font-bold text-primary-800">{featuredPodcast.title}</h3>
              <p className="text-gray-500 text-sm">{featuredPodcast.guest} · {featuredPodcast.church}</p>
              <p className="text-gray-400 text-xs">{featuredPodcast.date} · {featuredPodcast.duration}</p>
            </div>
            <div className="flex-shrink-0 hidden sm:flex items-center pr-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
              >
                <Play className="w-5 h-5 text-white ml-0.5" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {selectedPodcast && (
        <PodcastModal pod={selectedPodcast} onClose={() => setSelectedPodcast(null)} />
      )}

      {/* ── PRÓXIMOS EVENTOS ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="section-subtitle">Agenda</p>
            <h2 className="section-title">Próximos Eventos</h2>
          </div>
          <Link to="/eventos" className="text-primary-600 text-sm font-semibold hover:text-primary-800 flex items-center gap-1">
            Ver todos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {upcomingEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} custom={i}
              onClick={() => setSelectedEvent(event)}
              className="card group cursor-pointer"
            >
              <div className="relative overflow-hidden h-44">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className={`absolute top-3 left-3 badge border ${eventColors[event.color]}`}>
                  {event.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  {event.date} · {event.time}
                </div>
                <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight">{event.title}</h3>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
      </AnimatePresence>
    </div>
  )
}
