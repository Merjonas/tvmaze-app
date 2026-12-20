import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import CollectionForm from "../components/CollectionForm";



function MyCollection() {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div>
        <h1>Min samling</h1>
        <p>Du har inga favoriter än.</p>
        <Link to="/">Till översikten</Link>
      </div>
    );
  } else {
    return (
      <>
        <div>
          <h1>Min samling</h1>
          <p>Antal favoriter: {favorites.length}</p>
        </div>

        {favorites.map((favorite) => (
          <div key={favorite.id}>
            {favorite.name}
            <button style={{ marginLeft: "20px" }} type="button" onClick={() => removeFavorite(favorite.id)}>
                     Ta bort
            </button>

            <CollectionForm favorite={favorite} />

         
          </div>
        ))}
      </>
    );
  }
}

export default MyCollection;
