import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { suggestPrice } from "../utils/priceAdvisor.js";

const emptyForm = { title: "", author: "", genre: "", price: "" };

// Check the form and return an object of error messages (empty object = everything is fine)
function validate(form) {
  const errors = {};
  if (form.title.trim() === "") errors.title = "Title is required";
  if (form.author.trim() === "") errors.author = "Author is required";
  if (form.genre.trim() === "") errors.genre = "Genre is required";
  if (form.price === "" || Number.isNaN(Number(form.price)) || Number(form.price) < 0) {
    errors.price = "Price must be a number, 0 or more";
  }
  return errors;
}

function AddBookPage({ books, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();


  // One handler for all inputs: the input's "name" tells us which field changed
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const problems = validate(form);
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    onAdd({ id: Date.now(), title: form.title.trim(), author: form.author.trim(), genre: form.genre.trim(), price: Number(form.price) });
    navigate("/books");
  }

  const advice = form.genre.trim() ? suggestPrice(form.genre, books) : null;

  return (
    <section className="page">
      <h2>Add a Book</h2>
      <form onSubmit={handleSubmit} noValidate className="form">
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} />
          {errors.title && <span className="error">{errors.title}</span>}
        </label>

        <label>
          Author
          <input name="author" value={form.author} onChange={handleChange} />
          {errors.author && <span className="error">{errors.author}</span>}
        </label>

        <label>
          Genre
          <input name="genre" value={form.genre} onChange={handleChange} />
          {errors.genre && <span className="error">{errors.genre}</span>}
        </label>

        <label>
          Price (Rs.)
          <input name="price" value={form.price} onChange={handleChange} inputMode="numeric" />
          {errors.price && <span className="error">{errors.price}</span>}
        </label>

        {advice && (
          <p className="hint">
            Suggested price: Rs. {advice.price} (average of {advice.basedOn} book{advice.basedOn > 1 ? "s" : ""} in this genre)
          </p>
        )}

        <button type="submit">Add book</button>
      </form>
    </section>
  );
}

export default AddBookPage;
