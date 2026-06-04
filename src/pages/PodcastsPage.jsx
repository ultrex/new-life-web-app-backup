import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Headphones, Clock, Mic, ExternalLink, ChevronRight } from 'lucide-react'
import { youtubeChannel, spotifyChannel } from '../data/mockData'
import { fetchPodcasts } from '../api/podcasts'

function podcastInitials(title) {
  return (title || '')
    .split(' ').filter(Boolean).slice(0, 2)
    .map(w => w.charAt(0).toUpperCase()).join('') || '?'
}

function PodcastCover({ title, thumbnail, className }) {
  if (thumbnail) return <img src={thumbnail} alt={title} className={`${className} object-cover`} />
  return (
    <div
      className={`${className} flex items-center justify-center text-white font-bold`}
      style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
    >
      {podcastInitials(title)}
    </div>
  )
}

function YoutubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

function SpotifyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  )
}

export default function PodcastsPage() {
  const [podcasts, setPodcasts] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetchPodcasts()
      .then(setPodcasts)
      .finally(() => setLoading(false))
  }, [])

  const featured = podcasts.find((p) => p.featured) ?? podcasts[0]

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section
        className="relative pt-28 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Voces invitadas</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">Podcasts</h1>
            <p className="text-white/65 text-xl mt-4 max-w-xl leading-relaxed">Conversaciones que inspiran y edifican</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href={youtubeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-white/20 text-white/80 hover:bg-white/10 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4 text-red-400" />
                {youtubeChannel.handle}
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href={spotifyChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-white/20 text-white/80 hover:bg-white/10 transition-colors"
              >
                <SpotifyIcon className="w-4 h-4 text-[#1DB954]" />
                {spotifyChannel.handle}
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>

        {podcasts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400 gap-4">
            <Headphones className="w-14 h-14 opacity-30" />
            <p className="text-xl font-medium">Próximamente nuevos episodios</p>
            <p className="text-sm">Vuelve pronto para escuchar nuestros podcasts.</p>
          </div>
        )}

        {/* ── Episodio destacado + lista ── */}
        {podcasts.length > 0 && (<>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            to={`/podcasts/${featured.id}`}
            className="relative rounded-3xl text-white overflow-hidden cursor-pointer group block"
            style={{ background: 'linear-gradient(135deg, #176A7F 0%, #1D8FA8 40%, #23745C 100%)' }}
          >
            {/* Thumbnail de fondo con overlay */}
            {featured.thumbnail && (
              <div className="absolute inset-0">
                <img
                  src={featured.thumbnail}
                  alt=""
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>
            )}

            <div className="relative p-8 md:p-10 md:flex items-center gap-8">
              {/* Thumbnail + play */}
              <div className="flex-shrink-0 mb-6 md:mb-0">
                <div className="relative inline-block">
                  <PodcastCover
                    title={featured.title}
                    thumbnail={featured.thumbnail}
                    className="w-40 h-40 rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500 text-2xl"
                  />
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
          </Link>
        </motion.div>

        {/* ── Lista de episodios ── */}
        <div className="space-y-4">
          {podcasts.map((pod, i) => (
            <motion.div
              key={pod.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/podcasts/${pod.id}`}
                className="card flex items-center gap-5 p-5 group cursor-pointer hover:ring-2 hover:ring-primary-200 transition-all min-h-[120px] block"
              >
                {/* Thumbnail */}
                <div className="relative flex-shrink-0">
                  <PodcastCover
                    title={pod.title}
                    thumbnail={pod.thumbnail}
                    className="w-24 h-24 rounded-2xl text-lg"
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
                  <div className="flex items-center justify-end gap-1.5 mb-1.5">
                    {pod.youtubeUrl && <YoutubeIcon className="w-3.5 h-3.5 text-red-400" title="YouTube" />}
                    {pod.spotifyUrl && <SpotifyIcon className="w-3.5 h-3.5 text-[#1DB954]" />}
                  </div>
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
              </Link>
            </motion.div>
          ))}
        </div>
        </>)}

      </div>
    </div>
  )
}
