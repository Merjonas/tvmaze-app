import {useEffect, useState} from 'react';
import Card from '../components/Card';

function Home() {
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(0);
  const [retry, setRetry] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchShows() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://api.tvmaze.com/shows?page=${page}`,
           {signal: controller.signal }
        );
        if (!res.ok) throw new Error(`Något gick fel (status: ${res.status})`);
        const data = await res.json();
        setShows((prev) => (page === 0 ? data : [...prev, ...data]));
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
  
  fetchShows();
  return () => controller.abort();
  }, [page, retry]);

  return (
    <div>
      <h1>Alla serier</h1>

      {error && (
        <div className="status error">
          <p>{error}</p>
          <button onClick={() => setRetry((r) => r + 1)}>Försök igen</button>
        </div>
      )}
    
  <div className="card-grid">
    {shows.map((show) => (
      <Card key={show.id} show={show} />
    ))}
  </div>

  {loading && <p className="status">Laddar serier...</p>}

  {!loading && !error && shows.length > 0 && (
    <div className="status">
      <button onClick={() => setPage((p) => p + 1)}>Visa fler serier</button>
    </div>
  )}
</div>
  );
}

export default Home;