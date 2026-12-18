# Personal Book Library (BookNest)

Final Major Project – Semester I, Full Stack Development

- **Name:** Nilesh Verma
- **Roll No:** 58
- **Course:** M.C.A
- **Subject:** Full Stack Application

---

## Problem Statement

Topic 10 – Personal Book Library

Add books by title and author. "Mark as Read" strikes through the entry.

---

## Project: [book-library](./book-library)

**BookNest** is a React application to manage a personal book library. Books can be added, tracked while reading and marked as read.

### Features

- Add a book with title, author, total pages, status, genres and rating
- Book cover and publish year fetched from the Open Library API
- Mark as Read strikes through the book and shows a Read badge
- Continue Reading section with progress bars
- Book details popup with page slider and rating
- Search by title or author (Ctrl + K shortcut)
- Filter by status (All, To Read, Reading, Finished) and genre
- Sort by recently added, title, author or rating
- Recent Activity panel with time ago
- Pagination (8 books per page)
- Data saved in localStorage
- Responsive layout for mobile screens

### Technologies Used

- React.js 19
- Vite
- CSS3
- Open Library API
- localStorage

---

## Requirements

### Software

| Requirement | Version |
| --- | --- |
| Node.js | 20 or later (LTS) |
| npm | 10 or later |
| Browser | Chrome, Edge, Firefox or Safari (latest) |
| Code editor | VS Code |
| Internet | Needed only for book covers from the Open Library API |

### Functional Requirements

- Add a book with title and author (both required)
- Mark as Read strikes through the book; Mark as Unread removes it
- Update reading progress, rating and delete a book
- Search, filter by status and genre, and sort the list
- Books stay saved after the page is reloaded

---

## Screenshots

### Home

![Home](./screenshots/home.png)

### Add Book

![Add Book](./screenshots/add-book.png)

### Mark as Read

![Mark as Read](./screenshots/mark-as-read.png)

### Book Details

![Book Details](./screenshots/book-details.png)

### Filter by Status

![Filter](./screenshots/filter.png)

---

## Folder Structure

```
Mini-Project/
├── README.md
├── screenshots/
│   ├── home.png
│   ├── add-book.png
│   ├── mark-as-read.png
│   ├── book-details.png
│   └── filter.png
└── book-library/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── .gitignore
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── utils/
        │   └── helpers.js
        └── components/
            ├── Navbar.jsx
            ├── Featured.jsx
            ├── Filters.jsx
            ├── BookGrid.jsx
            ├── BookCard.jsx
            ├── Pagination.jsx
            ├── RecentUpdates.jsx
            ├── AddBookModal.jsx
            ├── BookDetails.jsx
            ├── Cover.jsx
            └── Stars.jsx
```

---

## How to Run

```bash
cd Mini-Project/book-library
npm install
npm run dev
```

Open `http://localhost:5173` in the browser.

To create a production build:

```bash
npm run build
npm run preview
```

---

## Testing

| Test | Result |
| --- | --- |
| Add a book with empty title or author | Error message shown, book not added |
| Add a valid book | Book appears at the top of the list |
| Mark as Read / Mark as Unread | Strike-through and badge change correctly |
| Move the progress slider | Status changes to Reading or Finished |
| Search with extra spaces | Matching books still found |
| Filter by status and genre | Correct books and count shown |
| Sort by title, author, rating | Order changes correctly |
| Delete the last books on page 2 | Moves back to page 1 instead of an empty page |
| Reload the page | All books and changes are kept |
| Corrupted data in localStorage | Sample books load, no crash |
| Ctrl + K / Cmd + K | Search box gets focus |
| Screen width 360 px | No horizontal scrolling |
