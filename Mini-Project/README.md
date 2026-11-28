# Mini Project

## Personal Book Library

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
book-library/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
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
