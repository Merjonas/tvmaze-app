import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Sparar hela show-objektet så att Card kan visas i Min samling
  const addFavorite = (show) =>
    setFavorites((prev) =>
      prev.some((s) => s.id === show.id) ? prev : [...prev, show]
    );

  const removeFavorite = (id) =>
    setFavorites((prev) => prev.filter((s) => s.id !== id));

  const isFavorite = (id) => favorites.some((s) => s.id === id);

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
