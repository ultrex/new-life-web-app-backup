import api from './axiosInstance'

const MONTHS_ES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${parseInt(d)} ${MONTHS_ES[parseInt(m) - 1]} ${y}`
}

export function normalizePredica(p) {
  return {
    id:          p.id,
    title:       p.title,
    pastor:      p.pastor,
    pastorPhoto: p.pastor_photo || null,
    date:        formatDate(p.date),
    duration:    p.duration    || '',
    thumbnail:   p.thumbnail   || null,
    youtubeUrl:  p.youtube_url || null,
    category:    p.category    || '',
    verse:       p.verse       || '',
    featured:    p.featured    ?? false,
    description: p.description || '',
    keyPoints:   p.key_points  ?? [],
  }
}

export async function fetchPredicas() {
  const { data } = await api.get('/predicas')
  return data.data.map(normalizePredica)
}

export async function fetchPredicaById(id) {
  const { data } = await api.get(`/predicas/${id}`)
  return normalizePredica(data.data)
}
