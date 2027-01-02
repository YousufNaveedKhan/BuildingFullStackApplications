import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="page">
      <h2>404 - Page not found</h2>
      <p>
        <Link to="/">Go back home</Link>
      </p>
    </section>
  );
}

export default NotFoundPage;
