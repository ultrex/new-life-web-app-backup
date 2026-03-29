import { motion } from 'framer-motion'
import { services } from '../data/mockData'

const photoMap = {
  1: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80', // Cuneros - bebé
  2: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80', // Librería - libros
  3: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&q=80', // Escuela música
  4: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80', // Grupos de vida
  5: 'https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=600&q=80', // Consejería
  6: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80', // Misiones
}

const colorMap = {
  pink:   { border: 'border-pink-100',   dot: 'bg-pink-500',   overlay: '#ec489960' },
  blue:   { border: 'border-blue-100',   dot: 'bg-blue-500',   overlay: '#3b82f660' },
  purple: { border: 'border-purple-100', dot: 'bg-purple-500', overlay: '#8b5cf660' },
  green:  { border: 'border-green-100',  dot: 'bg-green-500',  overlay: '#10b98160' },
  red:    { border: 'border-red-100',    dot: 'bg-red-500',    overlay: '#ef444460' },
  orange: { border: 'border-orange-100', dot: 'bg-orange-500', overlay: '#f9731660' },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="text-white pt-28 pb-20" style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-gold-400 text-sm uppercase tracking-widest mb-2">Lo que ofrecemos</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Servicios de la Iglesia</h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Espacios y ministerios diseñados para acompañarte en cada etapa de tu vida
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const c = colorMap[service.color]

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`card border ${c.border} hover:shadow-lg transition-shadow overflow-hidden flex flex-col`}
              >
                {/* Foto */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={photoMap[service.id]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.overlay} 0%, transparent 60%)` }} />
                  <h3 className="absolute bottom-3 left-4 font-serif text-lg font-bold text-white drop-shadow">
                    {service.title}
                  </h3>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>

                  <div className="space-y-2 mt-auto">
                    {service.details.map((detail, j) => (
                      <div key={j} className="flex items-center gap-2.5">
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                        <p className="text-gray-600 text-sm">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 rounded-3xl p-10 text-center text-white"
          style={{ background: 'linear-gradient(135deg, #176A7F 0%, #1D8FA8 40%, #23745C 100%)' }}
        >
          <h2 className="font-serif text-3xl font-bold mb-3">¿Tienes alguna pregunta?</h2>
          <p className="text-white/70 mb-6 max-w-md mx-auto">
            Nuestro equipo pastoral está aquí para orientarte y ayudarte a conectarte con la iglesia.
          </p>
          <a
            href="mailto:contacto@iglesianuevavidamx.org"
            className="btn-gold inline-flex"
          >
            Contáctanos
          </a>
        </motion.div>
      </div>
    </div>
  )
}
