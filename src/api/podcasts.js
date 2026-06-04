import api from './axiosInstance'

const MONTHS_ES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${parseInt(d)} ${MONTHS_ES[parseInt(m) - 1]} ${y}`
}

export function normalizePodcast(p) {
  return {
    id:          p.id,
    title:       p.title,
    guest:       p.guest,
    guestPhoto:  p.guest_photo || null,
    church:      p.church      || '',
    date:        formatDate(p.date),
    duration:    p.duration    || '',
    thumbnail:   p.thumbnail   || null,
    youtubeId:   p.youtube_id  || null,
    youtubeUrl:  p.youtube_url || null,
    spotifyUrl:  p.spotify_url || null,
    featured:    p.featured    ?? false,
    topics:      p.topics      ?? [],
    description: p.description || '',
    keyPoints:   p.key_points  ?? [],
  }
}

export async function fetchPodcasts() {
  const { data } = await api.get('/podcasts')
  return data.data.map(normalizePodcast)
}

export async function fetchPodcastById(id) {
  const { data } = await api.get(`/podcasts/${id}`)
  return normalizePodcast(data.data)
}
