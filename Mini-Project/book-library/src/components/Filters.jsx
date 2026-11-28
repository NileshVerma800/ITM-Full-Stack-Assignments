import { GENRES, STATUSES } from '../utils/helpers'

function Filters({ genre, setGenre, status, setStatus, sort, setSort }) {
  return (
    <div className="filters">
      <div className="tabs">
        {STATUSES.map((s) => (
          <button
            key={s.key}
            className={status === s.key ? 'active' : ''}
            onClick={() => setStatus(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="filter-row">
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="All">All Genres</option>
          {GENRES.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recent">Recently Added</option>
          <option value="title">Title A-Z</option>
          <option value="author">Author A-Z</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  )
}

export default Filters
