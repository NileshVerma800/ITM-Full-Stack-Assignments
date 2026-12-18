import { useEffect, useState } from 'react'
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
const STORAGE_KEY = 'booknest-books'

const isValidBook = (b) =>
  b &&
  typeof b.title === 'string' &&
  typeof b.author === 'string' &&
  Array.isArray(b.genres) &&
  Number(b.pages) > 0

const loadBooks = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.filter(isValidBook) : sampleBooks
  } catch {
    return sampleBooks
  }
}

function App() {
  const [books, setBooks] = useState(loadBooks)
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
    } catch {
      console.warn('Could not save books to localStorage')
    }
  }, [books])

  const withReset = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const addBook = (book) => {
    const time = Date.now()
    setBooks((prev) => [
      { ...book, id: time, addedAt: time, updatedAt: time },
      ...prev,
    ])
    setPage(1)
  }

  const updateBook = (id, changes) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, ...changes, updatedAt: Date.now() } : b
      )
    )
  }

  const toggleRead = (id) => {
    const book = books.find((b) => b.id === id)
    if (!book) return
    if (book.status === 'finished') {
      updateBook(id, { status: 'toread', pagesRead: 0 })
    } else {
      updateBook(id, { status: 'finished', pagesRead: book.pages })
    }
  }

  const removeBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id))
    setSelected(null)
    const left = filtered.filter((b) => b.id !== id).length
    setPage((p) => Math.min(p, Math.max(1, Math.ceil(left / PER_PAGE))))
  }

  const text = search.trim().toLowerCase()
  const filtered = books
    .filter(
      (b) =>
        (b.title.toLowerCase().includes(text) ||
          b.author.toLowerCase().includes(text)) &&
        (genre === 'All' || b.genres.includes(genre)) &&
        (status === 'all' || b.status === status)
    )
    .sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'author') return a.author.localeCompare(b.author)
      return b.addedAt - a.addedAt
    })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const pageBooks = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  )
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
        setSearch={withReset(setSearch)}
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
              setGenre={withReset(setGenre)}
              status={status}
              setStatus={withReset(setStatus)}
              sort={sort}
              setSort={withReset(setSort)}
            />

            <BookGrid
              books={pageBooks}
              onToggle={toggleRead}
              onOpen={setSelected}
            />

            <Pagination page={currentPage} total={totalPages} setPage={setPage} />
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
