import BookCard from "./BookCard.jsx";

function BookList({ books }) {
  if (books.length === 0) {
    return <p className="empty">No books match your search.</p>;
  }

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} /> // "key" helps React track each item in a list
      ))}
    </div>
  );
}

export default BookList;
