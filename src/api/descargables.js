import api from './axiosInstance'

export function normalizeDescargable(d) {
  return {
    id:          d.id,
    title:       d.title,
    description: d.description || '',
    category:    d.category    || '',
    fileUrl:     d.file_url    || null,
    fileType:    d.file_type   || '',
    fileSize:    d.file_size   || '',
    thumbnail:   d.thumbnail   || null,
    featured:    d.featured    ?? false,
  }
}

export async function fetchDescargables(params = {}) {
  const { data } = await api.get('/descargables', { params })
  return data.data.map(normalizeDescargable)
}
