import { useState } from 'react'
import Stars from './Stars'
import { GENRES, findCover } from '../utils/helpers'

function AddBookModal({ onAdd, onClose }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    pages: '',
    status: 'toread',
    rating: 3,
    genres: [],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const change = (key, value) => setForm({ ...form, [key]: value })

  const toggleGenre = (g) => {
    change(
      'genres',
      form.genres.includes(g)
        ? form.genres.filter((x) => x !== g)
        : [...form.genres, g]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.author.trim()) {
      setError('Title and author are required')
      return
    }
    setLoading(true)
    const { cover, year } = await findCover(form.title, form.author)
    const pages = Number(form.pages) || 200
    onAdd({
      title: form.title.trim(),
      author: form.author.trim(),
      cover,
      year,
      pages,
      pagesRead: form.status === 'finished' ? pages : 0,
      status: form.status,
      rating: form.rating,
      genres: form.genres.length ? form.genres : ['Fiction'],
    })
    setLoading(false)
    onClose()
  }

  return (
    <div className="overlay" onClick={onClose}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-head">
          <h2>Add a Book</h2>
          <button type="button" className="close" onClick={onClose}>
            ×
          </button>
        </div>

        <label>Title</label>
        <input
          value={form.title}
          onChange={(e) => change('title', e.target.value)}
          placeholder="e.g. The Hobbit"
          autoFocus
        />

        <label>Author</label>
        <input
          value={form.author}
          onChange={(e) => change('author', e.target.value)}
          placeholder="e.g. J.R.R. Tolkien"
        />

        <div className="row">
          <div>
            <label>Total Pages</label>
            <input
              type="number"
              min="1"
              value={form.pages}
              onChange={(e) => change('pages', e.target.value)}
              placeholder="200"
            />
          </div>
          <div>
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => change('status', e.target.value)}
            >
              <option value="toread">To Read</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
          </div>
        </div>

        <label>Genres</label>
        <div className="genre-pick">
          {GENRES.map((g) => (
            <span
              key={g}
              className={form.genres.includes(g) ? 'on' : ''}
              onClick={() => toggleGenre(g)}
            >
              {g}
            </span>
          ))}
        </div>

        <label>Rating</label>
        <Stars value={form.rating} onChange={(n) => change('rating', n)} />

        {error && <p className="error">{error}</p>}

        <button className="btn-primary full" disabled={loading}>
          {loading ? 'Finding cover...' : 'Add to Library'}
        </button>
      </form>
    </div>
  )
}

export default AddBookModal
