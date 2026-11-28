import Cover from './Cover'

const labels = { toread: 'To Read', reading: 'Reading', finished: 'Read' }

function BookCard({ book, onToggle, onOpen }) {
  const read = book.status === 'finished'

  return (
    <div className={read ? 'card read' : 'card'}>
      <div className="card-cover" onClick={() => onOpen(book.id)}>
        <Cover book={book} />
        <span className={`badge ${book.status}`}>{labels[book.status]}</span>
        <span className="rating">★ {book.rating}.0</span>
      </div>

      <div className="card-body">
        <h3 className="title" onClick={() => onOpen(book.id)}>
          {book.title}
        </h3>
        <p className="author">{book.author}</p>
        <div className="tags">
          {book.genres.map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>
        <button
          className={read ? 'btn-mark done' : 'btn-mark'}
          onClick={() => onToggle(book.id)}
        >
          {read ? 'Mark as Unread' : 'Mark as Read'}
        </button>
      </div>
    </div>
  )
}

export default BookCard
