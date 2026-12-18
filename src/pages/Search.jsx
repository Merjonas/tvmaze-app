import { useState } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (query.trim() === "") {
      setMessage("Skriv något i sökfältet först.");
      setShows([]);
      return;
    }

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query.trim())}`
      );

      if (!response.ok) {
        throw new Error("Något gick fel vid hämtningen.");
      }

      const data = await response.json();
      const results = data.map((item) => item.show);

      setShows(results);

      if (results.length === 0) {
        setMessage("Inga resultat hittades.");
      }
    } catch (err) {
      setError(err.message);
      setShows([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Sök</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Sök efter en serie..."
        />
        <button type="submit">Sök</button>
      </form>

      {loading && <p>Laddar...</p>}
      {error && <p>{error}</p>}
      {message && <p>{message}</p>}

      <ul>
        {shows.map((show) => (
          <li key={show.id}>{show.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Search; 

  