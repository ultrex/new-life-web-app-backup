import api from './axiosInstance'

const MONTHS_ES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

const CATEGORY_COLOR = {
  'Servicio':      'blue',
  'Oración':       'gold',
  'Retiro':        'green',
  'Conferencia':   'orange',
  'Niños':         'pink',
  'Capacitación':  'blue',
  'Compañerismo':  'green',
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${parseInt(d)} ${MONTHS_ES[parseInt(m) - 1]} ${y}`
}

function formatTime(timeStr) {
  if (!timeStr) return ''
  const [h, min] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(min).padStart(2, '0')} ${period}`
}

export function normalizeEvent(e) {
  const photos = (e.photos || []).map(p => p.url)
  return {
    id:           e.id,
    title:        e.title,
    description:  e.description || '',
    category:     e.category,
    color:        CATEGORY_COLOR[e.category] || 'blue',
    image:        e.cover_photo_url || '',
    date:         formatDate(e.date),
    time:         formatTime(e.time),
    end_time:     formatTime(e.end_time),
    location:     e.location || '',
    requirements: e.requirements || '',
    fotos:        photos.length > 0 ? photos : (e.cover_photo_url ? [e.cover_photo_url] : []),
    maps_url:     e.maps_url || null,
    attendance:   e.attendance,
    organizer:    e.organizer || null,
    status:       e.status,
    recurring:    null,
  }
}

export async function fetchUpcomingEvents() {
  const { data } = await api.get('/events', { params: { status: 'upcoming' } })
  return data.data.map(normalizeEvent)
}

export async function fetchPastEvents() {
  const { data } = await api.get('/events', { params: { status: 'past' } })
  return data.data.map(normalizeEvent)
}

export async function fetchEventById(id) {
  const { data } = await api.get(`/events/${id}`)
  return normalizeEvent(data.data)
}
