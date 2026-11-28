import Cover from './Cover'

function Featured({ books, onOpen }) {
  if (books.length === 0) return null

  return (
    <section className="featured">
      <div className="section-head">
        <h2>Continue Reading</h2>
      </div>
      <div className="featured-strip">
        {books.map((book) => {
          const percent = Math.round((book.pagesRead / book.pages) * 100)
          return (
            <div
              key={book.id}
              className="featured-card"
              onClick={() => onOpen(book.id)}
            >
              <Cover book={book} />
              <div className="featured-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <div className="progress">
                  <div style={{ width: `${percent}%` }}></div>
                </div>
                <small>
                  Page {book.pagesRead} of {book.pages} · {percent}%
                </small>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Featured
