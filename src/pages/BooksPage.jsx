import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Tag, BookOpen, Filter } from 'lucide-react'
import { fetchLibros } from '../api/libros'

function BookModal({ book, onClose }) {
  const discountedPrice = book.discount > 0
    ? Math.round(book.price * (1 - book.discount / 100))
    : null

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-primary-50 p-8 flex items-center justify-center">
          {book.cover ? (
            <img src={book.cover} alt={book.title} className="h-56 rounded-xl shadow-xl object-cover" />
          ) : (
            <div className="h-56 w-40 rounded-xl shadow-xl bg-primary-100 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-primary-300" />
            </div>
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          {book.discount > 0 && (
            <span className="absolute top-4 left-4 badge bg-red-500 text-white text-sm">
              -{book.discount}%
            </span>
          )}
        </div>

        <div className="p-6">
          {book.category && (
            <span className="badge bg-primary-50 text-primary-600 border border-primary-100 mb-3">
              {book.category}
            </span>
          )}
          <h2 className="font-serif text-2xl font-bold text-primary-800 mb-1">{book.title}</h2>
          <p className="text-gray-500 text-sm mb-4">
            por {book.author}{book.pages ? ` · ${book.pages} páginas` : ''}
          </p>
          {book.description && (
            <p className="text-gray-600 leading-relaxed text-sm mb-5">{book.description}</p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-end gap-2">
              {discountedPrice ? (
                <>
                  <span className="text-2xl font-bold text-primary-700">${discountedPrice}</span>
                  <span className="text-gray-400 line-through text-sm mb-0.5">${book.price}</span>
                </>
              ) : (
                <span className="text-2xl font-bold text-primary-700">${book.price}</span>
              )}
              <span className="text-gray-400 text-xs mb-0.5">MXN</span>
            </div>
            <div className="flex flex-col items-end gap-1">
              {!book.available && (
                <span className="badge bg-gray-100 text-gray-500 border border-gray-200">Agotado</span>
              )}
              {book.available && (
                <span className="badge bg-green-100 text-green-700 border border-green-200">Disponible</span>
              )}
              {book.stock != null && (
                <span className="text-xs text-gray-400">{book.stock} en stock</span>
              )}
            </div>
          </div>

          {book.buy_link && book.available && (
            <a
              href={book.buy_link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition-colors"
            >
              Comprar
            </a>
          )}

          <p className="text-xs text-gray-400 mt-3 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            Disponible en la librería de la iglesia
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function BooksPage() {
  const [books, setBooks]     = useState([])
  const [loading, setLoading] = useState(true)
  const [active, setActive]   = useState('Todos')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetchLibros()
      .then(setBooks)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const categories = ['Todos', ...new Set(books.map((b) => b.category).filter(Boolean))]
  const filtered = active === 'Todos' ? books : books.filter((b) => b.category === active)

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section
        className="relative pt-28 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3BAD8A, transparent)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Librería</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">Libros Recomendados</h1>
            <p className="text-white/65 text-xl mt-4 max-w-xl leading-relaxed">Títulos disponibles en nuestra librería</p>
          </motion.div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#f0f9fa"/>
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" style={{ background: 'linear-gradient(180deg, #f0f9fa 0%, white 60%)' }}>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No hay libros disponibles por el momento.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-8 flex-wrap">
              <Filter className="w-4 h-4 text-gray-400" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    active === cat
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {filtered.map((book, i) => {
                const discountedPrice = book.discount > 0
                  ? Math.round(book.price * (1 - book.discount / 100))
                  : null

                return (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => setSelected(book)}
                    className="card group cursor-pointer"
                  >
                    <div className="relative bg-primary-50 p-6 flex items-center justify-center h-52 overflow-hidden">
                      {book.cover ? (
                        <img
                          src={book.cover}
                          alt={book.title}
                          className="h-full w-auto object-cover rounded-lg shadow-md group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="h-full w-32 rounded-lg shadow-md bg-primary-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                          <BookOpen className="w-12 h-12 text-primary-300" />
                        </div>
                      )}
                      {book.discount > 0 && (
                        <span className="absolute top-3 left-3 badge bg-red-500 text-white">
                          <Tag className="w-3 h-3" />
                          -{book.discount}%
                        </span>
                      )}
                      {!book.available && (
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                          <span className="badge bg-gray-700 text-white text-sm px-4 py-2">Agotado</span>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      {book.category && (
                        <span className="badge bg-primary-50 text-primary-600 border border-primary-100 mb-2 text-xs">
                          {book.category}
                        </span>
                      )}
                      <h3 className="font-serif font-bold text-primary-800 text-lg leading-tight">{book.title}</h3>
                      <p className="text-gray-400 text-sm mt-0.5">{book.author}</p>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                        <div className="flex items-center gap-2">
                          {discountedPrice ? (
                            <>
                              <span className="font-bold text-primary-700">${discountedPrice}</span>
                              <span className="text-gray-300 line-through text-sm">${book.price}</span>
                            </>
                          ) : (
                            <span className="font-bold text-primary-700">${book.price}</span>
                          )}
                          <span className="text-gray-400 text-xs">MXN</span>
                        </div>
                        {book.stock != null && (
                          <span className="text-xs text-gray-400">{book.stock} en stock</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </>
        )}

        <AnimatePresence>
          {selected && <BookModal book={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </div>
  )
}
