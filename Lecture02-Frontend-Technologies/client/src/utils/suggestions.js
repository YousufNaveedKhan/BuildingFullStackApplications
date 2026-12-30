// A small "smart" helper: ranks books for what the user is typing.
// It is a plain function (easy to test). In Lecture 12 the same widget talks to a real AI service.
export function getSuggestions(query, books, limit = 3) {
  const text = query.trim().toLowerCase();
  if (text.length < 2) return [];

  return books
    .map((book) => {
      let score = 0;
      let reason = "";
      if (book.title.toLowerCase().includes(text)) {
        score = 3;
        reason = "title matches";
      } else if (book.author.toLowerCase().includes(text)) {
        score = 2;
        reason = "same author";
      } else if (book.genre.toLowerCase().includes(text)) {
        score = 1;
        reason = "same genre";
      }
      return { book, score, reason };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title))
    .slice(0, limit);
}
