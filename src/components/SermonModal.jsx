import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, Clock, X, ExternalLink, Youtube,
  CheckCircle, Calendar, BookOpen, User,
} from 'lucide-react'

export default function SermonModal({ sermon, onClose }) {
  const [videoReady, setVideoReady] = useState(false)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 py-8"
        style={{ background: 'rgba(10,51,66,0.75)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Player YouTube ── */}
          <div className="relative bg-black" style={{ aspectRatio: '16/9' }}>
            {!videoReady && (
              <div className="absolute inset-0">
                <img
                  src={sermon.thumbnail}
                  alt={sermon.title}
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse">
                    <Play className="w-7 h-7 text-white ml-1" />
                  </div>
                </div>
              </div>
            )}
            <iframe
              src={`https://www.youtube.com/embed/${sermon.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={sermon.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setVideoReady(true)}
              className="w-full h-full absolute inset-0"
            />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* ── Contenido ── */}
          <div className="p-6 md:p-8">
            {/* Categoría + versículo */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge bg-primary-50 text-primary-600 border border-primary-100 px-3 py-1">
                {sermon.category}
              </span>
              {sermon.verse && (
                <span className="badge bg-accent-50 text-accent-600 border border-accent-100 px-3 py-1 flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  {sermon.verse}
                </span>
              )}
            </div>

            <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-800 mb-5 leading-snug">
              {sermon.title}
            </h2>

            {/* Pastor + meta */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 mb-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <img
                  src={sermon.pastorPhoto}
                  alt={sermon.pastor}
                  className="w-12 h-12 rounded-2xl object-cover flex-shrink-0 shadow-sm"
                />
                <div>
                  <p className="font-semibold text-gray-800 leading-tight">{sermon.pastor}</p>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-0.5">
                    <User className="w-3.5 h-3.5" />
                    Centro Cristiano Nueva Vida
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:ml-auto text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {sermon.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {sermon.duration}
                </span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{sermon.description}</p>

            {/* Puntos clave */}
            <div
              className="rounded-2xl p-5 mb-6"
              style={{ background: 'linear-gradient(135deg, #35B8D810, #3BAD8A10)', border: '1px solid #35B8D825' }}
            >
              <p className="text-sm font-semibold text-primary-700 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                En esta prédica aprenderás...
              </p>
              <ul className="space-y-2">
                {sermon.keyPoints.map((kp, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                    {kp}
                  </li>
                ))}
              </ul>
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={sermon.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm border-2 border-red-100 text-red-600 hover:bg-red-50 transition-colors"
              >
                <Youtube className="w-5 h-5" />
                Ver en YouTube
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href="https://www.youtube.com/@IglesiaEvangélicaNuevaVida"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-colors"
                style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
              >
                <Play className="w-4 h-4" />
                Ver más prédicas
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
