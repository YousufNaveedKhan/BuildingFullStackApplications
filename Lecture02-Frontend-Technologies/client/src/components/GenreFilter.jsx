function GenreFilter({ genres, value, onChange }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} aria-label="Filter by genre">
      <option value="">All genres</option>
      {genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
  );
}

export default GenreFilter;
