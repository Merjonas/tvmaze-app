import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import CollectionForm from "../components/CollectionForm";
import Card from "../components/Card";



  function MyCollection() {
  const { favorites, removeFavorite } = useFavorites();

  function handleRemoveFavorite(id) {

  const savedNotes = JSON.parse(localStorage.getItem("notes")) || {};
  const savedRatings = JSON.parse(localStorage.getItem("ratings")) || {};

  delete savedNotes[id];
  delete savedRatings[id];

  localStorage.setItem("notes", JSON.stringify(savedNotes));
  localStorage.setItem("ratings", JSON.stringify(savedRatings));

    removeFavorite(id);
  }

  if (favorites.length === 0) {
    return (
      <div>
        <h1 className="collection-title">Min samling</h1>
        <p className="collection-description">Du har inga favoriter än.</p>
        <Link className="collection-link" to="/">
          Till översikten
        </Link>
      </div>
    );
  } else {
    return (
      <>
        <div>
          <h1 className="collection-title">Min samling</h1>
          <p className="collection-count">
              Antal favoriter: {favorites.length}
           </p>
        </div>
         <div className="collection-container">
             {favorites.map((favorite) => (
          <div key={favorite.id} className="collection-item">

            <div className="collection-header">
              
             <Card show={favorite} > 
               
               <button className="collection-remove-btn" type="button" onClick={() => handleRemoveFavorite(favorite.id)}>
                     Ta bort
                </button>

             </Card>
              
            </div>
        
            <CollectionForm favorite={favorite} />

         
          </div>
        ))}
         </div>
       
      </>
    );
  }
}

export default MyCollection;
