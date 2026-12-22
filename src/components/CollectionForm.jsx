import { useState, useEffect } from "react";

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}


function CollectionForm({ favorite }) {
  const [notes, setNotes] = useState({});
  const [ratings, setRatings] = useState({});
  const [noteError, setNoteError] = useState("");
  const [ratingError, setRatingError] = useState("");

  useEffect(() => {
  const savedNotes = readStorage("notes");
  const savedRatings = readStorage("ratings");

  setNotes(savedNotes);
  setRatings(savedRatings);
}, []);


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

  function handleSubmit(event) {
  event.preventDefault();
  if  (!notes[favorite.id] || !notes[favorite.id].trim()) {
    setNoteError("Anteckning får inte vara tom.");
  }else {
      setNoteError("");
  }
  if (!ratings[favorite.id]) {
    setRatingError("Betyg får inte vara tomt.");
  }else {
    
    setRatingError("");
  }

  if (!notes[favorite.id] || !notes[favorite.id].trim() || !ratings[favorite.id]) {
  return;
}
    const savedNotes = readStorage("notes");

    savedNotes[favorite.id] = notes[favorite.id];

    localStorage.setItem("notes", JSON.stringify(savedNotes));
  

    const savedRatings = readStorage("ratings");

   savedRatings[favorite.id] = ratings[favorite.id];

   localStorage.setItem("ratings", JSON.stringify(savedRatings));
console.log("Formuläret är godkänt");
}

  return (
    <form
      className="collection-form"
      onSubmit={handleSubmit}
    >
     <label htmlFor={`note-${favorite.id}`}>
          Personlig anteckning
       
    </label>

     

      <textarea
        id={`note-${favorite.id}`}
        placeholder="Skriv din anteckning här..."
        value={notes[favorite.id] || ""}
        onChange={(event) => handleNoteChange(favorite.id, event.target.value)}
        className="collection-note"
       
      />

        {noteError && <p className="error-message">{noteError}</p>}
         
        <label htmlFor={`rating-${favorite.id}`}>
            Personligt betyg
        </label>

        
          
      <select
        id={`rating-${favorite.id}`}
        value={ratings[favorite.id] || ""}
        onChange={(event) =>
          handleRatingChange(favorite.id, event.target.value)
        
        }
        className="collection-rating"
      >
        <option value="">Välj betyg</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
        {ratingError && <p className="error-message">{ratingError}</p>}

      <button className="collection-save-btn" type="submit">
        Spara
      </button>
    </form>
  );
}

export default CollectionForm;
