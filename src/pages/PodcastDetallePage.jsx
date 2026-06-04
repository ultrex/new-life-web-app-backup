import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Clock, Calendar, ExternalLink,
  CheckCircle, Mic, Building2,
} from 'lucide-react'
import { fetchPodcastById } from '../api/podcasts'

function YoutubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

function SpotifyIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  )
}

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

function guestInitials(name) {
  return (name || '')
    .split(' ').filter(Boolean).slice(0, 2)
    .map(w => w.charAt(0).toUpperCase()).join('') || '?'
}

function GuestAvatar({ name, photo, className }) {
  if (photo) return <img src={photo} alt={name} className={`${className} object-cover`} />
  return (
    <div
      className={`${className} flex items-center justify-center text-white font-bold text-lg`}
      style={{ background: 'linear-gradient(135deg, #35B8D8, #3BAD8A)' }}
    >
      {guestInitials(name)}
    </div>
  )
}

function deriveYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

function deriveSpotifyEmbed(spotifyUrl) {
  if (!spotifyUrl) return null
  const match = spotifyUrl.match(/spotify\.com\/(?:intl-\w+\/)?(episode|track|show)\/([a-zA-Z0-9]+)/)
  if (!match) return null
  return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator`
}

export default function PodcastDetallePage() {
  const { id } = useParams()
  const [pod, setPod]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchPodcastById(id)
      .then(setPod)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return null
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin" />
    </div>
  )
  if (notFound || !pod) return <Navigate to="/podcasts" replace />

  const youtubeId    = deriveYoutubeId(pod.youtubeUrl)
  const spotifyEmbed = deriveSpotifyEmbed(pod.spotifyUrl)
  const hasYoutube   = Boolean(youtubeId)
  const hasSpotify   = Boolean(spotifyEmbed)

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══ HERO ════════════════════════════════════════════════════════════════ */}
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
          {/* Back link */}
          <Link
            to="/podcasts"
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Podcasts
          </Link>

          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start gap-7"
          >
            {/* Thumbnail */}
            <PodcastCover
              title={pod.title}
              thumbnail={pod.thumbnail}
              className="w-32 h-32 rounded-3xl shadow-2xl flex-shrink-0 text-2xl"
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              {/* Topic badges */}
              <div className="flex flex-wrap gap-2 mb-3">
                {pod.topics.map((t) => (
                  <span key={t} className="badge bg-white/15 text-white/80 border border-white/20 text-xs">
                    {t}
                  </span>
                ))}
              </div>

              <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-3">
                {pod.title}
              </h1>

              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Mic className="w-4 h-4 flex-shrink-0" />
                <span className="font-medium">{pod.guest}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/50 truncate">{pod.church}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="-mb-1">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ══ CONTENIDO ════════════════════════════════════════════════════════════ */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Guest info row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-7"
          >
            <div className="flex items-center gap-3">
              <GuestAvatar
                name={pod.guest}
                photo={pod.guestPhoto}
                className="w-14 h-14 rounded-2xl shadow-md flex-shrink-0"
              />
              <div>
                <p className="font-semibold text-primary-800 text-base leading-tight">{pod.guest}</p>
                <p className="text-gray-400 text-xs mt-0.5 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {pod.church}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" />
                {pod.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gray-400" />
                {pod.duration}
              </span>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gray-100 mb-8" />

          {/* YouTube embed */}
          {hasYoutube && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl overflow-hidden mb-8"
              style={{ aspectRatio: '16/9' }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
                title={pod.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          )}

          {/* Spotify-only embed (when no YouTube) */}
          {!hasYoutube && hasSpotify && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl overflow-hidden mb-8"
            >
              <iframe
                src={spotifyEmbed}
                title={`${pod.title} — Spotify`}
                height="232"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="w-full rounded-2xl"
              />
            </motion.div>
          )}

          {/* Compact Spotify embed (when both YouTube and Spotify exist) */}
          {hasYoutube && hasSpotify && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-8"
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1DB954] mb-3">
                <SpotifyIcon className="w-4 h-4" />
                También en Spotify
              </p>
              <div className="rounded-2xl overflow-hidden">
                <iframe
                  src={spotifyEmbed}
                  title={`${pod.title} — Spotify`}
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="w-full rounded-2xl"
                />
              </div>
            </motion.div>
          )}

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 text-lg leading-relaxed mb-10"
          >
            {pod.description}
          </motion.p>

          {/* Key points card */}
          {pod.keyPoints?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="rounded-3xl p-7 mb-10"
              style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e8f7f2 100%)', border: '1px solid #d1eeea' }}
            >
              <h3 className="font-serif text-xl font-bold text-primary-800 mb-5">
                En esta conversación aprenderás...
              </h3>
              <ul className="space-y-3.5">
                {pod.keyPoints.map((point, i) => (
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
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            {pod.youtubeUrl && (
              <a
                href={pod.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-red-500 text-red-600 hover:bg-red-50 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
                Ver en YouTube
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
            {pod.spotifyUrl && (
              <a
                href={pod.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-[#1DB954] text-[#1DB954] hover:bg-green-50 transition-colors"
              >
                <SpotifyIcon className="w-4 h-4" />
                Escuchar en Spotify
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
            <Link
              to="/podcasts"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-primary-700 hover:text-primary-900 hover:underline transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Más podcasts
            </Link>
          </motion.div>

        </div>
      </section>
    </div>
  )
}
