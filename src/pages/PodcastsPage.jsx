import { useState } from 'react'
import { motion } from 'framer-motion'
import { Headphones, Clock, Mic, ExternalLink, Youtube, ChevronRight } from 'lucide-react'
import { podcasts, youtubeChannel } from '../data/mockData'
import PodcastModal from '../components/PodcastModal'

// ── Página principal ─────────────────────────────────────────────────────────
export default function PodcastsPage() {
  const [selected, setSelected] = useState(null)
  const featured = podcasts[0]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">

      {/* Header */}
      <div className="text-center mb-12">
        <p className="section-subtitle">Voces invitadas</p>
        <h1 className="section-title text-4xl">Podcasts</h1>
        <p className="text-gray-400 mt-2">Conversaciones que inspiran y edifican</p>

        {/* Enlace al canal */}
        <a
          href={youtubeChannel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full text-sm font-semibold text-red-600 border-2 border-red-100 hover:bg-red-50 transition-colors"
        >
          <Youtube className="w-4 h-4" />
          {youtubeChannel.handle}
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
      </div>

      {/* ── Episodio destacado ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        onClick={() => setSelected(featured)}
        className="relative rounded-3xl text-white mb-10 overflow-hidden cursor-pointer group"
        style={{ background: 'linear-gradient(135deg, #176A7F 0%, #1D8FA8 40%, #23745C 100%)' }}
      >
        {/* Thumbnail de fondo con overlay */}
        <div className="absolute inset-0">
          <img
            src={featured.thumbnail}
            alt=""
            className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
          />
        </div>

        <div className="relative p-8 md:p-10 md:flex items-center gap-8">
          {/* Thumbnail + play */}
          <div className="flex-shrink-0 mb-6 md:mb-0">
            <div className="relative inline-block">
              <img
                src={featured.thumbnail}
                alt={featured.title}
                className="w-40 h-40 rounded-3xl object-cover shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              {/* Play overlay */}
              <div className="absolute inset-0 rounded-3xl bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current text-primary-700 ml-1">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-11 h-11 bg-accent-400 rounded-2xl flex items-center justify-center shadow-lg">
                <Headphones className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <span className="badge bg-accent-400/25 text-accent-200 border border-accent-400/30 mb-3">
              ✦ Último episodio
            </span>
            <h2 className="font-serif text-3xl font-bold mb-2 group-hover:text-white/90 transition-colors">
              {featured.title}
            </h2>
            <p className="text-white/80 font-medium">{featured.guest}</p>
            <p className="text-white/50 text-sm mt-0.5">{featured.church}</p>
            <p className="text-white/60 text-sm mt-3 line-clamp-2 max-w-xl">{featured.description}</p>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <div className="flex gap-2">
                {featured.topics.map((t) => (
                  <span key={t} className="badge bg-white/10 text-white/70 border border-white/20">{t}</span>
                ))}
              </div>
              <span className="text-white/50 text-sm flex items-center gap-1 ml-auto">
                <Clock className="w-3.5 h-3.5" />{featured.duration}
              </span>
            </div>
          </div>

          {/* CTA flecha */}
          <div className="flex-shrink-0 hidden md:flex flex-col items-center gap-2">
            <div className="w-14 h-14 bg-white/15 border border-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/25 transition-colors">
              <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
            <span className="text-white/50 text-xs">Ver episodio</span>
          </div>
        </div>
      </motion.div>

      {/* ── Lista de episodios ── */}
      <div className="space-y-4">
        {podcasts.map((pod, i) => (
          <motion.div
            key={pod.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setSelected(pod)}
            className="card flex items-center gap-5 p-5 group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all min-h-[120px]"
          >
            {/* Thumbnail */}
            <div className="relative flex-shrink-0">
              <img
                src={pod.thumbnail}
                alt={pod.title}
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div className="absolute inset-0 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(23,106,127,0.7)' }}>
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current text-white ml-0.5">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {pod.topics.map((t) => (
                  <span key={t} className="badge bg-primary-50 text-primary-600 border border-primary-100 text-xs">{t}</span>
                ))}
              </div>
              <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight">{pod.title}</h3>
              <div className="flex items-center gap-1.5 mt-1">
                <Mic className="w-3.5 h-3.5 text-gray-400" />
                <p className="text-gray-600 text-sm font-medium truncate">{pod.guest}</p>
              </div>
              <p className="text-gray-400 text-xs mt-0.5 truncate">{pod.church}</p>
            </div>

            {/* Meta */}
            <div className="flex-shrink-0 text-right hidden sm:block">
              <p className="text-gray-400 text-xs">{pod.date}</p>
              <p className="text-gray-500 text-sm font-medium mt-0.5 flex items-center gap-1 justify-end">
                <Clock className="w-3.5 h-3.5" />{pod.duration}
              </p>
            </div>

            {/* Flecha */}
            <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors border border-gray-100 group-hover:border-primary-200"
              style={{ background: 'linear-gradient(135deg, #35B8D810, #3BAD8A10)' }}>
              <ChevronRight className="w-5 h-5 text-primary-500 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <PodcastModal pod={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
