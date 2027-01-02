import { useState } from "react";
import SearchBox from "../components/SearchBox.jsx";
import GenreFilter from "../components/GenreFilter.jsx";
import SuggestionBox from "../components/SuggestionBox.jsx";
import BookList from "../components/BookList.jsx";

// A "page" component: it collects smaller components and owns the state they share.
function BooksPage({ books }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");

  const genres = [...new Set(books.map((book) => book.genre))];

  const visibleBooks = books.filter((book) => {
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
    <>
      <section className="toolbar">
        <SearchBox value={query} onChange={setQuery} />
        <GenreFilter genres={genres} value={genre} onChange={setGenre} />
      </section>

      <SuggestionBox query={query} books={books} onPick={setQuery} />
      <BookList books={visibleBooks} />
    </>
  );
}

export default BooksPage;
