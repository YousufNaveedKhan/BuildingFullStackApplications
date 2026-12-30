import { useState } from "react";
import "./App.css";
import { sampleBooks } from "./data/sampleBooks.js";
import ServerStatus from "./components/ServerStatus.jsx";
import SearchBox from "./components/SearchBox.jsx";
import GenreFilter from "./components/GenreFilter.jsx";
import SuggestionBox from "./components/SuggestionBox.jsx";
import BookList from "./components/BookList.jsx";

function App() {
  // STATE lives in the parent, and is passed DOWN to children as props ("lifting state up")
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [theme, setTheme] = useState("light");

  const genres = [...new Set(sampleBooks.map((book) => book.genre))];

  // Derived data: no extra state needed, it is calculated on every render
  const visibleBooks = sampleBooks.filter((book) => {
    const text = query.trim().toLowerCase();
    const matchesText =
      text === "" ||
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text) ||
      book.genre.toLowerCase().includes(text);
    const matchesGenre = genre === "" || book.genre === genre;
    return matchesText && matchesGenre;
  });

  return (
    <div data-theme={theme}>
      <header className="header">
        <h1>Bookstore</h1>
        <button type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </header>
      <ServerStatus />

      <section className="toolbar">
        <SearchBox value={query} onChange={setQuery} />
        <GenreFilter genres={genres} value={genre} onChange={setGenre} />
      </section>

      <SuggestionBox query={query} books={sampleBooks} onPick={setQuery} />
      <BookList books={visibleBooks} />
    </div>
  );
}

export default App;
