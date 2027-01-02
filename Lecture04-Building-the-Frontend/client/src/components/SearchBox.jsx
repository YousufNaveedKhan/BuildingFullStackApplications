// A "controlled" input: React state is the single source of truth for what is typed.
function SearchBox({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search by title, author or genre"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Search books"
    />
  );
}

export default SearchBox;
