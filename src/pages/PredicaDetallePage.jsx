import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Clock, Calendar, BookOpen,
  ExternalLink, CheckCircle,
} from 'lucide-react'
import { fetchPredicaById } from '../api/predicas'

function YoutubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

function sermonInitials(title) {
  return (title || '')
    .split(' ').filter(Boolean).slice(0, 2)
    .map(w => w.charAt(0).toUpperCase()).join('') || '?'
}

function SermonCover({ title, thumbnail, className }) {
  if (thumbnail) return <img src={thumbnail} alt={title} className={`${className} object-cover`} />
  return (
    <div
      className={`${className} flex items-center justify-center text-white font-bold`}
      style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
    >
      {sermonInitials(title)}
    </div>
  )
}

function deriveYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

export default function PredicaDetallePage() {
  const { id } = useParams()
  const [sermon, setSermon]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchPredicaById(id)
      .then(setSermon)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return null

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (notFound || !sermon) return <Navigate to="/predicas" replace />

  const youtubeId = deriveYoutubeId(sermon.youtubeUrl)

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section
        className="relative pt-28 pb-0 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div
          className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }}
        />
        <div
          className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <Link
            to="/predicas"
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Prédicas
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start gap-7"
          >
            <SermonCover
              title={sermon.title}
              thumbnail={sermon.thumbnail}
              className="w-32 h-32 rounded-3xl shadow-2xl flex-shrink-0 text-2xl"
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-2 mb-3">
                {sermon.category && (
                  <span className="badge bg-white/15 text-white/80 border border-white/20 text-xs">
                    {sermon.category}
                  </span>
                )}
                {sermon.verse && (
                  <span className="badge bg-white/15 text-white/80 border border-white/20 text-xs inline-flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {sermon.verse}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-3">
                {sermon.title}
              </h1>

              <div className="flex items-center gap-2 text-white/70 text-sm">
                {sermon.pastorPhoto && (
                  <img
                    src={sermon.pastorPhoto}
                    alt={sermon.pastor}
                    className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                  />
                )}
                <span className="font-medium">{sermon.pastor}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/50">Centro Cristiano Nueva Vida</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="-mb-1">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ══ CONTENIDO ══ */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Pastor info row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-7"
          >
            <div className="flex items-center gap-3">
              {sermon.pastorPhoto && (
                <img
                  src={sermon.pastorPhoto}
                  alt={sermon.pastor}
                  className="w-14 h-14 rounded-2xl object-cover shadow-md flex-shrink-0"
                />
              )}
              <div>
                <p className="font-semibold text-primary-800 text-base leading-tight">{sermon.pastor}</p>
                <p className="text-gray-400 text-xs mt-0.5">Centro Cristiano Nueva Vida</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              {sermon.date && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {sermon.date}
                </span>
              )}
              {sermon.duration && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {sermon.duration}
                </span>
              )}
            </div>
          </motion.div>

          <div className="h-px bg-gray-100 mb-8" />

          {/* YouTube embed */}
          {youtubeId && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl overflow-hidden mb-8"
              style={{ aspectRatio: '16/9' }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
                title={sermon.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          )}

          {/* Description */}
          {sermon.description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-gray-600 text-lg leading-relaxed mb-10"
            >
              {sermon.description}
            </motion.p>
          )}

          {/* Key points card */}
          {sermon.keyPoints?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-3xl p-7 mb-10"
              style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e8f7f2 100%)', border: '1px solid #d1eeea' }}
            >
              <h3 className="font-serif text-xl font-bold text-primary-800 mb-5">
                En esta prédica aprenderás...
              </h3>
              <ul className="space-y-3.5">
                {sermon.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#3BAD8A' }} />
                    <span className="text-gray-700 leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Bottom actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-wrap items-center gap-4"
          >
            {sermon.youtubeUrl && (
              <a
                href={sermon.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-red-500 text-red-600 hover:bg-red-50 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
                Ver en YouTube
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
            <Link
              to="/predicas"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-primary-700 hover:text-primary-900 hover:underline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Más prédicas
            </Link>
          </motion.div>

        </div>
      </section>
    </div>
  )
}
