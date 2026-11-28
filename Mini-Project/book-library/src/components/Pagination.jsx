function Pagination({ page, total, setPage }) {
  if (total <= 1) return null

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        ‹
      </button>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          className={n === page ? 'active' : ''}
          onClick={() => setPage(n)}
        >
          {n}
        </button>
      ))}
      <button disabled={page === total} onClick={() => setPage(page + 1)}>
        ›
      </button>
    </div>
  )
}

export default Pagination
