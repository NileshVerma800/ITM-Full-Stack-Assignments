export const GENRES = [
  'Fiction',
  'Fantasy',
  'Mystery',
  'Thriller',
  'Self Help',
  'Finance',
  'History',
  'Classic',
  'Programming',
  'Biography',
]

export const STATUSES = [
  { key: 'all', label: 'All' },
  { key: 'toread', label: 'To Read' },
  { key: 'reading', label: 'Reading' },
  { key: 'finished', label: 'Finished' },
]

export const timeAgo = (time) => {
  const sec = Math.floor((Date.now() - time) / 1000)
  if (sec < 60) return 'just now'
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [name, size] of units) {
    const n = Math.floor(sec / size)
    if (n >= 1) return `${n} ${name}${n > 1 ? 's' : ''} ago`
  }
  return 'just now'
}

export const coverFromIsbn = (isbn) =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`

export const findCover = async (title, author) => {
  try {
    const q = new URLSearchParams({ title, author, limit: 1 })
    const res = await fetch(`https://openlibrary.org/search.json?${q}`)
    const data = await res.json()
    const doc = data.docs && data.docs[0]
    if (!doc) return { cover: '', year: '' }
    return {
      cover: doc.cover_i
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
        : '',
      year: doc.first_publish_year || '',
    }
  } catch {
    return { cover: '', year: '' }
  }
}

const hour = 3600000
const day = 86400000
const now = Date.now()

const seed = [
  ['Atomic Habits', 'James Clear', '9780735211292', ['Self Help'], 5, 320, 320, 'finished', 2018, 2 * hour],
  ['The Alchemist', 'Paulo Coelho', '9780062315007', ['Fiction', 'Fantasy'], 4, 208, 120, 'reading', 1988, 5 * hour],
  ['The Hobbit', 'J.R.R. Tolkien', '9780547928227', ['Fantasy', 'Classic'], 5, 300, 0, 'toread', 1937, day],
  ['1984', 'George Orwell', '9780451524935', ['Fiction', 'Classic'], 4, 328, 328, 'finished', 1949, 2 * day],
  ['Sapiens', 'Yuval Noah Harari', '9780062316097', ['History'], 4, 464, 210, 'reading', 2011, 3 * day],
  ['The Psychology of Money', 'Morgan Housel', '9780857197689', ['Finance', 'Self Help'], 5, 256, 256, 'finished', 2020, 4 * day],
  ['Rich Dad Poor Dad', 'Robert Kiyosaki', '9781612680194', ['Finance'], 3, 336, 0, 'toread', 1997, 5 * day],
  ['Ikigai', 'Hector Garcia', '9780143130727', ['Self Help'], 4, 208, 60, 'reading', 2016, 6 * day],
  ['The Silent Patient', 'Alex Michaelides', '9781250301697', ['Mystery', 'Thriller'], 5, 336, 336, 'finished', 2019, 8 * day],
  ['Clean Code', 'Robert C. Martin', '9780132350884', ['Programming'], 4, 464, 150, 'reading', 2008, 10 * day],
  ['To Kill a Mockingbird', 'Harper Lee', '9780061120084', ['Fiction', 'Classic'], 5, 336, 0, 'toread', 1960, 12 * day],
  ['Steve Jobs', 'Walter Isaacson', '9781451648539', ['Biography'], 4, 656, 0, 'toread', 2011, 15 * day],
]

export const sampleBooks = seed.map(
  ([title, author, isbn, genres, rating, pages, read, status, year, ago], i) => ({
    id: i + 1,
    title,
    author,
    cover: coverFromIsbn(isbn),
    genres,
    rating,
    pages,
    pagesRead: read,
    status,
    year,
    addedAt: now - ago - day,
    updatedAt: now - ago,
  })
)
