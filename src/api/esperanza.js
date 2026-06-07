import api from './axiosInstance'

export function normalizeNota(n) {
  return {
    id:             n.id,
    titulo:         n.titulo,
    descripcion:    n.descripcion    || '',
    fechas:         n.fechas         ?? [],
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
  const { data } = await api.get('/esperanza')
  return data.data.map(normalizeNota)
}

export async function fetchEsperanzaNotaById(id) {
  const { data } = await api.get(`/esperanza/${id}`)
  return normalizeNota(data.data)
}
