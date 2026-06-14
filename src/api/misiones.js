import api from './axiosInstance'

function formatFecha(raw) {
  if (!raw) return ''
  const d = new Date(`${raw}T12:00:00`)
  if (isNaN(d)) return raw
  return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function normalizeMision(ms) {
  const contenido = ms.contenido || ''
  return {
    id:             ms.id,
    misioneroId:    ms.misionero_id,
    titulo:         ms.titulo,
    preview:        contenido.substring(0, 250),
    contenido,
    fecha:          formatFecha(ms.fecha),
    lugar:          ms.lugar          || '',
    categoria:      ms.categoria      || '',
    categoriaColor: ms.categoria_color || '#35B8D8',
    fotos:          ms.fotos          ?? [],
  }
}

export function normalizeMisionero(m) {
  return {
    id:           m.id,
    nombre:       m.nombre,
    pais:         m.pais         || '',
    bandera:      m.bandera      || '',
    foto:         m.foto         || null,
    organizacion: m.organizacion || '',
    ministerio:   m.ministerio   || '',
    inicio:       m.inicio       || '',
    bio:          m.bio          || '',
    tipo:         m.tipo         || 'apoyamos',
    color:        m.color        || '#29A8C2',
    apoyado:      m.tipo === 'apoyamos',
    misiones:     (m.misiones ?? []).map(normalizeMision),
  }
}

export async function fetchMisioneros() {
  const { data } = await api.get('/misiones')
  return data.data.map(normalizeMisionero)
}

export async function fetchMisioneroById(id) {
  const { data } = await api.get(`/misiones/${id}`)
  return normalizeMisionero(data.data)
}
