import { motion } from 'framer-motion'
import { Globe, Calendar, Mail, Heart, HandHeart } from 'lucide-react'
import { missionaries } from '../data/mockData'

export default function MissionariesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      <div className="text-center mb-12">
        <p className="section-subtitle">Impacto global</p>
        <h1 className="section-title text-4xl">Misioneros</h1>
        <p className="text-gray-400 mt-2 max-w-lg mx-auto">
          Personas que han dejado la comodidad para llevar el evangelio a los confines de la tierra
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[
          { label: 'Misioneros activos', value: missionaries.length },
          { label: 'Países alcanzados', value: missionaries.length },
          { label: 'Años de misiones', value: '12+' },
        ].map((stat) => (
          <div key={stat.label} className="card p-6 text-center">
            <p className="font-serif text-4xl font-bold text-primary-700">{stat.value}</p>
            <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {missionaries.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card md:flex overflow-hidden"
          >
            {/* Photo */}
            <div className="md:w-56 flex-shrink-0 relative">
              <img src={m.photo} alt={m.name} className="w-full h-56 md:h-full object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:hidden">
                <p className="text-white font-bold text-lg">{m.name}</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-7">
              <div className="md:flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary-800 hidden md:block">{m.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{m.organization}</p>
                </div>
                <div className="flex items-center gap-2 mt-2 md:mt-0">
                  <span className="text-3xl">{m.flag}</span>
                  <div className="text-right">
                    <p className="font-semibold text-primary-700">{m.country}</p>
                    {m.supported && (
                      <span className="badge bg-green-100 text-green-700 border border-green-200 text-xs mt-0.5">
                        <Heart className="w-3 h-3" />
                        Apoyado
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary-400" />
                  {m.ministry}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary-400" />
                  {m.startDate} – {m.endDate}
                </div>
              </div>

              {/* Prayer request */}
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <HandHeart className="w-4 h-4 text-amber-600" />
                  <p className="text-sm font-semibold text-amber-700">Petición de oración</p>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{m.prayerRequest}</p>
              </div>

              <a
                href={`mailto:${m.contact}`}
                className="inline-flex items-center gap-2 text-primary-600 text-sm font-semibold hover:text-primary-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {m.contact}
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
