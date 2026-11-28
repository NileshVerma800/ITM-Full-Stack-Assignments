import { useEffect, useRef } from 'react'

function Navbar({ search, setSearch, stats, onAdd }) {
  const inputRef = useRef(null)

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <div className="logo">
          <span className="logo-mark">B</span>
          BookNest
        </div>

        <div className="search">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd>Ctrl K</kbd>
        </div>

        <div className="nav-right">
          <div className="nav-stats">
            <span>{stats.total} books</span>
            <span>{stats.reading} reading</span>
            <span>{stats.finished} read</span>
          </div>
          <button className="btn-primary" onClick={onAdd}>
            + Add Book
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
