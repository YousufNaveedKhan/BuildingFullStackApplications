import styles from "./BookCard.module.css"; // CSS Modules: these class names belong to this component only

// A component is a function that returns HTML (JSX). "props" are its inputs.
function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{book.title}</h3>
      <p className={styles.author}>by {book.author}</p>
      <span className={styles.genre}>{book.genre}</span>
      {/* Inline style: good only for small, one-off things */}
      <p style={{ fontWeight: "bold", color: book.price > 2000 ? "#b45309" : "#047857" }}>Rs. {book.price}</p>
    </article>
  ); 
}

export default BookCard;
