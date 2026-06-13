import api from './axiosInstance'

const MONTHS_ES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

function formatDate(dateStr) {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-')
  return `${parseInt(d)} ${MONTHS_ES[parseInt(m) - 1]} ${y}`
}

function formatTime(timeStr) {
  if (!timeStr) return null
  const [h, min] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(min).padStart(2, '0')} ${period}`
}

export function normalizeNota(n) {
  return {
    id:             n.id,
    titulo:         n.titulo,
    descripcion:    n.descripcion    || '',
    fecha:          formatDate(n.fecha),
    hora:           formatTime(n.hora),
    lugar:          n.lugar          || '',
    mapsUrl:        n.maps_url       || null,
    fotos:          n.fotos          ?? [],
    coverPhoto:     n.cover_photo    || null,
    categoria:      n.categoria      || '',
    categoriaColor: n.categoria_color || '#35B8D8',
    featured:       n.featured       ?? false,
  }
}

export async function fetchEsperanzaNotas() {
  const { data } = await api.get('/esperanza', { params: { status: 'published' } })
  return data.data.map(normalizeNota)
}

export async function fetchEsperanzaNotaById(id) {
  const { data } = await api.get(`/esperanza/${id}`)
  return normalizeNota(data.data)
}

function normalizeNotaAsEvent(n) {
  const rawDesc = n.descripcion || ''
  const descHtml = rawDesc
    ? rawDesc.split('\n').filter(Boolean).map(l => `<p>${l}</p>`).join('')
    : ''
  return {
    id:          n.id,
    _type:       'esperanza',
    title:       n.titulo || '',
    description: descHtml,
    category:    n.categoria || 'Esperanza',
    color:       'teal',
    image:       n.cover_photo || '',
    rawDate:     n.fecha || '',
    date:        formatDate(n.fecha) || '',
    time:        formatTime(n.hora) || '',
    location:    n.lugar || '',
    maps_url:    n.maps_url || null,
  }
}

export async function fetchUpcomingEsperanzaNotas() {
  const { data } = await api.get('/esperanza', { params: { status: 'upcoming' } })
  return data.data.map(normalizeNotaAsEvent)
}
