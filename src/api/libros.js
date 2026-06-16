import api from './axiosInstance'

export function normalizeLibro(l) {
  return {
    id:          l.id,
    title:       l.title,
    author:      l.author,
    cover:       l.cover       || null,
    price:       l.price       ?? 0,
    discount:    l.discount    ?? 0,
    category:    l.category    || '',
    description: l.description || '',
    pages:       l.pages       ?? null,
    stock:       l.stock       ?? null,
    available:   l.available   ?? true,
    featured:    l.featured    ?? false,
    buy_link:    l.buy_link    || null,
  }
}

export async function fetchLibros(params = {}) {
  const { data } = await api.get('/libros', { params })
  return data.data.map(normalizeLibro)
}

export async function fetchLibroById(id) {
  const { data } = await api.get(`/libros/${id}`)
  return normalizeLibro(data.data)
}
