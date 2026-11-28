import { useState } from 'react'

const colors = ['#7c3aed', '#db2777', '#0891b2', '#ea580c', '#16a34a', '#4f46e5']

function Cover({ book, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!book.cover || failed) {
    const color = colors[book.title.length % colors.length]
    return (
      <div
        className={`cover cover-fallback ${className}`}
        style={{ background: `linear-gradient(160deg, ${color}, #111018)` }}
      >
        <span>{book.title}</span>
        <small>{book.author}</small>
      </div>
    )
  }

  return (
    <img
      className={`cover ${className}`}
      src={book.cover}
      alt={book.title}
      onError={() => setFailed(true)}
    />
  )
}

export default Cover
