import Cover from './Cover'
import Stars from './Stars'
import { timeAgo } from '../utils/helpers'

function BookDetails({ book, onUpdate, onToggle, onRemove, onClose }) {
  const read = book.status === 'finished'
  const percent = Math.round((book.pagesRead / book.pages) * 100)

  const changePages = (value) => {
    const n = Math.min(book.pages, Math.max(0, Number(value)))
    let status = 'reading'
    if (n === 0) status = 'toread'
    if (n === book.pages) status = 'finished'
    onUpdate(book.id, { pagesRead: n, status })
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal details" onClick={(e) => e.stopPropagation()}>
        <button className="close corner" onClick={onClose}>
          ×
        </button>

        <Cover book={book} className="details-cover" />

        <div className="details-info">
          <h2 className={read ? 'struck' : ''}>{book.title}</h2>
          <p className="author">
            {book.author}
            {book.year && ` · ${book.year}`}
          </p>

          <div className="tags">
            {book.genres.map((g) => (
              <span key={g}>{g}</span>
            ))}
          </div>

          <label>Your Rating</label>
          <Stars
            value={book.rating}
            onChange={(n) => onUpdate(book.id, { rating: n })}
          />

          <label>
            Progress: page {book.pagesRead} of {book.pages} ({percent}%)
          </label>
          <input
            type="range"
            min="0"
            max={book.pages}
            value={book.pagesRead}
            onChange={(e) => changePages(e.target.value)}
          />

          <p className="muted">Updated {timeAgo(book.updatedAt)}</p>

          <div className="details-actions">
            <button
              className={read ? 'btn-mark done' : 'btn-mark'}
              onClick={() => onToggle(book.id)}
            >
              {read ? 'Mark as Unread' : 'Mark as Read'}
            </button>
            <button className="btn-delete" onClick={() => onRemove(book.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetails
