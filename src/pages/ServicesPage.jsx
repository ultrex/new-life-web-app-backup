import { motion } from 'framer-motion'
import {
  Baby, BookOpen, Music, Users, Heart, Globe,
} from 'lucide-react'
import { services } from '../data/mockData'

const iconMap = { Baby, BookOpen, Music, Users, Heart, Globe }

const colorMap = {
  pink:   { bg: 'bg-pink-50',   border: 'border-pink-100',   icon: 'bg-pink-100 text-pink-600',   dot: 'bg-pink-500' },
  blue:   { bg: 'bg-blue-50',   border: 'border-blue-100',   icon: 'bg-blue-100 text-blue-600',   dot: 'bg-blue-500' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-100', icon: 'bg-purple-100 text-purple-600', dot: 'bg-purple-500' },
  green:  { bg: 'bg-green-50',  border: 'border-green-100',  icon: 'bg-green-100 text-green-600',  dot: 'bg-green-500' },
  red:    { bg: 'bg-red-50',    border: 'border-red-100',    icon: 'bg-red-100 text-red-600',      dot: 'bg-red-500' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-100', icon: 'bg-orange-100 text-orange-600', dot: 'bg-orange-500' },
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
            const Icon = iconMap[service.icon] || Heart
            const c = colorMap[service.color]

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`card p-7 border ${c.border} hover:shadow-lg transition-shadow`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${c.icon}`}>
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="font-serif text-xl font-bold text-primary-800 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>

                <div className="space-y-2">
                  {service.details.map((detail, j) => (
                    <div key={j} className="flex items-center gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                      <p className="text-gray-600 text-sm">{detail}</p>
                    </div>
                  ))}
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
