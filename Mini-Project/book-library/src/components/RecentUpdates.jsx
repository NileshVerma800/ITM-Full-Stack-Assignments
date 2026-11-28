import { timeAgo } from '../utils/helpers'

const text = {
  toread: 'Added to shelf',
  reading: 'Reading',
  finished: 'Finished reading',
}

function RecentUpdates({ books, onOpen }) {
  const list = [...books].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6)

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Recent Activity</h2>
      </div>
      <ul className="activity">
        {list.map((book) => (
          <li key={book.id} onClick={() => onOpen(book.id)}>
            <div>
              <h4>{book.title}</h4>
              <p>
                {text[book.status]}
                {book.status === 'reading' && ` · page ${book.pagesRead}`}
              </p>
            </div>
            <span>{timeAgo(book.updatedAt)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentUpdates
