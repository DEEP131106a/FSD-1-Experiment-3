import { useState } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: 'The Great Gatsby', author: 'S. Scott Fitzgerald' },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  ])
  const [searchQuery, setSearchQuery] = useState('')

  const addBook = (book) => {
    setBooks([...books, book])
  }

  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id))
  }

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="container">
      <h1 className="header">Library Management<br />System</h1>

      <div className="card control-panel">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <BookForm onAddBook={addBook} />
      </div>

      <BookList books={filteredBooks} onRemoveBook={removeBook} />
    </div>
  )
}

export default App
