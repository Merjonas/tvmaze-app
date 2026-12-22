import { useState } from "react";
import Card from "../components/Card";
import FavoriteButton from "../components/FavoriteButton";

function Search() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem("recentSearches");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  function saveSearch(term) {
    const updated = [term, ...recentSearches.filter((t) => t !== term)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  }

  async function runSearch(term) {
    const trimmed = term.trim();

    if (trimmed === "") {
      setMessage("Skriv något i sökfältet först.");
      setShows([]);
      return;
    }

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`
      );

      if (!response.ok) {
        throw new Error("Något gick fel vid hämtningen.");
      }

      const data = await response.json();
      const results = data.map((item) => item.show);

      setShows(results);

      if (results.length === 0) {
        setMessage("Inga resultat hittades.");
        } else {
        saveSearch(trimmed); 
      }
    } catch (err) {
      setError(err.message); 
      setShows([]);
    } finally {
      setLoading(false); 
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    runSearch(query);
  }

  function handleRecentClick(term) {
    setQuery(term);
    runSearch(term);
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

      {recentSearches.length > 0 && (
        <div>
          <p>Senaste sökningar:</p>
          <ul>
            {recentSearches.map((term) => (
              <li key={term}>
                <button type="button" onClick={() => handleRecentClick(term)}>
                  {term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {loading && <p>Laddar...</p>}
      {error && <p>{error}</p>}
      {message && <p>{message}</p>}

      <div className="card-grid">
        {shows.map((show) => (
        <Card key={show.id} show={show}>
          <FavoriteButton show={show} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Search;  