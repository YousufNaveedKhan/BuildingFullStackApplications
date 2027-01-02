import { Link } from "react-router-dom";
import BookCard from "../components/BookCard.jsx";
import ServerStatus from "../components/ServerStatus.jsx";

function HomePage({ books }) {
  const featured = books.slice(0, 3);

  return (
    <>
      <section className="page">
        <h2>Welcome to the Bookstore</h2>
        <p>
          We have {books.length} books. <Link to="/books">Browse all books</Link> or <Link to="/add">add a new one</Link>.
        </p>
        <ServerStatus />
      </section>

      <h3 className="page">Featured</h3>
      <div className="grid">
        {featured.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default HomePage;
