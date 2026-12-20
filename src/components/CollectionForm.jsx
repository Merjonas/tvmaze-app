import { useState } from "react";

function CollectionForm({ favorite }) {
  const [notes, setNotes] = useState({});
  const [ratings, setRatings] = useState({});

  function handleNoteChange(id, value) {
    setNotes((prevNotes) => ({
      ...prevNotes,
      [id]: value,
    }));
  }
  function handleRatingChange(id, value) {
    setRatings((prevRatings) => ({
      ...prevRatings,
      [id]: value,
    }));
  }

  return (
    <form className="collection-form" onSubmit={(event) => event.preventDefault()}>
      <label>Personlig anteckning</label>
      
        <textarea
        placeholder="Skriv din anteckning här..."
        value={notes[favorite.id] || ""}
        onChange={(event) => handleNoteChange(favorite.id, event.target.value)} className="collection-note"
      />

      <select
        value={ratings[favorite.id] || ""}
        onChange={(event) =>
          handleRatingChange(favorite.id, event.target.value)   
        }   className="collection-rating"
      >
        <option value="">Välj betyg</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

    
      
      <button className="collection-save-btn"  type="submit">Spara</button>
    </form>
  );
}

export default CollectionForm;
