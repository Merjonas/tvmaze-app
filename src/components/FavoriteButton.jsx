import { useFavorites } from "../context/FavoritesContext";

function FavoriteButton({ show }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(show.id);

  function handleClick() {
    if (favorite) {
      removeFavorite(show.id);
    } else {
      addFavorite(show);
    }
  }

  return (
    <button type="button" className="favorite-button" onClick={handleClick}>
      {favorite ? "★ Ta bort favorit" : "☆ Lägg till favorit"}
    </button>
  );
}

export default FavoriteButton; 
