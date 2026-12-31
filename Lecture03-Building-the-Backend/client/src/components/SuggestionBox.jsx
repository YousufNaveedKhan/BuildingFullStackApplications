import { getSuggestions } from "../utils/suggestions.js";

// An "AI-style" UI widget: it reacts while the user types and explains WHY it suggests a book.
// Here the logic is simulated in the browser. In Lecture 12 a real AI service powers it.
function SuggestionBox({ query, books, onPick }) {
  const suggestions = getSuggestions(query, books);
  if (suggestions.length === 0) return null;

  return (
    <div className="suggestions" role="list">
      <strong>Suggestions (simulated AI)</strong>
      {suggestions.map(({ book, reason }) => (
        <button key={book.id} type="button" role="listitem" onClick={() => onPick(book.title)}>
          {book.title} <em>({reason})</em>
        </button>
      ))}
    </div>
  );
}

export default SuggestionBox;
