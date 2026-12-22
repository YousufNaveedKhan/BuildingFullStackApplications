import { useEffect, useState } from "react";

// Our first React component: it asks the back end "are you alive?" and shows the answer.
function App() {
  const [health, setHealth] = useState(null); // the server's answer
  const [error, setError] = useState("");

  // useEffect runs once, after the page is shown
  useEffect(() => {
    fetch("/api/health")
      .then((response) => response.json())
      .then((data) => setHealth(data))
      .catch(() => setError("Could not reach the server. Is it running?"));
  }, []);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", maxWidth: 600, margin: "40px auto" }}>
      <h1>Bookstore</h1>
      <p>React (front end) talking to Express and MongoDB (back end).</p>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {!health && !error && <p>Checking the server...</p>}
      {health && (
        <ul>
          <li>Server: {health.status}</li>
          <li>Database: {health.database}</li>
          <li>Server time: {health.time}</li>
        </ul>
      )}
    </main>
  );
}

export default App;
