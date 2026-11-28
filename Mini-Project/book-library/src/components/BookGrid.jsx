import BookCard from './BookCard'

function BookGrid({ books, onToggle, onOpen }) {
  if (books.length === 0) {
    return <p className="empty">No books found.</p>
  }

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onToggle={onToggle}
          onOpen={onOpen}
        />
      ))}
    </div>
  )
}

export default BookGrid
