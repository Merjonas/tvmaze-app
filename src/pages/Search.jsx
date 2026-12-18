import { useState } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (query.trim() === "") {
      setMessage("Skriv något i sökfältet först.");
      return;
    }

    setMessage("");
    // Själva sökningen lägger vi till i nästa steg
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

      {message && <p>{message}</p>}
    </div>
  );
}

export default Search; 