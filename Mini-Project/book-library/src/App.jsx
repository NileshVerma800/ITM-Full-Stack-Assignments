import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Featured from './components/Featured'
import Filters from './components/Filters'
import BookGrid from './components/BookGrid'
import Pagination from './components/Pagination'
import RecentUpdates from './components/RecentUpdates'
import AddBookModal from './components/AddBookModal'
import BookDetails from './components/BookDetails'
import { sampleBooks } from './utils/helpers'

const PER_PAGE = 8

function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('booknest-books')
    return saved ? JSON.parse(saved) : sampleBooks
  })
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    localStorage.setItem('booknest-books', JSON.stringify(books))
  }, [books])

  useEffect(() => {
    setPage(1)
  }, [search, genre, status, sort])

  const addBook = (book) => {
    const time = Date.now()
    setBooks([{ ...book, id: time, addedAt: time, updatedAt: time }, ...books])
  }

  const updateBook = (id, changes) => {
    setBooks(
      books.map((b) =>
        b.id === id ? { ...b, ...changes, updatedAt: Date.now() } : b
      )
    )
  }

  const toggleRead = (id) => {
    const book = books.find((b) => b.id === id)
    if (book.status === 'finished') {
      updateBook(id, { status: 'toread', pagesRead: 0 })
    } else {
      updateBook(id, { status: 'finished', pagesRead: book.pages })
    }
  }

  const removeBook = (id) => {
    setBooks(books.filter((b) => b.id !== id))
    setSelected(null)
  }

  const filtered = useMemo(() => {
    const text = search.toLowerCase()
    const list = books.filter(
      (b) =>
        (b.title.toLowerCase().includes(text) ||
          b.author.toLowerCase().includes(text)) &&
        (genre === 'All' || b.genres.includes(genre)) &&
        (status === 'all' || b.status === status)
    )
    return [...list].sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'author') return a.author.localeCompare(b.author)
      return b.addedAt - a.addedAt
    })
  }, [books, search, genre, status, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageBooks = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const reading = books.filter((b) => b.status === 'reading')
  const selectedBook = books.find((b) => b.id === selected)

  const stats = {
    total: books.length,
    finished: books.filter((b) => b.status === 'finished').length,
    reading: reading.length,
  }

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        stats={stats}
        onAdd={() => setShowAdd(true)}
      />

      <main className="container">
        <Featured books={reading} onOpen={setSelected} />

        <div className="layout">
          <section>
            <div className="section-head">
              <h2>My Library</h2>
              <span>{filtered.length} books</span>
            </div>

            <Filters
              genre={genre}
              setGenre={setGenre}
              status={status}
              setStatus={setStatus}
              sort={sort}
              setSort={setSort}
            />

            <BookGrid
              books={pageBooks}
              onToggle={toggleRead}
              onOpen={setSelected}
            />

            <Pagination page={page} total={totalPages} setPage={setPage} />
          </section>

          <aside>
            <RecentUpdates books={books} onOpen={setSelected} />
          </aside>
        </div>
      </main>

      <footer>
        <p>BookNest · Personal Book Library · Nilesh Verma</p>
      </footer>

      {showAdd && (
        <AddBookModal onAdd={addBook} onClose={() => setShowAdd(false)} />
      )}

      {selectedBook && (
        <BookDetails
          book={selectedBook}
          onUpdate={updateBook}
          onToggle={toggleRead}
          onRemove={removeBook}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}

export default App
