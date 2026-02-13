import { useState } from "react";
import BookForm from "./components/Bookform";
import BookList from "./components/Booklist";
import Searchbar from "./components/Searchbar";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const addBook = (book) => {
    setBooks([...books, { ...book, available: true }]);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );
return (
  <div className="app-container">
    <h1>Library Management System</h1>

    <div className="glass-card">
      <Searchbar search={search} setSearch={setSearch} />
    </div>

    <div className="glass-card">
      <BookForm addBook={addBook} />
    </div>

    <BookList books={filteredBooks} />
  </div>
);

 
}
export default App;
