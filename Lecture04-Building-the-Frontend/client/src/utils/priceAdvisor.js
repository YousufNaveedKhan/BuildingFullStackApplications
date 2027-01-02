// An "AI-style" helper for the Add Book form: suggests a price from similar books.
// (Simulated with a simple average. In Lecture 12 real AI helps with content generation.)
export function suggestPrice(genre, books) {
  const sameGenre = books.filter((book) => book.genre.toLowerCase() === genre.trim().toLowerCase());
  if (sameGenre.length === 0) return null;

  const average = sameGenre.reduce((sum, book) => sum + book.price, 0) / sameGenre.length;
  return { price: Math.round(average / 50) * 50, basedOn: sameGenre.length }; // round to the nearest 50
}
