import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Clock, Calendar, BookOpen,
  ExternalLink, Youtube, CheckCircle,
} from 'lucide-react'
import { sermons } from '../data/mockData'

export default function PredicaDetallePage() {
  const { id } = useParams()
  const sermon = sermons.find((s) => String(s.id) === id)

  if (!id) return null
  if (!sermon) return <Navigate to="/predicas" replace />

  return (
    <div className="min-h-screen bg-white">

      {/* ══ VIDEO HERO ══════════════════════════════════════════════════════════ */}
      <div className="relative w-full bg-black" style={{ aspectRatio: '16/9', maxHeight: '75vh' }}>
        <iframe
          src={`https://www.youtube.com/embed/${sermon.youtubeId}?rel=0&modestbranding=1`}
          title={sermon.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />

        {/* Back link overlay */}
        <Link
          to="/predicas"
          className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium bg-black/50 hover:bg-black/70 backdrop-blur-sm px-3 py-2 rounded-full transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Prédicas
        </Link>
      </div>

      {/* ══ CONTENIDO ════════════════════════════════════════════════════════════ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-5"
        >
          <span className="badge bg-primary-50 text-primary-700 border border-primary-100 text-sm">
            {sermon.category}
          </span>
          {sermon.verse && (
            <span className="badge bg-amber-50 text-amber-700 border border-amber-200 text-sm inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {sermon.verse}
            </span>
          )}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-serif text-3xl md:text-5xl font-bold text-primary-800 leading-tight mb-5"
        >
          {sermon.title}
        </motion.h1>

        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="h-1 w-20 rounded-full mb-7 origin-left"
          style={{ background: 'linear-gradient(90deg, #35B8D8, #3BAD8A)' }}
        />

        {/* Pastor info row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-7"
        >
          {/* Pastor */}
          <div className="flex items-center gap-3">
            <img
              src={sermon.pastorPhoto}
              alt={sermon.pastor}
              className="w-12 h-12 rounded-2xl object-cover shadow-md flex-shrink-0"
            />
            <div>
              <p className="font-semibold text-primary-800 text-base leading-tight">{sermon.pastor}</p>
              <p className="text-gray-400 text-xs mt-0.5">Centro Cristiano Nueva Vida</p>
            </div>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gray-400" />
              {sermon.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gray-400" />
              {sermon.duration}
            </span>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-8" />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-gray-600 text-lg leading-relaxed mb-10"
        >
          {sermon.description}
        </motion.p>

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
              <Youtube className="w-4 h-4" />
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
    </div>
  )
}
