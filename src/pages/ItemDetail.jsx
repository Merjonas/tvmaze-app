import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import FavoriteButton from "../components/FavoriteButton";

function ItemDetail() {
    const { id } = useParams();

    const [show, setShow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch individual show from TVmaze API
    useEffect(() => {
        const controller = new AbortController();

        async function fetchShow() {
            setLoading(true);
            setError("");
            setShow(null);

            try {
                const response = await fetch(
                    `https://api.tvmaze.com/shows/${id}`,
                    { signal: controller.signal }
                );

                if (response.status === 404) {
                    throw new Error("Serien kunde inte hittas.");
                }

                if (!response.ok) {
                    throw new Error(
                        "Något gick fel vid hämtningen av serien."
                    );
                }

                const data = await response.json();

                setShow(data);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchShow();

        return () => controller.abort();

    }, [id]);

    // Loading state
    if (loading) {
        return (
            <p className="status">
                Laddar serie...
            </p>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="status error">
                <p>{error}</p>

                <Link to="/">
                    Tillbaka till startsidan
                </Link>
            </div>
        );
    }

    // Fallback if no show is found
    if (!show) {
        return (
            <p className="status">
                Ingen serie hittades.
            </p>
        );
    }

    return (
        <section className="item-detail">

            <Link to="/" className="item-detail-back">
                ← Tillbaka till alla serier
            </Link>

            <div className="item-detail-content">

                {/* Show image */}
                <div className="item-detail-image">

                    {show.image?.original ? (
                        <img
                            src={show.image.original}
                            alt={`Affisch för ${show.name}`}
                        />
                    ) : (
                        <div className="card-placeholder">
                            Ingen bild tillgänglig
                        </div>
                    )}

                </div>

                {/* Show details */}
                <div className="item-detail-info">
                    <h1>{show.name}</h1>

                    <div className="item-detail-meta">

                        <p>
                            <strong>Betyg:</strong>{" "}
                            {show.rating?.average ?? "Inget betyg"}
                        </p>

                        <p>
                            <strong>Premiär;</strong>{" "}
                            {show.premiered ?? "Okänt datum"}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {show.status ?? "okänd status"}
                        </p>

                        <p>
                            <strong>Språk:</strong>{" "}
                            {show.language ?? "Okänt språk"}
                        </p>

                        <p>
                            <strong>Genre:</strong>{" "}
                            {show.genres?.length
                                ? show.genres.join(", ") 
                                : "Ingen genre"}
                        </p>

                        <p>
                            <strong>Speltid:</strong>{" "}
                            {show.runtime
                                ? `${show.runtime} minuter`
                                : "Okänd speltid"}
                        </p>
                    </div>

                    {/* Show description */}
                    <h2>Om serien</h2>

                    <div
                        className="item-detail-summary"
                        dangerouslySetInnerHTML={{
                            __html: show.summary ||
                                "<p>Ingen beskrivning tillgänglig.</p>",
                        }}

                    />

                    {/* Favorite button */}
                    <FavoriteButton show={show} />

                    {/* Official website */}
                    {show.officialSite && (
                        <p>
                        <a
                            href={show.officialSite}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Besök officiell webbplats
                        </a>
                            </p>
                        )}

                </div>
            </div>
        </section>
    );
}

export default ItemDetail;