import { Link } from "react-router-dom";

function Card ({ show, children }) {
    const year = show.premiered ? show.premiered.slice(0, 4) : "Okänt år";

    return (
        <article className="card">
            <Link to={`/item/${show.id}`} className="card-link">
                {show.image?.medium ? (
                    <img src={show.image.medium} alt={show.name} loading="lazy" />
                ) : (
                    <div className="card-placeholder">Ingen bild tillgänglig</div>
                )}
                <h3>{show.name}</h3>
                </Link>
                <p className="card-meta">
                    {year} · ⭐ {show.rating?.average ?? "-"}
                </p>
                {show.genres?.length > 0 && (
                    <p className="card-genres">{show.genres.join(", ")}</p>
                )}
                {children}
        </article>
    );
}

export default Card;