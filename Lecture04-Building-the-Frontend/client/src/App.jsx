import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { sampleBooks } from "./data/sampleBooks.js";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import AddBookPage from "./pages/AddBookPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// App = the "frame" of the site: shared state + navigation + which page to show for which URL.
function App() {
  const [books, setBooks] = useState(sampleBooks); // shared by all pages (in memory for now)
  const [theme, setTheme] = useState("light");

  function addBook(book) {
    setBooks([...books, book]);
  }


  return (
    <div data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")} />

      <Routes>
        <Route path="/" element={<HomePage books={books} />} />
        <Route path="/books" element={<BooksPage books={books} />} />
        <Route path="/add" element={<AddBookPage books={books} onAdd={addBook} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
